import React from 'react';

export const CornerFloral: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    aria-hidden="true"
    className={`pointer-events-none select-none ${className}`}
  >
    <g opacity="0.62" fill="#A65B68">
      <path d="M32 10c4.2 0 7.2 5.4 5.5 11.4-.9 3.1-3.2 5.6-5.5 6.8-2.3-1.2-4.6-3.7-5.5-6.8C24.8 15.4 27.8 10 32 10Z" />
      <path d="M52.9 25.2c1.3 4-2.9 8.5-9.1 8.8-3.2.2-6.3-1.2-8.1-3 .5-2.6 2-5.4 4.7-7.2 5.3-3.5 11.2-2.6 12.5 1.4Z" />
      <path d="M44.9 49.8c-3.4 2.5-9-.1-11.2-5.9-1.2-3-.8-6.4.4-8.6 2.6-.3 5.7.3 8.2 2.3 5 3.9 6 9.7 2.6 12.2Z" />
      <path d="M19.1 49.8c-3.4-2.5-2.4-8.3 2.6-12.2 2.5-2 5.6-2.6 8.2-2.3 1.2 2.2 1.6 5.6.4 8.6-2.2 5.8-7.8 8.4-11.2 5.9Z" />
      <path d="M11.1 25.2c1.3-4 7.2-4.9 12.5-1.4 2.7 1.8 4.2 4.6 4.7 7.2-1.8 1.8-4.9 3.2-8.1 3-6.2-.3-10.4-4.8-9.1-8.8Z" />
    </g>
    <circle cx="32" cy="32" r="4.5" fill="#FFFAF4" stroke="#B89A61" strokeWidth="1.2" />
    <circle cx="32" cy="32" r="1.8" fill="#B89A61" />
  </svg>
);

export const BackdropWatermark: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 200 200"
    fill="none"
    aria-hidden="true"
    className={`pointer-events-none select-none ${className}`}
  >
    <g stroke="#B77B83" strokeWidth="4" opacity="0.16">
      <path d="M100 26c16 0 26 22 18 44-4 11-11 19-18 22-7-3-14-11-18-22-8-22 2-44 18-44Z" />
      <path d="M170.4 77.1c4.9 15.2-12.6 31.6-35.8 30.8-11.6-.4-21.5-5-26.4-10.7 1.1-7.4 5.5-16.2 14.3-22.2 18.4-12.6 43-13.1 47.9 2.1Z" />
      <path d="M143.5 160c-12.9 9.4-33.9-2.2-40.3-24.4-3.3-11.2-2.2-22.1 1.6-28.6 7.4-.9 17 1 25.3 7.6 17.5 13.9 26.3 36 13.4 45.4Z" />
      <path d="M56.5 160c-12.9-9.4-4.1-31.5 13.4-45.4 8.3-6.6 17.9-8.5 25.3-7.6 3.8 6.5 4.9 17.4 1.6 28.6-6.4 22.2-27.4 33.8-40.3 24.4Z" />
      <path d="M29.6 77.1c4.9-15.2 29.5-14.7 47.9-2.1 8.8 6 13.2 14.8 14.3 22.2-4.9 5.7-14.8 10.3-26.4 10.7-23.2.8-40.7-15.6-35.8-30.8Z" />
    </g>
    <circle cx="100" cy="100" r="11" stroke="#B77B83" strokeWidth="3.5" opacity="0.18" />
  </svg>
);

export const OrnamentDivider: React.FC<{ variant?: 'gold' | 'floral'; className?: string }> = ({
  variant = 'gold',
  className = '',
}) => {
  const strokeColor = variant === 'gold' ? '#B89A61' : '#A65B68';
  return (
    <div className={`flex items-center justify-center gap-3 my-2.5 ${className}`} aria-hidden="true">
      <span
        className="h-px w-10 sm:w-12"
        style={{
          background: `linear-gradient(90deg, transparent, ${strokeColor})`,
          opacity: 0.75,
        }}
      />
      <svg width="26" height="16" viewBox="0 0 26 16" fill="none">
        <path
          d="M13 2.2c1.6 0 2.6 2.2 1.8 4.2-.4 1-1.1 1.7-1.8 2-.7-.3-1.4-1-1.8-2-.8-2 .2-4.2 1.8-4.2Z"
          stroke={strokeColor}
          strokeWidth="1"
        />
        <path
          d="M21.2 8.2c0 1.5-2.2 2.4-4.2 1.7-1-.4-1.7-1-2-1.7.3-.7 1-1.3 2-1.7 2-.7 4.2.2 4.2 1.7Z"
          stroke={strokeColor}
          strokeWidth="1"
        />
        <path
          d="M4.8 8.2c0 1.5 2.2 2.4 4.2 1.7 1-.4 1.7-1 2-1.7-.3-.7-1-1.3-2-1.7-2-.7-4.2.2-4.2 1.7Z"
          stroke={strokeColor}
          strokeWidth="1"
        />
        <path
          d="M13 13.8c1.6 0 2.6-2.2 1.8-4.2-.4-1-1.1-1.7-1.8-2-.7.3-1.4 1-1.8 2-.8 2 .2 4.2 1.8 4.2Z"
          stroke={strokeColor}
          strokeWidth="1"
        />
        <circle cx="13" cy="8" r="1.4" fill={strokeColor} />
      </svg>
      <span
        className="h-px w-10 sm:w-12"
        style={{
          background: `linear-gradient(90deg, ${strokeColor}, transparent)`,
          opacity: 0.75,
        }}
      />
    </div>
  );
};

export const GoldRule: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div
    aria-hidden="true"
    className={`mx-auto my-2.5 h-px w-24 ${className}`}
    style={{
      background:
        'linear-gradient(90deg, transparent 0%, rgba(184,154,97,0.85) 50%, transparent 100%)',
    }}
  />
);
