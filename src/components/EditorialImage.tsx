import { useState } from 'react';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  tone?: 'light' | 'dark';
  priority?: boolean;
}

export function EditorialImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'Clínica Itamed',
  tone = 'light',
  priority = false,
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    const bgClass =
      tone === 'dark'
        ? 'bg-[#102D4C] text-white border border-[#78A9C9]/30'
        : 'bg-[#E9EEF2] text-[#102D4C] border border-[#102D4C]/12';

    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-start justify-end p-8 ${bgClass} ${className}`}
      >
        <span className="font-mono text-xs tracking-wider uppercase opacity-75">
          {fallbackTitle}
        </span>
        <span className="mt-1 text-sm opacity-65 max-w-xs">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={priority ? 'eager' : 'lazy'}
      onError={() => setHasError(true)}
      className={`block ${className}`}
    />
  );
}
