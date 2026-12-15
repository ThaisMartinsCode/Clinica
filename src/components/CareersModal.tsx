import { ChangeEvent, FormEvent, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Briefcase,
  CheckCircle2,
  FileText,
  Mail,
  Send,
  Stethoscope,
  Upload,
  X,
} from 'lucide-react';
import { CONTACT_INFO } from '../data/clinicData';

export type CareerTrack = 'medicos' | 'outras';

interface CareersModalProps {
  isOpen: boolean;
  initialTrack: CareerTrack;
  onClose: () => void;
}

interface CareerFormErrors {
  name?: string;
  email?: string;
  phone?: string;
  crm?: string;
  specialtyOrRole?: string;
  resume?: string;
}

interface SubmissionResult {
  delivered: boolean;
  recipient: string;
  fileName: string;
  mailtoHref?: string;
}

const EASE_CAMPAIGN = [0.22, 1, 0.36, 1] as const;
const MAX_SIZE_BYTES = 5 * 1024 * 1024;
const ALLOWED_EXTENSIONS = ['.pdf', '.doc', '.docx'];

function formatPhone(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 11);
  if (digits.length <= 2) return digits;
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

export function CareersModal({ isOpen, initialTrack, onClose }: CareersModalProps) {
  const [track, setTrack] = useState<CareerTrack>(initialTrack);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [crm, setCrm] = useState('');
  const [specialtyOrRole, setSpecialtyOrRole] = useState('');
  const [message, setMessage] = useState('');
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [errors, setErrors] = useState<CareerFormErrors>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<SubmissionResult | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      setTrack(initialTrack);
      setErrors({});
      setServerError(null);
      setResult(null);
    }
  }, [isOpen, initialTrack]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] || null;
    if (!file) {
      setResumeFile(null);
      return;
    }

    const lower = file.name.toLowerCase();
    const hasAllowedExt = ALLOWED_EXTENSIONS.some((ext) => lower.endsWith(ext));
    if (!hasAllowedExt) {
      setResumeFile(null);
      setErrors((prev) => ({
        ...prev,
        resume: 'Envie o currículo apenas em PDF ou Word (.pdf, .doc, .docx).',
      }));
      return;
    }

    if (file.size > MAX_SIZE_BYTES) {
      setResumeFile(null);
      setErrors((prev) => ({
        ...prev,
        resume: 'O arquivo deve ter no máximo 5 MB.',
      }));
      return;
    }

    setResumeFile(file);
    setErrors((prev) => ({ ...prev, resume: undefined }));
  };

  const validate = (): CareerFormErrors => {
    const next: CareerFormErrors = {};
    if (name.trim().length < 2) next.name = 'Informe seu nome completo.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Informe um e-mail válido.';
    }
    if (phone.replace(/\D/g, '').length < 10) {
      next.phone = 'Informe um telefone ou WhatsApp com DDD.';
    }
    if (track === 'medicos' && crm.trim().length < 3) {
      next.crm = 'Informe o CRM.';
    }
    if (specialtyOrRole.trim().length < 2) {
      next.specialtyOrRole =
        track === 'medicos'
          ? 'Informe sua especialidade médica.'
          : 'Informe a função ou área pretendida.';
    }
    if (!resumeFile) {
      next.resume = 'Anexe seu currículo em PDF ou Word (.pdf, .doc, .docx).';
    }
    return next;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setServerError(null);
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0 || !resumeFile) return;

    setSubmitting(true);
    try {
      const formData = new FormData();
      formData.append('track', track);
      formData.append('name', name.trim());
      formData.append('email', email.trim());
      formData.append('phone', phone.trim());
      if (track === 'medicos') {
        formData.append('crm', crm.trim());
      }
      formData.append('specialtyOrRole', specialtyOrRole.trim());
      formData.append('message', message.trim());
      formData.append('resume', resumeFile);

      const response = await fetch('/api/careers', {
        method: 'POST',
        body: formData,
      });

      const data = (await response.json()) as {
        delivered?: boolean;
        recipient?: string;
        subject?: string;
        body?: string;
        fileName?: string;
        error?: string;
      };

      if (!response.ok) {
        setServerError(data.error || 'Não foi possível enviar o currículo agora.');
        return;
      }

      const recipient = data.recipient || CONTACT_INFO.email;
      const mailtoHref =
        !data.delivered && data.subject && data.body
          ? `mailto:${recipient}?subject=${encodeURIComponent(data.subject)}&body=${encodeURIComponent(data.body)}`
          : undefined;

      setResult({
        delivered: Boolean(data.delivered),
        recipient,
        fileName: data.fileName || resumeFile.name,
        mailtoHref,
      });
    } catch {
      setServerError(
        `Não foi possível enviar automaticamente. Encaminhe seu currículo para ${CONTACT_INFO.email}.`
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setPhone('');
    setCrm('');
    setSpecialtyOrRole('');
    setMessage('');
    setResumeFile(null);
    setErrors({});
    setServerError(null);
    setResult(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6 bg-[#102D4C]/65 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="careers-modal-title"
          onClick={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.99 }}
            transition={{ duration: 0.28, ease: EASE_CAMPAIGN }}
            className="relative w-full max-w-xl max-h-[92dvh] flex flex-col bg-white rounded-t-3xl sm:rounded-3xl overflow-hidden shadow-editorial-dark border border-[#102D4C]/12"
          >
            {/* Header */}
            <div className="bg-itamed-grain bg-gradient-to-br from-[#102D4C] to-[#1D517E] text-white px-5 sm:px-8 py-5 sm:py-6 flex items-start justify-between gap-4 shrink-0">
              <div className="relative z-10">
                <p className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#78A9C9]">
                  Trabalhe conosco · Clínica Itamed
                </p>
                <h2
                  id="careers-modal-title"
                  className="mt-1.5 font-display font-bold text-[21px] sm:text-[24px] leading-tight tracking-[-0.02em] text-white"
                >
                  Envie seu currículo
                </h2>
                <p className="mt-1 text-[13px] text-white/80">
                  Currículos em PDF ou Word encaminhados para {CONTACT_INFO.email}.
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Fechar janela Trabalhe Conosco"
                className="relative z-10 w-10 h-10 inline-flex items-center justify-center rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors shrink-0 cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {result ? (
              <div className="px-5 sm:px-8 py-7 sm:py-8 overflow-y-auto space-y-5">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-2xl bg-[#E9EEF2] text-[#236A9B] inline-flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-[20px] text-[#102D4C]">
                      {result.delivered
                        ? 'Currículo enviado com sucesso!'
                        : 'Cadastro validado — pronto para enviar por e-mail'}
                    </h3>
                    <p className="mt-1.5 text-[14px] leading-[1.6] text-[#102D4C]/78">
                      {result.delivered ? (
                        <>
                          Recebemos seu arquivo <strong>{result.fileName}</strong> e encaminhamos
                          diretamente para <strong>{result.recipient}</strong>.
                        </>
                      ) : (
                        <>
                          Seus dados e o arquivo <strong>{result.fileName}</strong> foram validados.
                          Clique abaixo para abrir seu e-mail já preenchido para{' '}
                          <strong>{result.recipient}</strong> e anexar o arquivo.
                        </>
                      )}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  {result.mailtoHref && (
                    <a
                      href={result.mailtoHref}
                      className="btn-sheen flex-1 inline-flex items-center justify-center gap-2.5 bg-[#236A9B] hover:bg-[#102D4C] text-white text-[14px] font-semibold px-6 py-3.5 min-h-[48px] rounded-xl text-center"
                    >
                      <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Enviar para {result.recipient}</span>
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      handleReset();
                      onClose();
                    }}
                    className="flex-1 inline-flex items-center justify-center bg-[#E9EEF2] hover:bg-[#DDE5EC] text-[#102D4C] text-[14px] font-semibold px-6 py-3.5 min-h-[48px] rounded-xl cursor-pointer transition-colors"
                  >
                    Fechar
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="px-5 sm:px-8 py-5 sm:py-6 space-y-4 overflow-y-auto overscroll-contain"
              >
                {/* Track Switcher: Médicos vs Outras funções */}
                <div>
                  <span className="block text-[13px] font-semibold text-[#102D4C] mb-2">
                    Área de atuação
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => {
                        setTrack('medicos');
                        setErrors({});
                      }}
                      className={`inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[46px] rounded-xl text-[14px] font-semibold border transition-colors cursor-pointer ${
                        track === 'medicos'
                          ? 'bg-[#102D4C] text-white border-[#102D4C]'
                          : 'bg-[#E9EEF2]/50 text-[#102D4C] border-[#102D4C]/16 hover:border-[#236A9B]'
                      }`}
                    >
                      <Stethoscope className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Corpo clínico</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setTrack('outras');
                        setErrors({});
                      }}
                      className={`inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[46px] rounded-xl text-[14px] font-semibold border transition-colors cursor-pointer ${
                        track === 'outras'
                          ? 'bg-[#102D4C] text-white border-[#102D4C]'
                          : 'bg-[#E9EEF2]/50 text-[#102D4C] border-[#102D4C]/16 hover:border-[#236A9B]'
                      }`}
                    >
                      <Briefcase className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Equipe e atendimento</span>
                    </button>
                  </div>
                </div>

                {/* Nome */}
                <div>
                  <label
                    htmlFor="careers-name"
                    className="block text-[13px] font-semibold text-[#102D4C] mb-1.5"
                  >
                    Nome completo
                  </label>
                  <input
                    id="careers-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    placeholder={track === 'medicos' ? 'Dr(a). Nome completo' : 'Seu nome completo'}
                    className={`w-full px-4 py-3 min-h-[48px] sm:min-h-[46px] bg-[#E9EEF2]/45 border rounded-xl text-[16px] sm:text-[15px] text-[#102D4C] placeholder:text-[#102D4C]/40 focus:bg-white focus:outline-none focus:border-[#236A9B] transition-colors ${
                      errors.name ? 'border-[#B91C1C]' : 'border-[#102D4C]/16'
                    }`}
                  />
                  {errors.name && (
                    <p role="alert" className="mt-1 text-[12px] font-semibold text-[#B91C1C]">
                      {errors.name}
                    </p>
                  )}
                </div>

                {/* Email + Telefone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="careers-email"
                      className="block text-[13px] font-semibold text-[#102D4C] mb-1.5"
                    >
                      E-mail
                    </label>
                    <input
                      id="careers-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                      }}
                      placeholder="voce@email.com"
                      className={`w-full px-4 py-3 min-h-[48px] sm:min-h-[46px] bg-[#E9EEF2]/45 border rounded-xl text-[16px] sm:text-[15px] text-[#102D4C] placeholder:text-[#102D4C]/40 focus:bg-white focus:outline-none focus:border-[#236A9B] transition-colors ${
                        errors.email ? 'border-[#B91C1C]' : 'border-[#102D4C]/16'
                      }`}
                    />
                    {errors.email && (
                      <p role="alert" className="mt-1 text-[12px] font-semibold text-[#B91C1C]">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="careers-phone"
                      className="block text-[13px] font-semibold text-[#102D4C] mb-1.5"
                    >
                      Telefone / WhatsApp
                    </label>
                    <input
                      id="careers-phone"
                      type="tel"
                      inputMode="tel"
                      required
                      value={phone}
                      onChange={(e) => {
                        setPhone(formatPhone(e.target.value));
                        if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                      }}
                      placeholder="(13) 99999-9999"
                      className={`w-full px-4 py-3 min-h-[48px] sm:min-h-[46px] bg-[#E9EEF2]/45 border rounded-xl text-[16px] sm:text-[15px] tabular-nums text-[#102D4C] placeholder:text-[#102D4C]/40 focus:bg-white focus:outline-none focus:border-[#236A9B] transition-colors ${
                        errors.phone ? 'border-[#B91C1C]' : 'border-[#102D4C]/16'
                      }`}
                    />
                    {errors.phone && (
                      <p role="alert" className="mt-1 text-[12px] font-semibold text-[#B91C1C]">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                {/* CRM (for doctors) + Especialidade / Função */}
                <div className={`grid grid-cols-1 ${track === 'medicos' ? 'sm:grid-cols-12' : ''} gap-4`}>
                  {track === 'medicos' && (
                    <div className="sm:col-span-4">
                      <label
                        htmlFor="careers-crm"
                        className="block text-[13px] font-semibold text-[#102D4C] mb-1.5"
                      >
                        CRM
                      </label>
                      <input
                        id="careers-crm"
                        type="text"
                        required
                        value={crm}
                        onChange={(e) => {
                          setCrm(e.target.value);
                          if (errors.crm) setErrors((prev) => ({ ...prev, crm: undefined }));
                        }}
                        placeholder="CRM-SP 000000"
                        className={`w-full px-4 py-3 min-h-[48px] sm:min-h-[46px] bg-[#E9EEF2]/45 border rounded-xl text-[16px] sm:text-[15px] text-[#102D4C] placeholder:text-[#102D4C]/40 focus:bg-white focus:outline-none focus:border-[#236A9B] transition-colors ${
                          errors.crm ? 'border-[#B91C1C]' : 'border-[#102D4C]/16'
                        }`}
                      />
                      {errors.crm && (
                        <p role="alert" className="mt-1 text-[12px] font-semibold text-[#B91C1C]">
                          {errors.crm}
                        </p>
                      )}
                    </div>
                  )}

                  <div className={track === 'medicos' ? 'sm:col-span-8' : ''}>
                    <label
                      htmlFor="careers-role"
                      className="block text-[13px] font-semibold text-[#102D4C] mb-1.5"
                    >
                      {track === 'medicos' ? 'Especialidade médica' : 'Função ou área de interesse'}
                    </label>
                    <input
                      id="careers-role"
                      type="text"
                      required
                      value={specialtyOrRole}
                      onChange={(e) => {
                        setSpecialtyOrRole(e.target.value);
                        if (errors.specialtyOrRole) {
                          setErrors((prev) => ({ ...prev, specialtyOrRole: undefined }));
                        }
                      }}
                      placeholder={
                        track === 'medicos'
                          ? 'Ex.: Cardiologia, Clínica Geral, Pediatria...'
                          : 'Ex.: Recepção, Enfermagem, Fisioterapia, Administrativo...'
                      }
                      className={`w-full px-4 py-3 min-h-[48px] sm:min-h-[46px] bg-[#E9EEF2]/45 border rounded-xl text-[16px] sm:text-[15px] text-[#102D4C] placeholder:text-[#102D4C]/40 focus:bg-white focus:outline-none focus:border-[#236A9B] transition-colors ${
                        errors.specialtyOrRole ? 'border-[#B91C1C]' : 'border-[#102D4C]/16'
                      }`}
                    />
                    {errors.specialtyOrRole && (
                      <p role="alert" className="mt-1 text-[12px] font-semibold text-[#B91C1C]">
                        {errors.specialtyOrRole}
                      </p>
                    )}
                  </div>
                </div>

                {/* Upload PDF/WORD */}
                <div>
                  <label
                    htmlFor="careers-resume"
                    className="block text-[13px] font-semibold text-[#102D4C] mb-1.5"
                  >
                    Currículo (PDF ou Word · máx. 5 MB)
                  </label>
                  <input
                    ref={fileInputRef}
                    id="careers-resume"
                    type="file"
                    accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                    onChange={handleFileChange}
                    className="sr-only"
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className={`w-full px-4 py-4 rounded-xl border border-dashed text-left flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                      errors.resume
                        ? 'border-[#B91C1C] bg-[#FEF2F2]'
                        : resumeFile
                          ? 'border-[#236A9B] bg-[#E9EEF2]/65'
                          : 'border-[#102D4C]/25 bg-[#E9EEF2]/35 hover:border-[#236A9B] hover:bg-[#E9EEF2]/60'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-10 h-10 rounded-xl bg-white border border-[#102D4C]/12 text-[#236A9B] inline-flex items-center justify-center shrink-0">
                        {resumeFile ? (
                          <FileText className="w-5 h-5" aria-hidden="true" />
                        ) : (
                          <Upload className="w-5 h-5" aria-hidden="true" />
                        )}
                      </div>
                      <div className="min-w-0">
                        <p className="text-[14px] font-semibold text-[#102D4C] truncate">
                          {resumeFile ? resumeFile.name : 'Selecionar currículo (PDF, DOC ou DOCX)'}
                        </p>
                        <p className="text-[12px] text-[#102D4C]/60">
                          {resumeFile
                            ? `${(resumeFile.size / 1024 / 1024).toFixed(2)} MB · Toque para trocar`
                            : 'Envio direto para clinicaitamed@uol.com.br'}
                        </p>
                      </div>
                    </div>
                  </button>
                  {errors.resume && (
                    <p role="alert" className="mt-1 text-[12px] font-semibold text-[#B91C1C]">
                      {errors.resume}
                    </p>
                  )}
                </div>

                {/* Mensagem opcional */}
                <div>
                  <label
                    htmlFor="careers-message"
                    className="block text-[13px] font-semibold text-[#102D4C] mb-1.5"
                  >
                    Breve apresentação <span className="font-normal text-[#102D4C]/55">(opcional)</span>
                  </label>
                  <textarea
                    id="careers-message"
                    rows={2}
                    maxLength={1000}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Conte brevemente sua disponibilidade ou experiência..."
                    className="w-full px-4 py-3 bg-[#E9EEF2]/45 border border-[#102D4C]/16 rounded-xl text-[16px] sm:text-[15px] text-[#102D4C] placeholder:text-[#102D4C]/40 focus:bg-white focus:outline-none focus:border-[#236A9B] transition-colors resize-none"
                  />
                </div>

                {serverError && (
                  <p role="alert" className="text-[13px] font-semibold text-[#B91C1C]">
                    {serverError}
                  </p>
                )}

                <div className="pt-1 pb-[max(0.25rem,env(safe-area-inset-bottom))]">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="btn-sheen w-full inline-flex items-center justify-center gap-2.5 bg-[#102D4C] hover:bg-[#236A9B] disabled:opacity-60 text-white text-[15px] font-semibold px-6 py-4 min-h-[52px] rounded-xl cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#236A9B]"
                  >
                    <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{submitting ? 'Enviando currículo...' : 'Enviar currículo'}</span>
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
