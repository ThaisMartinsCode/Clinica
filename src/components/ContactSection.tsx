import { useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { CONTACT_INFO } from '../data/clinicData';
import { ClinicMap } from './ClinicMap';
import { Reveal } from './Reveal';

// Maps Date.getDay() (0=Sun..6=Sat) to CONTACT_INFO.weeklyHours index (0=Mon..6=Sun)
function getTodayScheduleIndex(): number {
  const day = new Date().getDay();
  return day === 0 ? 6 : day - 1;
}

export function ContactSection() {
  const [copiedField, setCopiedField] = useState<'address' | 'phone' | null>(null);
  const todayIndex = getTodayScheduleIndex();

  const handleCopy = async (text: string, field: 'address' | 'phone') => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Fallback if clipboard API is restricted
    }
    setCopiedField(field);
    window.setTimeout(() => {
      setCopiedField((current) => (current === field ? null : current));
    }, 2200);
  };

  return (
    <section id="contato" className="bg-white py-16 sm:py-24 lg:py-32" aria-labelledby="contact-heading">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10">
        {/* Scene Header */}
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-12 items-end pb-10 sm:pb-14 lg:pb-16">
            <div className="lg:col-span-6">
              <p className="font-mono text-[12px] font-medium tracking-[0.14em] uppercase text-[#236A9B]">
                05 — Localização
              </p>
              <h2
                id="contact-heading"
                className="mt-3 sm:mt-4 font-display font-bold text-[#102D4C] text-[clamp(1.85rem,4.5vw,3.5rem)] leading-[1.06] tracking-[-0.03em]"
              >
                Pertinho de você.
              </h2>
            </div>

            <div className="lg:col-span-6 lg:flex lg:justify-end">
              <p className="text-[15px] sm:text-[16px] lg:text-[17px] leading-[1.6] text-[#102D4C]/78 lg:text-right">
                Rua Expedicionário Poitena, 68 — Centro.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-stretch">
          {/* Left Info Column */}
          <Reveal className="lg:col-span-5 flex flex-col justify-between">
            <div className="border-t border-[#102D4C]/14">
              {/* Address */}
              <div className="py-5 sm:py-6 border-b border-[#102D4C]/12">
                <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-4">
                  <p className="font-mono text-[11px] tracking-[0.12em] uppercase text-[#236A9B]">
                    Endereço
                  </p>
                  <button
                    type="button"
                    onClick={() => handleCopy(CONTACT_INFO.fullAddress, 'address')}
                    className="inline-flex items-center gap-1.5 font-mono text-[12px] text-[#102D4C]/70 hover:text-[#236A9B] transition-colors min-h-[32px] cursor-pointer"
                  >
                    {copiedField === 'address' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#236A9B]" aria-hidden="true" />
                        <span className="text-[#236A9B]">Copiado</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copiar endereço</span>
                      </>
                    )}
                  </button>
                </div>
                <p className="mt-2 font-display font-bold text-[19px] sm:text-[20px] text-[#102D4C]">
                  {CONTACT_INFO.street}
                </p>
                <p className="mt-1 text-[14px] sm:text-[15px] text-[#102D4C]/80">
                  {CONTACT_INFO.neighborhoodCity} · {CONTACT_INFO.cep}
                </p>
              </div>

              {/* Hours */}
              <div className="py-5 sm:py-6 border-b border-[#102D4C]/12">
                <p className="font-mono text-[11px] tracking-[0.12em] uppercase text-[#236A9B]">
                  Horário de atendimento
                </p>
                <dl className="mt-3 space-y-1.5 text-[14px]">
                  {CONTACT_INFO.weeklyHours.map((entry, idx) => {
                    const isToday = idx === todayIndex;
                    return (
                      <div
                        key={entry.day}
                        className={`flex items-baseline justify-between gap-4 rounded-lg px-2.5 py-1 -mx-2.5 ${
                          isToday ? 'bg-[#E9EEF2]/80' : ''
                        }`}
                      >
                        <dt
                          className={
                            isToday ? 'font-semibold text-[#102D4C]' : 'text-[#102D4C]/75'
                          }
                        >
                          {entry.day}
                          {isToday && (
                            <span className="ml-2 font-mono text-[10px] uppercase tracking-[0.08em] text-[#236A9B]">
                              Hoje
                            </span>
                          )}
                        </dt>
                        <dd
                          className={`tabular-nums font-semibold ${
                            entry.closed
                              ? 'text-[#102D4C]/45 font-mono text-[12px] uppercase tracking-[0.08em]'
                              : isToday
                                ? 'text-[#236A9B]'
                                : 'text-[#102D4C]'
                          }`}
                        >
                          {entry.hours}
                        </dd>
                      </div>
                    );
                  })}
                </dl>
              </div>

              {/* Reception Channels */}
              <div className="py-5 sm:py-6 border-b border-[#102D4C]/12 space-y-3.5 text-[15px]">
                <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-4">
                  <p className="font-mono text-[11px] tracking-[0.12em] uppercase text-[#236A9B]">
                    Recepção
                  </p>
                  <button
                    type="button"
                    onClick={() => handleCopy(CONTACT_INFO.phone, 'phone')}
                    className="inline-flex items-center gap-1.5 font-mono text-[12px] text-[#102D4C]/70 hover:text-[#236A9B] transition-colors min-h-[32px] cursor-pointer"
                  >
                    {copiedField === 'phone' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#236A9B]" aria-hidden="true" />
                        <span className="text-[#236A9B]">Copiado</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copiar telefone</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-0.5 sm:gap-4">
                  <span className="text-[14px] sm:text-[15px] text-[#102D4C]/65">Telefone Fixo</span>
                  <a
                    href={`tel:${CONTACT_INFO.phone.replace(/\D/g, '')}`}
                    className="font-semibold tabular-nums text-[#102D4C] hover:text-[#236A9B] py-0.5"
                  >
                    {CONTACT_INFO.phone}
                  </a>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-0.5 sm:gap-4">
                  <span className="text-[14px] sm:text-[15px] text-[#102D4C]/65">
                    WhatsApp ({CONTACT_INFO.whatsappNote})
                  </span>
                  <a
                    href={`https://wa.me/${CONTACT_INFO.whatsappDigits}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold tabular-nums text-[#102D4C] hover:text-[#236A9B] py-0.5"
                  >
                    {CONTACT_INFO.whatsapp}
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right Interactive Google Map Column */}
          <Reveal delay={0.1} className="lg:col-span-7 flex">
            <div className="w-full rounded-[22px] sm:rounded-[24px] overflow-hidden border border-[#102D4C]/12 bg-[#E9EEF2] shadow-editorial flex flex-col">
              <div className="px-5 sm:px-6 py-4 bg-white border-b border-[#102D4C]/10 flex flex-wrap items-center justify-between gap-3">
                <span className="font-mono text-[12px] tracking-[0.06em] text-[#102D4C]">
                  Centro · Itanhaém/SP
                </span>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CONTACT_INFO.mapQuery)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-[12px] text-[#236A9B] hover:text-[#102D4C] transition-colors"
                >
                  <span>Abrir no Google Maps</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>

              <div className="flex-1">
                <ClinicMap />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
