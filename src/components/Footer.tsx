import { Instagram, MessageCircle, Phone } from 'lucide-react';
import { CONTACT_INFO, ServiceCategory } from '../data/clinicData';
import { CareerTrack } from './CareersModal';
import { ItamedLogo } from './ItamedLogo';

interface FooterProps {
  onOpenBooking: (category?: ServiceCategory, note?: string) => void;
  onOpenCareers: (track: CareerTrack) => void;
}

export function Footer({ onOpenBooking, onOpenCareers }: FooterProps) {
  const whatsappHref = `https://wa.me/${CONTACT_INFO.whatsappDigits}`;
  const phoneHref = `tel:${CONTACT_INFO.phone.replace(/\D/g, '')}`;

  return (
    <footer className="bg-itamed-grain bg-[#102D4C] text-white">
      {/* Upper "Fale conosco" Strip */}
      <div className="relative z-10 bg-[#236A9B] border-b border-white/15">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10 py-6 sm:py-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 sm:gap-6">
          <div>
            <h2 className="font-display font-bold text-[22px] sm:text-[26px] leading-tight tracking-[-0.02em] text-white">
              Fale conosco
            </h2>
            <p className="mt-1 text-[13px] sm:text-[14px] text-white/85">
              Atendimento de {CONTACT_INFO.hoursPrimary.toLowerCase()}.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <a
              href={phoneHref}
              className="btn-sheen inline-flex items-center justify-center gap-2.5 border border-white/80 hover:bg-white hover:text-[#102D4C] text-white text-[15px] font-bold tabular-nums px-6 py-3.5 min-h-[48px] rounded-xl transition-colors whitespace-nowrap"
            >
              <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{CONTACT_INFO.phone}</span>
            </a>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-sheen inline-flex items-center justify-center gap-2.5 bg-white/12 hover:bg-white hover:text-[#102D4C] border border-white/40 text-white text-[15px] font-bold tabular-nums px-6 py-3.5 min-h-[48px] rounded-xl transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{CONTACT_INFO.whatsapp}</span>
            </a>
          </div>
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-10 pt-10 pb-8 sm:pt-12 sm:pb-9">
        {/* Structured Multi-Column Layout Matching Reference */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-6 items-start">
          {/* Brand Column (Transparent Logo — No White Box) */}
          <div className="lg:col-span-3 flex flex-col items-start gap-3">
            <a href="#inicio" aria-label="Clínica Itamed — Início" className="inline-block shrink-0">
              <ItamedLogo variant="light" className="[&_img]:h-11 sm:[&_img]:h-12" />
            </a>
            <p className="text-[13px] leading-[1.55] text-white/70 max-w-[26ch]">
              {CONTACT_INFO.street} · {CONTACT_INFO.neighborhoodCity}
            </p>
          </div>

          {/* Column 1: Agendamento */}
          <div className="lg:col-span-2">
            <h3 className="font-display font-bold text-[15px] text-white">Agendamento</h3>
            <span className="block w-10 h-[2px] bg-[#78A9C9] mt-2 mb-4" aria-hidden="true" />
            <ul className="space-y-2.5 text-[14px] text-white/82">
              <li>
                <button
                  type="button"
                  onClick={() => onOpenBooking('Consulta Médica')}
                  className="hover:text-[#78A9C9] transition-colors cursor-pointer text-left"
                >
                  Agendar consulta
                </button>
              </li>
              <li>
                <a href="#planinho" className="hover:text-[#78A9C9] transition-colors">
                  Planinho Fidelidade
                </a>
              </li>
            </ul>
          </div>

          {/* Column 2: Trabalhe conosco */}
          <div className="lg:col-span-2">
            <h3 className="font-display font-bold text-[15px] text-white">Trabalhe conosco</h3>
            <span className="block w-10 h-[2px] bg-[#78A9C9] mt-2 mb-4" aria-hidden="true" />
            <ul className="space-y-2.5 text-[14px] text-white/82">
              <li>
                <button
                  type="button"
                  onClick={() => onOpenCareers('medicos')}
                  className="hover:text-[#78A9C9] transition-colors cursor-pointer text-left"
                >
                  Corpo clínico
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenCareers('outras')}
                  className="hover:text-[#78A9C9] transition-colors cursor-pointer text-left"
                >
                  Equipe e atendimento
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Links úteis */}
          <div className="lg:col-span-2">
            <h3 className="font-display font-bold text-[15px] text-white">Links úteis</h3>
            <span className="block w-10 h-[2px] bg-[#78A9C9] mt-2 mb-4" aria-hidden="true" />
            <ul className="space-y-2.5 text-[14px] text-white/82">
              <li>
                <a href="#especialidades" className="hover:text-[#78A9C9] transition-colors">
                  Especialidades
                </a>
              </li>
              <li>
                <a href="#exames" className="hover:text-[#78A9C9] transition-colors">
                  Exames e Fisioterapia
                </a>
              </li>
              <li>
                <a href="#resultados" className="hover:text-[#78A9C9] transition-colors">
                  Retirar resultado
                </a>
              </li>
              <li>
                <a href="#contato" className="hover:text-[#78A9C9] transition-colors">
                  Localização
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Nossos contatos */}
          <div className="lg:col-span-3">
            <h3 className="font-display font-bold text-[15px] text-white">Nossos contatos</h3>
            <span className="block w-10 h-[2px] bg-[#78A9C9] mt-2 mb-4" aria-hidden="true" />
            <ul className="space-y-2.5 text-[14px] text-white/82">
              <li>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#78A9C9] transition-colors tabular-nums"
                >
                  WhatsApp: {CONTACT_INFO.whatsapp}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${CONTACT_INFO.phone.replace(/\D/g, '')}`}
                  className="hover:text-[#78A9C9] transition-colors tabular-nums"
                >
                  Telefone: {CONTACT_INFO.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="hover:text-[#78A9C9] transition-colors break-all"
                >
                  {CONTACT_INFO.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Centered Social Row + Slim Copyright */}
        <div className="mt-9 pt-6 border-t border-[#78A9C9]/18 flex flex-col items-center gap-4">
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href={CONTACT_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Instagram ${CONTACT_INFO.instagramHandle}`}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 hover:bg-[#236A9B] text-white text-[13px] font-semibold transition-colors"
            >
              <Instagram className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{CONTACT_INFO.instagramHandle}</span>
            </a>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp da Clínica Itamed"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 hover:bg-[#236A9B] text-white text-[13px] font-semibold transition-colors"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
          </div>

          <p className="text-[12px] text-white/55 text-center">© 2026 Clínica Itamed.</p>
        </div>
      </div>
    </footer>
  );
}
