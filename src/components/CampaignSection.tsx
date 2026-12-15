import { ArrowRight } from 'lucide-react';
import { ServiceCategory } from '../data/clinicData';
import { Reveal } from './Reveal';

interface CampaignSectionProps {
  onOpenBooking: (category?: ServiceCategory) => void;
}

export function CampaignSection({ onOpenBooking }: CampaignSectionProps) {
  return (
    <section
      className="bg-[#E9EEF2] py-14 sm:py-16 lg:py-24"
      aria-labelledby="final-cta-heading"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10">
        <Reveal>
          <div className="bg-itamed-grain bg-gradient-to-br from-[#102D4C] to-[#236A9B] text-white rounded-[24px] sm:rounded-[28px] p-7 sm:p-12 lg:p-16 shadow-editorial-dark overflow-hidden">
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-8 lg:gap-12 items-end">
              <div className="lg:col-span-8">
                <p className="font-mono text-[12px] font-medium tracking-[0.14em] uppercase text-[#78A9C9]">
                  06 — Agendamento
                </p>

                <h2
                  id="final-cta-heading"
                  className="mt-3 sm:mt-4 font-display font-bold text-white text-[clamp(1.85rem,4.5vw,3.6rem)] leading-[1.06] tracking-[-0.03em]"
                >
                  Seu próximo passo começa aqui.
                </h2>

                <p className="mt-4 sm:mt-5 text-[15px] sm:text-[16px] lg:text-[18px] leading-[1.6] text-white/85 max-w-[46ch]">
                  Solicite seu agendamento em menos de um minuto.
                </p>
              </div>

              <div className="lg:col-span-4 flex flex-col items-stretch sm:items-start lg:items-end justify-end">
                <button
                  type="button"
                  onClick={() => onOpenBooking('Consulta Médica')}
                  className="btn-sheen inline-flex items-center justify-between gap-4 w-full sm:w-auto bg-white hover:bg-[#E9EEF2] text-[#102D4C] text-[15px] font-semibold px-7 sm:px-8 py-4 min-h-[52px] sm:min-h-[54px] rounded-xl whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <span>Solicitar agendamento</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
