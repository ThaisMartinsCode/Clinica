import 'dotenv/config';
import express from 'express';
import multer from 'multer';
import nodemailer from 'nodemailer';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const CAREERS_RECIPIENT = (process.env.CAREERS_RECIPIENT_EMAIL || 'clinicaitamed@uol.com.br').trim();

const ALLOWED_EXTENSIONS = new Set(['.pdf', '.doc', '.docx']);
const ALLOWED_MIME_TYPES = new Set([
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/octet-stream',
]);

const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB

// Sliding-window in-memory rate limit per IP for resume submissions
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 10;
const submissionBuckets = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (submissionBuckets.get(ip) || []).filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);
  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    submissionBuckets.set(ip, recent);
    return true;
  }
  recent.push(now);
  submissionBuckets.set(ip, recent);
  return false;
}

function stripHeaderControls(value: string): string {
  return value.replace(/[\r\n\t]+/g, ' ').trim();
}

function sanitizeFilename(originalName: string): string {
  const base = path.basename(originalName || 'curriculo.pdf');
  const cleaned = base.replace(/[^a-zA-Z0-9._-]/g, '_').slice(0, 120);
  return cleaned || 'curriculo.pdf';
}

function hasValidDocumentMagicBytes(buffer: Buffer, ext: string): boolean {
  if (buffer.length < 4) return false;
  // PDF: %PDF
  if (ext === '.pdf') {
    return (
      buffer[0] === 0x25 &&
      buffer[1] === 0x50 &&
      buffer[2] === 0x44 &&
      buffer[3] === 0x46
    );
  }
  // Legacy Word (.doc): OLE Compound File D0 CF 11 E0
  if (ext === '.doc') {
    return (
      buffer[0] === 0xd0 &&
      buffer[1] === 0xcf &&
      buffer[2] === 0x11 &&
      buffer[3] === 0xe0
    );
  }
  // Modern Word (.docx): ZIP archive PK\x03\x04
  if (ext === '.docx') {
    return (
      buffer[0] === 0x50 &&
      buffer[1] === 0x4b &&
      buffer[2] === 0x03 &&
      buffer[3] === 0x04
    );
  }
  return false;
}

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: MAX_FILE_SIZE_BYTES,
    files: 1,
    fields: 12,
  },
  fileFilter: (_req, file, cb) => {
    const ext = path.extname(file.originalname || '').toLowerCase();
    if (!ALLOWED_EXTENSIONS.has(ext) || !ALLOWED_MIME_TYPES.has(file.mimetype)) {
      cb(new Error('Envie o currículo apenas em formato PDF ou Word (.pdf, .doc, .docx).'));
      return;
    }
    cb(null, true);
  },
});

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);

  app.post('/api/careers', (req, res) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({
        error: 'Muitas tentativas seguidas. Aguarde alguns minutos e tente novamente.',
      });
      return;
    }

    upload.single('resume')(req, res, async (uploadErr: unknown) => {
      if (uploadErr) {
        const message =
          uploadErr instanceof multer.MulterError && uploadErr.code === 'LIMIT_FILE_SIZE'
            ? 'O arquivo do currículo deve ter no máximo 5 MB.'
            : uploadErr instanceof Error
              ? uploadErr.message
              : 'Não foi possível ler o arquivo enviado.';
        res.status(400).json({ error: message });
        return;
      }

      const rawTrack = typeof req.body?.track === 'string' ? req.body.track.trim() : '';
      const track: 'medicos' | 'outras' = rawTrack === 'medicos' ? 'medicos' : 'outras';
      const name = stripHeaderControls(typeof req.body?.name === 'string' ? req.body.name : '').slice(0, 120);
      const email = stripHeaderControls(typeof req.body?.email === 'string' ? req.body.email : '').slice(0, 160);
      const phone = stripHeaderControls(typeof req.body?.phone === 'string' ? req.body.phone : '').slice(0, 40);
      const crm = stripHeaderControls(typeof req.body?.crm === 'string' ? req.body.crm : '').slice(0, 40);
      const specialtyOrRole = stripHeaderControls(
        typeof req.body?.specialtyOrRole === 'string' ? req.body.specialtyOrRole : ''
      ).slice(0, 120);
      const message = (typeof req.body?.message === 'string' ? req.body.message.trim() : '').slice(0, 1500);

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (name.length < 2) {
        res.status(400).json({ error: 'Informe seu nome completo.' });
        return;
      }
      if (!emailRegex.test(email)) {
        res.status(400).json({ error: 'Informe um e-mail válido.' });
        return;
      }
      if (phone.replace(/\D/g, '').length < 8) {
        res.status(400).json({ error: 'Informe um telefone ou WhatsApp válido.' });
        return;
      }
      if (track === 'medicos' && crm.length < 3) {
        res.status(400).json({ error: 'Informe o número do CRM.' });
        return;
      }
      if (specialtyOrRole.length < 2) {
        res.status(400).json({
          error:
            track === 'medicos'
              ? 'Informe sua especialidade médica.'
              : 'Informe a função ou área de interesse.',
        });
        return;
      }

      const file = req.file;
      if (!file || !file.buffer || file.buffer.length === 0) {
        res.status(400).json({ error: 'Anexe seu currículo em PDF ou Word (.pdf, .doc, .docx).' });
        return;
      }

      const ext = path.extname(file.originalname || '').toLowerCase();
      if (!ALLOWED_EXTENSIONS.has(ext) || !hasValidDocumentMagicBytes(file.buffer, ext)) {
        res.status(400).json({
          error: 'Arquivo inválido. Envie um documento real em PDF (.pdf) ou Word (.doc, .docx).',
        });
        return;
      }

      const safeFileName = sanitizeFilename(file.originalname);
      const trackLabel = track === 'medicos' ? 'Corpo Clínico' : 'Equipe e Atendimento';
      const subject = `Trabalhe Conosco (${trackLabel}) — ${specialtyOrRole} — ${name}`;

      const bodyLines = [
        `Nova candidatura recebida pelo site da Clínica Itamed`,
        '',
        `Categoria: ${trackLabel}`,
        `Nome: ${name}`,
        `E-mail: ${email}`,
        `Telefone/WhatsApp: ${phone}`,
        ...(track === 'medicos' ? [`CRM: ${crm}`, `Especialidade: ${specialtyOrRole}`] : [`Função/Área: ${specialtyOrRole}`]),
        `Arquivo anexado: ${safeFileName}`,
        ...(message ? ['', 'Apresentação:', message] : []),
      ];
      const textBody = bodyLines.join('\n');

      const smtpHost = process.env.SMTP_HOST?.trim();
      const smtpPort = Number(process.env.SMTP_PORT) || 465;
      const smtpUser = process.env.SMTP_USER?.trim();
      const smtpPass = process.env.SMTP_PASS?.trim();
      const smtpFrom = process.env.SMTP_FROM?.trim() || smtpUser || CAREERS_RECIPIENT;

      if (!smtpHost || !smtpUser || !smtpPass) {
        res.status(200).json({
          delivered: false,
          mode: 'mailto_fallback',
          recipient: CAREERS_RECIPIENT,
          subject,
          body: textBody,
          fileName: safeFileName,
        });
        return;
      }

      try {
        const transporter = nodemailer.createTransport({
          host: smtpHost,
          port: smtpPort,
          secure: smtpPort === 465,
          auth: {
            user: smtpUser,
            pass: smtpPass,
          },
        });

        await transporter.sendMail({
          from: `"Site Clínica Itamed" <${smtpFrom}>`,
          to: CAREERS_RECIPIENT,
          replyTo: email,
          subject,
          text: textBody,
          attachments: [
            {
              filename: safeFileName,
              content: file.buffer,
            },
          ],
        });

        res.status(200).json({
          delivered: true,
          mode: 'smtp',
          recipient: CAREERS_RECIPIENT,
          fileName: safeFileName,
        });
      } catch (mailError) {
        console.error('Erro ao enviar e-mail de currículo:', mailError);
        res.status(502).json({
          error:
            'Não foi possível concluir o envio automático agora. Você também pode encaminhar diretamente para clinicaitamed@uol.com.br.',
          fallback: {
            recipient: CAREERS_RECIPIENT,
            subject,
            body: textBody,
          },
        });
      }
    });
  });

  if (process.env.NODE_ENV === 'production') {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  } else {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Clínica Itamed server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
