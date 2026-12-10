import React from 'react';

/**
 * TODO: Өөрийн логог оруулахдаа доорх 2 аргын аль нэгийг ашиглана уу:
 *
 * Арга 1 (Зураг файлаар — PNG, SVG, WebP):
 *   1. Лого файлаа `public/logo.png` (эсвэл `public/logo.svg`) хавтсанд хуулна.
 *   2. Доорх `CUSTOM_LOGO_LIGHT` (цагаан дэвсгэртэй Header) болон
 *      `CUSTOM_LOGO_DARK` (хар дэвсгэртэй Footer) утгыг `'/logo.png'` болгож солино.
 *
 * Арга 2 (Шууд `<img>` эсвэл `<svg>` кодоор):
 *   Доорх return хэсэгт `<img src={...} />` эсвэл өөрийн `<svg>...</svg>` кодыг шууд бичнэ.
 */
export const CUSTOM_LOGO_LIGHT: string | null = "/logo.png"; // Жишээ: '/logo.png'
export const CUSTOM_LOGO_DARK: string | null = "/logo.png";  // Жишээ: '/logo-white.png'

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
        alt="National Youth Voice Logo"
        className={`${className} object-contain`}
      />
    );
  }

  // Түр логоны байрлал (Өөрийн логог оруулсны дараа автоматаар солигдоно)
  return (
    <span
      aria-hidden="true"
      title="Logo slot (src/components/NyvEmblem.tsx)"
      className={`${className} inline-flex items-center justify-center rounded-xl border border-dashed text-[8px] font-bold tracking-wider uppercase select-none ${
        variant === 'dark'
          ? 'border-white/35 bg-white/5 text-white/60'
          : 'border-[#B72429]/45 bg-[#F6EDDC]/45 text-[#B72429]'
      }`}
    >
      LOGO
    </span>
  );
};

