import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { CLINIC_IMAGES, CONTACT_INFO, FIDELITY_PLAN } from '../data/clinicData';
import { EditorialImage } from './EditorialImage';
import { Reveal } from './Reveal';

function AnimatedPriceCounter({ target }: { target: number }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const prefersReducedMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(prefersReducedMotion ? target : 0);

  useEffect(() => {
    if (prefersReducedMotion) {
      setDisplayValue(target);
      return;
    }
    if (!isInView) return;

    let frameId = 0;
    const duration = 900;
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // Cubic ease-out
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(eased * target));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, target, prefersReducedMotion]);

  return (
    <span ref={ref} className="tabular-nums">
      R$ {displayValue},00
    </span>
  );
}

export function FidelityPlanSection() {
  const planWhatsAppHref = `https://wa.me/${CONTACT_INFO.whatsappDigits}?text=${encodeURIComponent(
    'Olá, Clínica Itamed! Gostaria de aderir ao Planinho Fidelidade Itamed (R$ 40,00 mensais).'
  )}`;

  return (
    <section
      id="planinho"
      className="bg-[#E9EEF2] py-16 sm:py-24 lg:py-32 border-b border-[#102D4C]/10"
      aria-labelledby="fidelity-plan-heading"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10">
        {/* Scene Header */}
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-12 items-end pb-10 sm:pb-14 lg:pb-16">
            <div className="lg:col-span-7">
              <p className="font-mono text-[12px] font-medium tracking-[0.14em] uppercase text-[#236A9B]">
                04 — Planinho Fidelidade
              </p>
              <h2
                id="fidelity-plan-heading"
                className="mt-3 sm:mt-4 font-display font-bold text-[#102D4C] text-[clamp(1.85rem,4.5vw,3.5rem)] leading-[1.06] tracking-[-0.03em]"
              >
                Cuidar da família cabe no bolso.
              </h2>
            </div>

            <div className="lg:col-span-5 lg:flex lg:justify-end">
              <p className="text-[15px] sm:text-[16px] lg:text-[17px] leading-[1.6] text-[#102D4C]/78 max-w-[38ch] lg:text-right">
                R$ 40,00 por mês. Até 4 dependentes sem custo adicional.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
          {/* Left Column (5 cols): Giant Animated R$ 40 Card + Family Photo */}
          <Reveal className="lg:col-span-5 flex flex-col gap-5 sm:gap-6">
            <div className="bg-itamed-grain bg-gradient-to-br from-[#236A9B] to-[#102D4C] text-white rounded-[24px] p-6 sm:p-9 lg:p-10 shadow-editorial-dark flex flex-col justify-between gap-7 sm:gap-8 overflow-hidden">
              <div className="relative z-10">
                <p className="font-mono text-[11px] tracking-[0.12em] uppercase text-[#78A9C9]">
                  {FIDELITY_PLAN.name}
                </p>

                <div className="mt-4 sm:mt-5 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span className="font-display font-bold text-[clamp(2.45rem,9vw,4.5rem)] leading-none tracking-[-0.035em] text-white">
                    <AnimatedPriceCounter target={FIDELITY_PLAN.priceValue} />
                  </span>
                  <span className="font-mono text-[12px] sm:text-[13px] tracking-[0.08em] uppercase text-[#78A9C9]">
                    / {FIDELITY_PLAN.period}
                  </span>
                </div>

                <p className="mt-4 text-[14px] sm:text-[15px] leading-[1.6] text-white/88">
                  Apenas o titular paga a mensalidade — inclua até 4 dependentes sem custo
                  adicional.
                </p>
              </div>

              <div className="relative z-10">
                <a
                  href={planWhatsAppHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-sheen w-full inline-flex items-center justify-between gap-4 bg-white hover:bg-[#E9EEF2] text-[#102D4C] text-[15px] font-semibold px-6 sm:px-7 py-4 min-h-[52px] rounded-xl whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <span>Aderir ao Planinho</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="rounded-[24px] overflow-hidden border border-[#102D4C]/12 shadow-editorial aspect-[4/3] bg-white">
              <EditorialImage
                src={CLINIC_IMAGES.familyPlan}
                alt="Família chegando com tranquilidade à recepção da Clínica Itamed"
                fallbackTitle="Planinho Fidelidade Itamed"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </Reveal>

          {/* Right Column (7 cols): Transparent Conditions & Benefits */}
          <Reveal delay={0.1} className="lg:col-span-7 flex">
            <div className="w-full bg-white rounded-[24px] border border-[#102D4C]/10 p-6 sm:p-9 lg:p-12 shadow-editorial flex flex-col justify-between">
              <div>
                <div className="pb-5 sm:pb-6 border-b border-[#102D4C]/12 flex flex-wrap items-center justify-between gap-2 sm:gap-3">
                  <p className="font-mono text-[12px] tracking-[0.12em] uppercase text-[#236A9B]">
                    Vantagens e condições
                  </p>
                  <span className="font-mono text-[12px] text-[#102D4C]/65">
                    Titular + até 4 dependentes
                  </span>
                </div>

                <ul className="divide-y divide-[#102D4C]/10">
                  {FIDELITY_PLAN.benefits.map((item) => (
                    <li key={item.index} className="py-5 sm:py-6 flex items-start gap-3.5 sm:gap-5">
                      <span className="font-mono text-[12px] tabular-nums text-[#236A9B] pt-1 shrink-0">
                        {item.index}
                      </span>
                      <div>
                        <h3 className="font-display font-bold text-[18px] sm:text-[19px] lg:text-[21px] leading-[1.25] tracking-[-0.015em] text-[#102D4C]">
                          {item.title}
                        </h3>
                        <p className="mt-1.5 text-[14px] sm:text-[15px] leading-[1.6] text-[#102D4C]/75">
                          {item.detail}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 sm:mt-6 pt-5 sm:pt-6 border-t border-[#102D4C]/12">
                <p className="font-mono text-[11px] tracking-[0.1em] uppercase text-[#236A9B]">
                  Exames e serviços disponíveis
                </p>
                <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[14px] font-semibold text-[#102D4C]">
                  {FIDELITY_PLAN.examsSummary.map((exam, idx) => (
                    <span key={exam} className="inline-flex items-center gap-3">
                      <span>{exam}</span>
                      {idx < FIDELITY_PLAN.examsSummary.length - 1 && (
                        <span aria-hidden="true" className="text-[#236A9B] font-normal">
                          ·
                        </span>
                      )}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
