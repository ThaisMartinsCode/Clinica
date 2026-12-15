import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, ServiceCategory } from '../data/clinicData';
import { ItamedLogo } from './ItamedLogo';

interface HeaderProps {
  onOpenBooking: (category?: ServiceCategory) => void;
}

export function Header({ onOpenBooking }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((item) => item.href.replace('#', ''));

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 160;
      let current = '';
      for (const id of sectionIds) {
        const element = document.getElementById(id);
        if (element && element.offsetTop <= scrollPosition) {
          current = `#${id}`;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header className="fixed top-0 inset-x-0 z-40 bg-white/90 backdrop-blur-md border-b border-[#102D4C]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-[68px] sm:h-[72px] flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Official Itamed Logo */}
        <a
          href="#inicio"
          aria-label="Clínica Itamed — Ir para o início"
          className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#236A9B] whitespace-nowrap shrink-0"
        >
          <ItamedLogo variant="dark" className="[&_img]:h-9 sm:[&_img]:h-11" />
        </a>

        {/* Zone 2: Concise Single-Line Navigation Links */}
        <nav
          aria-label="Navegação principal"
          className="hidden lg:flex items-center gap-7 text-[14px] font-semibold text-[#102D4C]/80"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#236A9B] ${
                  isActive ? 'text-[#102D4C]' : 'hover:text-[#236A9B]'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 bottom-0 h-[2px] bg-[#236A9B] transition-transform duration-150 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Primary CTA + Mobile Trigger */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onOpenBooking('Consulta Médica')}
            className="btn-sheen sm:hidden inline-flex items-center justify-center bg-[#102D4C] hover:bg-[#236A9B] text-white text-[13px] font-semibold px-3.5 py-2 min-h-[40px] rounded-xl whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#236A9B]"
          >
            Agendar
          </button>

          <button
            type="button"
            onClick={() => onOpenBooking('Consulta Médica')}
            className="btn-sheen hidden sm:inline-flex items-center justify-center bg-[#102D4C] hover:bg-[#236A9B] text-white text-[14px] font-semibold px-5 lg:px-6 py-2.5 min-h-[42px] rounded-xl whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#236A9B]"
          >
            Agendar consulta
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-panel"
            aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border border-[#102D4C]/18 text-[#102D4C] hover:bg-[#E9EEF2] transition-colors duration-150 cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-panel"
          className="lg:hidden bg-white/98 backdrop-blur-md border-t border-[#102D4C]/12 px-5 sm:px-6 py-5 max-h-[calc(100dvh-68px)] overflow-y-auto shadow-editorial"
        >
          <nav aria-label="Navegação mobile" className="flex flex-col">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-3.5 border-b border-[#102D4C]/10 text-[16px] font-semibold text-[#102D4C] hover:text-[#236A9B]"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenBooking('Consulta Médica');
              }}
              className="btn-sheen mt-5 w-full bg-[#102D4C] hover:bg-[#236A9B] text-white text-[15px] font-semibold py-3.5 px-6 min-h-[48px] rounded-xl cursor-pointer"
            >
              Agendar consulta
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
