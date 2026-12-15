import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { CLINIC_IMAGES, CONTACT_INFO, EXAMS_LIST, ServiceCategory } from '../data/clinicData';
import { EditorialImage } from './EditorialImage';
import { Reveal } from './Reveal';

interface DiagnosticsSectionProps {
  onOpenBooking: (category?: ServiceCategory, note?: string) => void;
}

export function DiagnosticsSection({ onOpenBooking }: DiagnosticsSectionProps) {
  const questionsWhatsAppHref = `https://wa.me/${CONTACT_INFO.whatsappDigits}?text=${encodeURIComponent(
    'Olá, Clínica Itamed! Tenho uma dúvida sobre exames ou atendimentos e gostaria de falar com o time.'
  )}`;

  return (
    <section
      id="exames"
      className="bg-itamed-grain bg-gradient-to-br from-[#102D4C] via-[#102D4C] to-[#1A4972] text-white py-16 sm:py-24 lg:py-32"
      aria-labelledby="diagnostics-heading"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-10">
        {/* Scene Header */}
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-12 items-end pb-10 sm:pb-14 lg:pb-16">
            <div className="lg:col-span-7">
              <p className="font-mono text-[12px] font-medium tracking-[0.14em] uppercase text-[#78A9C9]">
                02 — Exames & Fisioterapia
              </p>
              <h2
                id="diagnostics-heading"
                className="mt-3 sm:mt-4 font-display font-bold text-white text-[clamp(1.85rem,4.5vw,3.5rem)] leading-[1.06] tracking-[-0.03em]"
              >
                Diagnóstico e recuperação sob o mesmo teto.
              </h2>
            </div>

            <div className="lg:col-span-5 lg:flex lg:justify-end">
              <p className="text-[15px] sm:text-[16px] lg:text-[17px] leading-[1.6] tracking-[0.005em] text-white/80 max-w-[38ch] lg:text-right">
                Ultrassom, RX, exames laboratoriais e fisioterapia motora.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-stretch">
          {/* Left Asymmetric Campaign Media Pair */}
          <Reveal className="lg:col-span-5 flex flex-col gap-5">
            <div className="rounded-[22px] sm:rounded-[24px] overflow-hidden border border-[#78A9C9]/25 shadow-editorial-dark aspect-[4/3] bg-[#0C233C]">
              <EditorialImage
                src={CLINIC_IMAGES.diagnosticsCare}
                alt="Especialista preparando equipamento de ultrassom na Clínica Itamed"
                fallbackTitle="Diagnóstico por Imagem"
                tone="dark"
                className="w-full h-full object-cover object-center"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-5 items-center">
              <div className="sm:col-span-7 rounded-[20px] overflow-hidden border border-[#78A9C9]/25 aspect-[16/10] bg-[#0C233C]">
                <EditorialImage
                  src={CLINIC_IMAGES.physiotherapy}
                  alt="Sala de fisioterapia motora da Clínica Itamed"
                  fallbackTitle="Fisioterapia Motora"
                  tone="dark"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <div className="sm:col-span-5">
                <p className="font-mono text-[11px] tracking-[0.1em] uppercase text-[#78A9C9]">
                  Fisioterapia Motora
                </p>
                <p className="mt-1.5 text-[14px] leading-[1.5] text-white/85">
                  Atendimento exclusivo para adultos.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Right Exam Cards (Walk-in cards are purely informational; bookable cards open scheduling) */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-7 sm:gap-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {EXAMS_LIST.map((item, idx) => (
                <Reveal key={item.code} delay={idx * 0.05} y={16}>
                  {item.requiresBooking ? (
                    <button
                      type="button"
                      onClick={() =>
                        onOpenBooking(
                          item.bookingCategory || 'Exames e Diagnósticos',
                          item.bookingOption || item.title
                        )
                      }
                      className="group w-full h-full text-left p-5 sm:p-6 lg:p-7 rounded-2xl bg-white/10 hover:bg-[#236A9B]/85 border border-[#78A9C9]/38 hover:border-white/45 transition-all duration-200 hover:-translate-y-0.5 cursor-pointer flex flex-col justify-between gap-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#78A9C9]"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <span className="font-mono text-[11px] tracking-[0.1em] tabular-nums text-[#78A9C9]">
                              {item.code}
                            </span>
                            <h3 className="mt-1.5 font-display font-bold text-[19px] sm:text-[21px] leading-[1.2] tracking-[-0.015em] text-white">
                              {item.title}
                            </h3>
                          </div>
                          <span className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.06em] text-[#78A9C9] group-hover:text-white shrink-0 mt-0.5 transition-colors">
                            <span>Agendar</span>
                            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </span>
                        </div>
                        <p className="mt-3 text-[14px] leading-[1.58] tracking-[0.005em] text-white/88">
                          {item.detail}
                        </p>
                      </div>

                      {item.scheduleNote && (
                        <p className="pt-3 border-t border-[#78A9C9]/22 font-mono text-[11px] text-[#78A9C9] tabular-nums">
                          {item.scheduleNote}
                        </p>
                      )}
                    </button>
                  ) : (
                    <div className="w-full h-full text-left p-5 sm:p-6 lg:p-7 rounded-2xl bg-white/[0.04] border border-[#78A9C9]/18 flex flex-col justify-between gap-4">
                      <div>
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <span className="font-mono text-[11px] tracking-[0.1em] tabular-nums text-[#78A9C9]/85">
                              {item.code}
                            </span>
                            <h3 className="mt-1.5 font-display font-bold text-[19px] sm:text-[21px] leading-[1.2] tracking-[-0.015em] text-white">
                              {item.title}
                            </h3>
                          </div>
                          <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#78A9C9]/85 shrink-0 mt-1 text-right">
                            Ordem de chegada
                          </span>
                        </div>
                        <p className="mt-3 text-[14px] leading-[1.58] tracking-[0.005em] text-white/82">
                          {item.detail}
                        </p>
                      </div>

                      {item.scheduleNote && (
                        <p className="pt-3 border-t border-[#78A9C9]/18 font-mono text-[11px] text-[#78A9C9] tabular-nums">
                          {item.scheduleNote}
                        </p>
                      )}
                    </div>
                  )}
                </Reveal>
              ))}
            </div>

            {/* Bottom Support Bar — "Dúvidas? Fale com o nosso time!" */}
            <Reveal delay={0.18}>
              <div className="pt-5 border-t border-[#78A9C9]/25 flex flex-col sm:flex-row sm:items-center justify-between gap-4 sm:gap-5">
                <p className="text-[14px] text-white/80 max-w-[42ch]">
                  RX e exames laboratoriais funcionam por ordem de chegada nos horários acima.
                </p>
                <a
                  href={questionsWhatsAppHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-sheen w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-white hover:bg-[#E9EEF2] text-[#102D4C] text-[14px] font-semibold px-5 sm:px-6 py-3.5 min-h-[50px] rounded-xl text-center whitespace-normal sm:whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#78A9C9]"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Dúvidas? Fale com o nosso time!</span>
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
