import React, {useState} from 'react';
import {SALON_INFO} from '../data/salonData';

interface SalonLogoProps {
  variant?: 'header' | 'footer' | 'inline';
  className?: string;
}

/**
 * Displays the original uploaded Hair & Glow logo at its exact natural aspect ratio
 * and original colours without distortion or recolouring. The container cleanly frames
 * the upper 82% (the HG circular monogram and "Hair & Glow" wordmark) so the brand
 * presentation stays focused exclusively on Hair & Glow Salon & Spa.
 */
export const SalonLogo: React.FC<SalonLogoProps> = ({variant = 'header', className = ''}) => {
  if (variant === 'header') {
    return (
      <span
        className={`inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-[#4B5137] border border-[#3D422C]/40 shadow-xs transition-transform duration-200 hover:scale-[1.01] ${className}`}
      >
        <span className="block relative w-[62px] h-[28px] overflow-hidden shrink-0">
          <img
            src={SALON_INFO.logoSrc}
            alt="Hair & Glow Salon & Spa"
            className="w-[62px] h-auto max-w-none block select-none pointer-events-none"
            style={{transform: 'translateY(-1px)'}}
            referrerPolicy="no-referrer"
          />
        </span>
        <span className="hidden sm:inline-block h-4 w-px bg-[#F3EBDB]/25" aria-hidden="true" />
        <span className="hidden sm:inline-block font-serif text-[15px] tracking-[0.04em] text-[#F7F2E7] whitespace-nowrap">
          Salon &amp; Spa
        </span>
      </span>
    );
  }

  if (variant === 'footer') {
    return (
      <div className={`inline-flex flex-col items-start ${className}`}>
        <div className="relative w-[132px] h-[60px] overflow-hidden">
          <img
            src={SALON_INFO.logoSrc}
            alt="Hair & Glow Salon & Spa"
            className="w-[132px] h-auto max-w-none block select-none"
            referrerPolicy="no-referrer"
          />
        </div>
        <span className="mt-1 font-sans text-[11px] tracking-[0.26em] text-[#F7F2E7]/90 uppercase pl-1">
          Salon &amp; Spa · Belagavi
        </span>
      </div>
    );
  }

  return (
    <div
      className={`inline-flex items-center gap-3 px-4 py-2 rounded-full bg-[#4B5137] border border-[#3D422C]/30 ${className}`}
    >
      <div className="relative w-[78px] h-[35px] overflow-hidden shrink-0">
        <img
          src={SALON_INFO.logoSrc}
          alt="Hair & Glow Salon & Spa"
          className="w-[78px] h-auto max-w-none block select-none"
          referrerPolicy="no-referrer"
        />
      </div>
      <span className="h-5 w-px bg-[#F3EBDB]/30" aria-hidden="true" />
      <span className="font-serif text-base tracking-[0.05em] text-[#F7F2E7] whitespace-nowrap">
        Salon &amp; Spa
      </span>
    </div>
  );
};

/** Small botanical leaf sprig matching the Pinterest Verdeo Atelier kicker & button accents */
export const BotanicalSprig: React.FC<{className?: string}> = ({className = 'w-4 h-4'}) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.25"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M5 19C8 14 13 9 19 5" />
    <path d="M12 12C11.5 8.5 13.5 6 17 5.5" />
    <path d="M12 12C15.5 12.5 18 10.5 18.5 7" />
    <path d="M8.5 15.5C7 13 7.5 10.5 10 9.5" />
    <path d="M9.5 14.5C12.5 15.5 14.5 14.5 15.5 12.5" />
  </svg>
);

/** Large delicate line-art botanical branch illustration for editorial margins */
export const BotanicalBranchArt: React.FC<{className?: string; flip?: boolean}> = ({
  className = 'w-48 h-64',
  flip = false,
}) => (
  <svg
    viewBox="0 0 220 280"
    fill="none"
    stroke="currentColor"
    strokeWidth="0.9"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={`${className} ${flip ? '-scale-x-100' : ''}`}
    aria-hidden="true"
  >
    <path d="M30 270C60 215 95 160 145 95C165 68 184 44 202 22" />
    <path d="M84 185C52 178 32 152 24 125C48 130 72 150 84 185Z" />
    <path d="M110 146C144 148 175 132 194 108C165 104 132 118 110 146Z" />
    <path d="M132 112C114 82 118 52 134 28C148 54 148 84 132 112Z" />
    <path d="M156 80C182 78 202 64 212 44C190 44 170 58 156 80Z" />
    <path d="M62 222C94 226 124 214 144 192C116 188 84 198 62 222Z" />
    <path d="M170 58C164 38 172 18 186 8C192 26 186 44 170 58Z" />
  </svg>
);

interface WaveDividerProps {
  fill: string;
  bg?: string;
  variant?: 'top-gentle' | 'bottom-gentle' | 'top-rolling' | 'bottom-rolling';
  className?: string;
}

/** Organic rolling wave dividers directly inspired by the Pinterest template's section bands */
export const WaveDivider: React.FC<WaveDividerProps> = ({
  fill,
  bg = 'transparent',
  variant = 'top-gentle',
  className = '',
}) => {
  const paths: Record<NonNullable<WaveDividerProps['variant']>, string> = {
    'top-gentle':
      'M0,48 C220,8 460,82 720,42 C980,2 1220,66 1440,34 L1440,90 L0,90 Z',
    'bottom-gentle':
      'M0,0 L1440,0 L1440,38 C1220,76 960,8 700,46 C440,84 200,18 0,56 Z',
    'top-rolling':
      'M0,36 C260,84 520,6 820,46 C1080,80 1280,18 1440,42 L1440,90 L0,90 Z',
    'bottom-rolling':
      'M0,0 L1440,0 L1440,48 C1200,10 920,82 640,44 C380,10 180,72 0,34 Z',
  };

  return (
    <div
      className={`w-full overflow-hidden leading-none pointer-events-none select-none ${className}`}
      style={{backgroundColor: bg}}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 90"
        preserveAspectRatio="none"
        className="w-full h-10 sm:h-14 md:h-16 block"
      >
        <path d={paths[variant]} fill={fill} />
      </svg>
    </div>
  );
};

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'lazy' | 'eager';
  fallbackTitle?: string;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = '',
  loading = 'lazy',
  fallbackTitle,
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#E3D8BE] text-[#3D3B2F] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <BotanicalSprig className="w-8 h-8 text-[#646A4A] mb-2" />
        <span className="font-serif text-lg">{fallbackTitle || SALON_INFO.name}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};
