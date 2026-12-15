import { FormEvent, useState } from 'react';
import {
  ChevronDown,
  Clock,
  ExternalLink,
  Eye,
  EyeOff,
  FileCheck2,
  MapPin,
} from 'lucide-react';
import { CONTACT_INFO, RESULTS_PORTAL } from '../data/clinicData';
import { Reveal } from './Reveal';

export function ExamResultsSection() {
  const [codigo, setCodigo] = useState('');
  const [senha, setSenha] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const isFormFilled = codigo.trim().length > 0 && senha.trim().length > 0;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    if (!codigo.trim() || !senha.trim()) {
      event.preventDefault();
      if (!codigo.trim() && !senha.trim()) {
        setErrorMessage('Informe a chave e a senha do seu protocolo.');
      } else if (!codigo.trim()) {
        setErrorMessage('Informe a chave do seu protocolo.');
      } else {
        setErrorMessage('Informe a senha do seu protocolo.');
      }
      return;
    }
    setErrorMessage(null);
  };

  return (
    <section
      id="resultados"
      className="bg-white py-16 sm:py-24 lg:py-32 border-b border-[#102D4C]/10"
      aria-labelledby="exam-results-heading"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10">
        {/* Scene Header */}
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-12 items-end pb-10 sm:pb-14">
            <div className="lg:col-span-7">
              <p className="font-mono text-[12px] font-medium tracking-[0.14em] uppercase text-[#236A9B]">
                03 — Resultados de Exames
              </p>
              <h2
                id="exam-results-heading"
                className="mt-3 sm:mt-4 font-display font-bold text-[#102D4C] text-[clamp(1.85rem,4.5vw,3.5rem)] leading-[1.06] tracking-[-0.03em]"
              >
                Retire seus resultados com praticidade.
              </h2>
            </div>

            <div className="lg:col-span-5 lg:flex lg:justify-end">
              <p className="text-[15px] sm:text-[16px] lg:text-[17px] leading-[1.6] text-[#102D4C]/78 max-w-[40ch] lg:text-right">
                Acesse seus exames laboratoriais online a qualquer hora ou retire presencialmente na
                clínica.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
          {/* Left Column (7 cols): Native Styled Worklab Results Form */}
          <Reveal className="lg:col-span-7 flex">
            <div className="w-full rounded-[24px] overflow-hidden border border-[#102D4C]/12 bg-white shadow-editorial flex flex-col justify-between">
              <div className="bg-itamed-grain bg-gradient-to-r from-[#102D4C] to-[#1D517E] text-white px-5 sm:px-7 py-4 flex flex-wrap items-center justify-between gap-3">
                <div className="relative z-10 flex items-center gap-2.5">
                  <FileCheck2 className="w-4 h-4 text-[#78A9C9] shrink-0" aria-hidden="true" />
                  <span className="font-mono text-[11px] sm:text-[12px] tracking-[0.1em] uppercase text-white">
                    Sistema de Resultados Online
                  </span>
                </div>
                <a
                  href={RESULTS_PORTAL.directUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative z-10 inline-flex items-center gap-1.5 font-mono text-[11px] sm:text-[12px] text-[#78A9C9] hover:text-white transition-colors"
                >
                  <span>Abrir portal</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </a>
              </div>

              <form
                method="post"
                target="_blank"
                action={RESULTS_PORTAL.formActionUrl}
                onSubmit={handleSubmit}
                noValidate
                className="p-5 sm:p-8 flex-1 flex flex-col justify-between gap-6"
              >
                <div className="space-y-4 sm:space-y-5">
                  <p className="text-[14px] leading-[1.55] text-[#102D4C]/75">
                    Digite a chave e a senha informadas no comprovante entregue no dia da coleta.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="worklab-codigo"
                        className="block text-[13px] font-semibold text-[#102D4C] mb-1.5"
                      >
                        Chave
                      </label>
                      <input
                        id="worklab-codigo"
                        name="tbCodigo"
                        type="text"
                        maxLength={16}
                        autoComplete="username"
                        value={codigo}
                        onChange={(e) => {
                          setCodigo(e.target.value.toUpperCase());
                          if (errorMessage) setErrorMessage(null);
                        }}
                        placeholder="Digite a chave"
                        className="w-full px-4 py-3 min-h-[48px] bg-[#E9EEF2]/50 border border-[#102D4C]/16 rounded-xl text-[16px] sm:text-[15px] uppercase text-[#102D4C] placeholder:normal-case placeholder:text-[#102D4C]/40 focus:bg-white focus:outline-none focus:border-[#236A9B] transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="worklab-senha"
                        className="block text-[13px] font-semibold text-[#102D4C] mb-1.5"
                      >
                        Senha
                      </label>
                      <div className="relative">
                        <input
                          id="worklab-senha"
                          name="tbSenha"
                          type={showPassword ? 'text' : 'password'}
                          maxLength={16}
                          autoComplete="current-password"
                          value={senha}
                          onChange={(e) => {
                            setSenha(e.target.value);
                            if (errorMessage) setErrorMessage(null);
                          }}
                          placeholder="Digite a senha"
                          className="w-full px-4 py-3 pr-11 min-h-[48px] bg-[#E9EEF2]/50 border border-[#102D4C]/16 rounded-xl text-[16px] sm:text-[15px] text-[#102D4C] placeholder:text-[#102D4C]/40 focus:bg-white focus:outline-none focus:border-[#236A9B] transition-colors"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword((prev) => !prev)}
                          aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'}
                          className="absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 inline-flex items-center justify-center rounded-lg text-[#102D4C]/55 hover:text-[#102D4C] cursor-pointer"
                        >
                          {showPassword ? (
                            <EyeOff className="w-4 h-4" aria-hidden="true" />
                          ) : (
                            <Eye className="w-4 h-4" aria-hidden="true" />
                          )}
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end">
                    <div>
                      <label
                        htmlFor="worklab-perfil"
                        className="block text-[13px] font-semibold text-[#102D4C] mb-1.5"
                      >
                        Tipo de acesso
                      </label>
                      <div className="relative">
                        <select
                          id="worklab-perfil"
                          name="rdbOpcao"
                          defaultValue="paciente"
                          className="w-full appearance-none px-4 py-3 pr-10 min-h-[48px] bg-[#E9EEF2]/50 border border-[#102D4C]/16 rounded-xl text-[16px] sm:text-[15px] font-semibold text-[#102D4C] focus:bg-white focus:outline-none focus:border-[#236A9B] transition-colors cursor-pointer"
                        >
                          <option value="paciente">Paciente</option>
                        </select>
                        <ChevronDown
                          className="w-4 h-4 text-[#102D4C]/60 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                          aria-hidden="true"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      className={`w-full inline-flex items-center justify-center gap-2 text-[14px] font-bold uppercase tracking-[0.06em] px-6 py-3 min-h-[48px] rounded-xl transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#236A9B] ${
                        isFormFilled
                          ? 'btn-sheen bg-[#236A9B] hover:bg-[#102D4C] text-white shadow-editorial'
                          : 'bg-[#B8C2CC] text-white'
                      }`}
                    >
                      <span>Enviar</span>
                    </button>
                  </div>

                  {errorMessage && (
                    <p role="alert" className="text-[13px] font-semibold text-[#B91C1C]">
                      {errorMessage}
                    </p>
                  )}
                </div>
              </form>
            </div>
          </Reveal>

          {/* Right Column (5 cols): Clear How-To & In-Person Pickup Info */}
          <Reveal delay={0.08} className="lg:col-span-5 flex">
            <div className="w-full rounded-[24px] border border-[#102D4C]/12 bg-white p-6 sm:p-8 shadow-editorial flex flex-col justify-between gap-6">
              <div className="space-y-6">
                <div>
                  <p className="font-mono text-[11px] tracking-[0.12em] uppercase text-[#236A9B]">
                    Como retirar seus exames
                  </p>
                  <h3 className="mt-2 font-display font-bold text-[20px] sm:text-[22px] leading-snug text-[#102D4C]">
                    Online ou na recepção
                  </h3>
                </div>

                <div className="space-y-4">
                  <div className="flex items-start gap-3.5 pb-4 border-b border-[#102D4C]/10">
                    <div className="w-9 h-9 rounded-xl bg-[#E9EEF2] text-[#236A9B] inline-flex items-center justify-center shrink-0 mt-0.5">
                      <Clock className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-display font-bold text-[15px] text-[#102D4C]">
                        Resultados Online 24h
                      </p>
                      <p className="mt-1 text-[14px] leading-[1.55] text-[#102D4C]/75">
                        Acesse pelo formulário ao lado com rapidez e segurança, de celular ou
                        computador.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="w-9 h-9 rounded-xl bg-[#E9EEF2] text-[#236A9B] inline-flex items-center justify-center shrink-0 mt-0.5">
                      <MapPin className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-display font-bold text-[15px] text-[#102D4C]">
                        Retirada Presencial
                      </p>
                      <p className="mt-1 text-[14px] leading-[1.55] text-[#102D4C]/75">
                        {CONTACT_INFO.street} — {CONTACT_INFO.neighborhoodCity}. Atendimento de{' '}
                        {CONTACT_INFO.hoursPrimary.toLowerCase()}.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl bg-[#E9EEF2]/70 border border-[#102D4C]/10 px-4 py-3.5">
                <p className="text-[13px] leading-[1.55] text-[#102D4C]/85">
                  <strong className="font-semibold text-[#102D4C]">Importante:</strong>{' '}
                  {RESULTS_PORTAL.note}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
