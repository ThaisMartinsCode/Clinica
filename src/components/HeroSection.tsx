import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, FileText } from 'lucide-react';
import { CLINIC_IMAGES, ServiceCategory } from '../data/clinicData';
import { EditorialImage } from './EditorialImage';

interface HeroSectionProps {
  onOpenBooking: (category?: ServiceCategory) => void;
}

const EASE_CAMPAIGN = [0.22, 1, 0.36, 1] as const;

export function HeroSection({ onOpenBooking }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '8%']);

  return (
    <section
      ref={sectionRef}
      id="inicio"
      className="bg-itamed-grain bg-gradient-to-br from-[#102D4C] via-[#102D4C] to-[#1C4D78] text-white pt-[68px] sm:pt-[72px] overflow-hidden"
      aria-labelledby="hero-heading"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-10 py-12 sm:py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-12 lg:gap-12 items-center">
          {/* Left Campaign Copy — Cascade Entrance */}
          <div className="lg:col-span-6 flex flex-col items-start">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE_CAMPAIGN }}
              className="font-mono text-[11px] sm:text-[12px] font-medium tracking-[0.14em] uppercase text-[#78A9C9]"
            >
              Cuidar bem é a nossa especialidade
            </motion.p>

            <motion.h1
              id="hero-heading"
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: EASE_CAMPAIGN }}
              className="mt-4 sm:mt-6 font-display font-bold text-white text-[clamp(2.15rem,5.5vw,4.75rem)] leading-[1.03] tracking-[-0.035em]"
            >
              Sua saúde merece mais que pressa.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.18, ease: EASE_CAMPAIGN }}
              className="mt-5 sm:mt-7 text-[16px] sm:text-[17px] lg:text-[19px] leading-[1.6] tracking-[0.005em] text-white/85 max-w-[46ch]"
            >
              Consultas, exames e fisioterapia em um só lugar, no Centro de Itanhaém.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.28, ease: EASE_CAMPAIGN }}
              className="mt-8 sm:mt-10 w-full sm:w-auto flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4"
            >
              <button
                type="button"
                onClick={() => onOpenBooking('Consulta Médica')}
                className="btn-sheen w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-white hover:bg-[#E9EEF2] text-[#102D4C] text-[15px] font-semibold px-7 sm:px-8 py-4 min-h-[52px] sm:min-h-[54px] rounded-xl whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#78A9C9]"
              >
                <span>Solicitar agendamento</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>

              <a
                href="#resultados"
                className="btn-sheen w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-white/8 hover:bg-white/16 text-white border border-[#78A9C9]/45 text-[15px] font-semibold px-6 sm:px-7 py-4 min-h-[52px] sm:min-h-[54px] rounded-xl whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#78A9C9]"
              >
                <FileText className="w-4 h-4 shrink-0 text-[#78A9C9]" aria-hidden="true" />
                <span>Retirar resultado</span>
              </a>
            </motion.div>

            {/* Quiet Unboxed Campaign Metadata */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4, ease: EASE_CAMPAIGN }}
              className="mt-9 sm:mt-12 pt-5 sm:pt-6 border-t border-[#78A9C9]/25 w-full flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[11px] sm:text-[12px] tracking-[0.06em] text-[#78A9C9]"
            >
              <span>09 especialidades</span>
              <span aria-hidden="true">·</span>
              <span>Exames no local</span>
              <span aria-hidden="true">·</span>
              <span>Planinho Fidelidade R$ 40/mês</span>
            </motion.div>
          </div>

          {/* Right Official Facade Photography with Rounded Mask & Gentle Parallax */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.16, ease: EASE_CAMPAIGN }}
            className="lg:col-span-6"
          >
            <div className="relative rounded-[24px] sm:rounded-[28px] overflow-hidden border border-[#78A9C9]/25 shadow-editorial-dark aspect-[16/10] sm:aspect-[4/3] w-full bg-[#0C233C]">
              <motion.div style={{ y: imageY }} className="w-full h-[106%] -mt-[3%]">
                <EditorialImage
                  src={CLINIC_IMAGES.heroCare}
                  alt="Fachada da Clínica Itamed no Centro de Itanhaém/SP"
                  fallbackTitle="Clínica Itamed · Itanhaém"
                  tone="dark"
                  priority
                  className="w-full h-full object-cover object-center"
                />
              </motion.div>

              {/* Subtle Bottom Caption Scrim */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#102D4C]/85 via-[#102D4C]/35 to-transparent pt-10 pb-4 sm:pb-5 px-5 sm:px-6">
                <p className="font-mono text-[11px] tracking-[0.12em] uppercase text-[#78A9C9]">
                  Centro · Itanhaém/SP
                </p>
                <p className="mt-0.5 font-display font-semibold text-[15px] sm:text-[17px] leading-snug text-white">
                  Saúde de verdade, a poucos passos de você.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
