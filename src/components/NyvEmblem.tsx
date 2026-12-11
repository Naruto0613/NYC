import React from 'react';

export const CUSTOM_LOGO_LIGHT: string | null = null;
export const CUSTOM_LOGO_DARK: string | null = null;

interface NyvEmblemProps {
  variant?: 'light' | 'dark';
  className?: string;
}

export const NyvEmblem: React.FC<NyvEmblemProps> = ({
  variant = 'light',
  className = 'w-10 h-10',
}) => {
  const customSrc = variant === 'dark' ? CUSTOM_LOGO_DARK : CUSTOM_LOGO_LIGHT;

  if (customSrc) {
    return (
      <img
        src={customSrc}
        alt="NYV National Youth Voice Logo"
        className={`${className} object-contain`}
      />
    );
  }

  return (
    <span
      aria-hidden="true"
      title="NYV Emblem (src/components/NyvEmblem.tsx)"
      className={`${className} inline-flex items-center justify-center rounded-lg border text-[10px] font-serif font-bold tracking-tight select-none ${
        variant === 'dark'
          ? 'border-white/25 bg-white/10 text-white'
          : 'border-[#0B132B]/20 bg-[#0B132B] text-white'
      }`}
    >
      NYV
    </span>
  );
};
