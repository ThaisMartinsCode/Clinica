interface ItamedLogoProps {
  variant?: 'dark' | 'light';
  className?: string;
}

export function ItamedLogo({ variant = 'dark', className = '' }: ItamedLogoProps) {
  return (
    <span
      className={`inline-flex items-center whitespace-nowrap shrink-0 select-none ${className}`}
    >
      <img
        src="/assets/aistudio/logo_7a9ef844.png"
        alt="Clínica Itamed"
        className={`w-auto object-contain block ${
          variant === 'light'
            ? 'h-12 sm:h-14 brightness-125 drop-shadow-[0_1px_10px_rgba(255,255,255,0.18)]'
            : 'h-10 sm:h-11'
        }`}
      />
    </span>
  );
}
