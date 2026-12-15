import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Plus } from 'lucide-react';
import { CONFIRMED_MEDICAL_SPECIALTIES } from '../data/clinicData';
import { Reveal } from './Reveal';

const EASE_CAMPAIGN = [0.22, 1, 0.36, 1] as const;

export function SpecialtiesSection() {
  const [selectedName, setSelectedName] = useState<string | null>(null);

  const toggleSpecialty = (name: string) => {
    setSelectedName((current) => (current === name ? null : name));
  };

  return (
    <section
      id="especialidades"
      className="bg-white py-16 sm:py-24 lg:py-32 border-b border-[#102D4C]/10"
      aria-labelledby="specialties-heading"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10">
        {/* Scene Header */}
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-12 items-end pb-10 sm:pb-14 lg:pb-16">
            <div className="lg:col-span-5">
              <p className="font-mono text-[12px] font-medium tracking-[0.14em] uppercase text-[#236A9B]">
                01 — Especialidades
              </p>
              <h2
                id="specialties-heading"
                className="mt-3 sm:mt-4 font-display font-bold text-[#102D4C] text-[clamp(1.85rem,4.5vw,3.5rem)] leading-[1.06] tracking-[-0.03em]"
              >
                Nove especialidades. Um só cuidado.
              </h2>
            </div>

            <div className="lg:col-span-7 lg:flex lg:justify-end">
              <p className="text-[15px] sm:text-[16px] lg:text-[17px] leading-[1.6] text-[#102D4C]/75 max-w-[42ch] lg:text-right">
                Toque em uma área e entenda como podemos ajudar.
              </p>
            </div>
          </div>
        </Reveal>

        {/* Interactive Blue Specialty Cards — Expand Smoothly on Click */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4 items-start">
          {CONFIRMED_MEDICAL_SPECIALTIES.map((spec, idx) => {
            const isOpen = selectedName === spec.name;

            return (
              <Reveal key={spec.name} delay={idx * 0.035} y={18}>
                <div
                  className={`rounded-2xl transition-colors duration-200 shadow-editorial overflow-hidden ${
                    isOpen
                      ? 'bg-gradient-to-br from-[#236A9B] to-[#102D4C] text-white'
                      : 'bg-[#102D4C] hover:bg-[#236A9B] text-white'
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleSpecialty(spec.name)}
                    className="w-full px-5 py-5 sm:px-6 sm:py-6 text-left flex items-center justify-between gap-4 min-h-[76px] sm:min-h-[88px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#78A9C9]"
                  >
                    <div>
                      <span
                        className={`font-mono text-[11px] tracking-[0.1em] tabular-nums block ${
                          isOpen ? 'text-white/80' : 'text-[#78A9C9]'
                        }`}
                      >
                        {spec.index}
                      </span>
                      <h3 className="mt-1 font-display font-bold text-[19px] sm:text-[21px] leading-[1.2] tracking-[-0.015em] text-white">
                        {spec.name}
                      </h3>
                    </div>

                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.22, ease: EASE_CAMPAIGN }}
                      className="w-9 h-9 rounded-full bg-white/10 inline-flex items-center justify-center shrink-0"
                      aria-hidden="true"
                    >
                      <Plus className="w-4 h-4 text-white" />
                    </motion.span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="content"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: EASE_CAMPAIGN }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-1 border-t border-white/15">
                          <p className="mt-3 text-[14px] lg:text-[15px] leading-[1.62] tracking-[0.005em] text-white/90">
                            {spec.focus}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
