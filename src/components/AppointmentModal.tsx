import { FormEvent, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronDown, MessageCircle, X } from 'lucide-react';
import {
  BOOKING_SPECIALTY_OPTIONS,
  CONTACT_INFO,
  INSURANCE_PLANS,
  ServiceCategory,
} from '../data/clinicData';

interface AppointmentModalProps {
  isOpen: boolean;
  initialCategory: ServiceCategory;
  initialNote?: string;
  onClose: () => void;
}

interface FormErrors {
  name?: string;
  age?: string;
  specialty?: string;
  insurance?: string;
}

const EASE_CAMPAIGN = [0.22, 1, 0.36, 1] as const;

function resolveInitialSpecialty(category: ServiceCategory, note?: string): string {
  if (note) {
    const matched = BOOKING_SPECIALTY_OPTIONS.find((opt) =>
      note.toLowerCase().includes(opt.toLowerCase()) ||
      opt.toLowerCase().includes(note.toLowerCase())
    );
    if (matched) return matched;
  }
  switch (category) {
    case 'Fisioterapia & Reabilitação':
      return 'Fisioterapia Motora (Adultos)';
    case 'Exames e Diagnósticos':
      return 'Ultrassom';
    case 'Planinho Fidelidade Itamed':
      return '';
    case 'Consulta Médica':
      return 'Clínica Geral';
    default:
      return '';
  }
}

export function AppointmentModal({
  isOpen,
  initialCategory,
  initialNote = '',
  onClose,
}: AppointmentModalProps) {
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [specialty, setSpecialty] = useState('');
  const [insurance, setInsurance] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const hiddenLinkRef = useRef<HTMLAnchorElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      setSpecialty(resolveInitialSpecialty(initialCategory, initialNote));
      if (initialCategory === 'Planinho Fidelidade Itamed') {
        setInsurance('Planinho Fidelidade Itamed');
      } else {
        setInsurance('');
      }
      setErrors({});
    }
  }, [isOpen, initialCategory, initialNote]);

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

  const formattedMessage = useMemo(() => {
    return [
      'Olá, Clínica Itamed! Gostaria de solicitar um agendamento:',
      '',
      `• Paciente: ${name.trim()}`,
      `• Idade: ${age.trim()} anos`,
      `• Especialidade: ${specialty}`,
      `• Convênio: ${insurance}`,
    ].join('\n');
  }, [name, age, specialty, insurance]);

  const whatsappHref = useMemo(() => {
    return `https://wa.me/${CONTACT_INFO.whatsappDigits}?text=${encodeURIComponent(formattedMessage)}`;
  }, [formattedMessage]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (name.trim().length < 2) {
      nextErrors.name = 'Informe o nome do paciente.';
    }
    const numericAge = Number(age);
    if (!age.trim() || Number.isNaN(numericAge) || numericAge < 0 || numericAge > 120) {
      nextErrors.age = 'Informe uma idade válida.';
    }
    if (!specialty) {
      nextErrors.specialty = 'Selecione a especialidade ou atendimento.';
    }
    if (!insurance) {
      nextErrors.insurance = 'Selecione o convênio.';
    }
    return nextErrors;
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length === 0) {
      hiddenLinkRef.current?.click();
      onClose();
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
          aria-labelledby="booking-modal-title"
          onClick={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.99 }}
            transition={{ duration: 0.28, ease: EASE_CAMPAIGN }}
            className="relative w-full max-w-lg max-h-[92dvh] flex flex-col bg-white rounded-t-3xl sm:rounded-3xl overflow-hidden shadow-editorial-dark border border-[#102D4C]/12"
          >
            {/* Native anchor for direct WhatsApp launch */}
            <a
              ref={hiddenLinkRef}
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="sr-only"
              tabIndex={-1}
              aria-hidden="true"
            >
              Abrir WhatsApp
            </a>

            {/* Deep Blue Header */}
            <div className="bg-itamed-grain bg-gradient-to-br from-[#102D4C] to-[#1D517E] text-white px-5 sm:px-8 py-5 sm:py-6 flex items-start justify-between gap-4 shrink-0">
              <div className="relative z-10">
                <p className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#78A9C9]">
                  Agendamento rápido · WhatsApp
                </p>
                <h2
                  id="booking-modal-title"
                  className="mt-1.5 font-display font-bold text-[21px] sm:text-[24px] leading-tight tracking-[-0.02em] text-white"
                >
                  Enviar dados para a recepção
                </h2>
                <p className="mt-1 text-[13px] text-white/80">
                  Preencha e a mensagem já abre escrita no WhatsApp da clínica.
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Fechar janela de agendamento"
                className="relative z-10 w-10 h-10 inline-flex items-center justify-center rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors shrink-0 cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {/* Form Body */}
            <form
              onSubmit={handleSubmit}
              noValidate
              className="px-5 sm:px-8 py-5 sm:py-7 space-y-4 sm:space-y-5 overflow-y-auto overscroll-contain"
            >
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
                <div className="sm:col-span-8">
                  <label
                    htmlFor="booking-name"
                    className="block text-[13px] font-semibold text-[#102D4C] mb-1.5"
                  >
                    Nome do paciente
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    placeholder="Nome completo"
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

                <div className="sm:col-span-4">
                  <label
                    htmlFor="booking-age"
                    className="block text-[13px] font-semibold text-[#102D4C] mb-1.5"
                  >
                    Idade
                  </label>
                  <input
                    id="booking-age"
                    type="number"
                    min={0}
                    max={120}
                    inputMode="numeric"
                    required
                    value={age}
                    onChange={(e) => {
                      setAge(e.target.value);
                      if (errors.age) setErrors((prev) => ({ ...prev, age: undefined }));
                    }}
                    placeholder="Ex.: 35"
                    className={`w-full px-4 py-3 min-h-[48px] sm:min-h-[46px] bg-[#E9EEF2]/45 border rounded-xl text-[16px] sm:text-[15px] tabular-nums text-[#102D4C] placeholder:text-[#102D4C]/40 focus:bg-white focus:outline-none focus:border-[#236A9B] transition-colors ${
                      errors.age ? 'border-[#B91C1C]' : 'border-[#102D4C]/16'
                    }`}
                  />
                  {errors.age && (
                    <p role="alert" className="mt-1 text-[12px] font-semibold text-[#B91C1C]">
                      {errors.age}
                    </p>
                  )}
                </div>
              </div>

              {/* Especialidade */}
              <div>
                <label
                  htmlFor="booking-specialty"
                  className="block text-[13px] font-semibold text-[#102D4C] mb-1.5"
                >
                  Especialidade
                </label>
                <div className="relative">
                  <select
                    id="booking-specialty"
                    required
                    value={specialty}
                    onChange={(e) => {
                      setSpecialty(e.target.value);
                      if (errors.specialty) {
                        setErrors((prev) => ({ ...prev, specialty: undefined }));
                      }
                    }}
                    className={`w-full appearance-none px-4 py-3 pr-10 min-h-[48px] sm:min-h-[46px] bg-[#E9EEF2]/45 border rounded-xl text-[16px] sm:text-[15px] text-[#102D4C] focus:bg-white focus:outline-none focus:border-[#236A9B] transition-colors cursor-pointer ${
                      errors.specialty ? 'border-[#B91C1C]' : 'border-[#102D4C]/16'
                    }`}
                  >
                    <option value="">Selecione a especialidade ou atendimento</option>
                    {BOOKING_SPECIALTY_OPTIONS.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    className="w-4 h-4 text-[#102D4C]/60 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                </div>
                {errors.specialty && (
                  <p role="alert" className="mt-1 text-[12px] font-semibold text-[#B91C1C]">
                    {errors.specialty}
                  </p>
                )}
              </div>

              {/* Convênio (ordem alfabética) */}
              <div>
                <label
                  htmlFor="booking-insurance"
                  className="block text-[13px] font-semibold text-[#102D4C] mb-1.5"
                >
                  Convênio
                </label>
                <div className="relative">
                  <select
                    id="booking-insurance"
                    required
                    value={insurance}
                    onChange={(e) => {
                      setInsurance(e.target.value);
                      if (errors.insurance) {
                        setErrors((prev) => ({ ...prev, insurance: undefined }));
                      }
                    }}
                    className={`w-full appearance-none px-4 py-3 pr-10 min-h-[48px] sm:min-h-[46px] bg-[#E9EEF2]/45 border rounded-xl text-[16px] sm:text-[15px] text-[#102D4C] focus:bg-white focus:outline-none focus:border-[#236A9B] transition-colors cursor-pointer ${
                      errors.insurance ? 'border-[#B91C1C]' : 'border-[#102D4C]/16'
                    }`}
                  >
                    <option value="">Selecione o convênio</option>
                    <optgroup label="Convênios aceitos">
                      {INSURANCE_PLANS.map((plan) => (
                        <option key={plan} value={plan}>
                          {plan}
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label="Outras modalidades">
                      <option value="Planinho Fidelidade Itamed">
                        Planinho Fidelidade Itamed
                      </option>
                      <option value="Particular">Particular</option>
                    </optgroup>
                  </select>
                  <ChevronDown
                    className="w-4 h-4 text-[#102D4C]/60 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                </div>
                {errors.insurance && (
                  <p role="alert" className="mt-1 text-[12px] font-semibold text-[#B91C1C]">
                    {errors.insurance}
                  </p>
                )}
              </div>

              <div className="pt-1 pb-[max(0.25rem,env(safe-area-inset-bottom))]">
                <button
                  type="submit"
                  className="btn-sheen w-full inline-flex items-center justify-center gap-3 bg-[#102D4C] hover:bg-[#236A9B] text-white text-[15px] font-semibold px-6 sm:px-7 py-4 min-h-[52px] rounded-xl cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#236A9B]"
                >
                  <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>Enviar agendamento pelo WhatsApp</span>
                </button>
                <p className="mt-2.5 text-center font-mono text-[11px] text-[#102D4C]/60 tabular-nums">
                  WhatsApp ({CONTACT_INFO.whatsappNote}): {CONTACT_INFO.whatsapp}
                </p>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
