import React from 'react';

interface LogoProps {
  variant?: 'light' | 'dark';
  showTagline?: boolean;
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({
  variant = 'dark',
  showTagline = false,
  className = '',
}) => {
  const textColor = variant === 'light' ? 'text-white' : 'text-[#173D2B]';
  const subColor = variant === 'light' ? 'text-[#8ED6A9]' : 'text-[#737D73]';

  return (
    <div className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg
        width="34"
        height="34"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect width="36" height="36" rx="10" fill={variant === 'light' ? '#2F7650' : '#173D2B'} />
        <path
          d="M18 8C12.5 8 9 12.2 9 17.5C9 22.8 13 27 18 27C23 27 27 22.8 27 17.5C27 14.5 25.5 11.8 23.2 10.2C22.4 13.8 19.6 16.5 16 17.2C18.5 14.8 19.5 11.5 18 8Z"
          fill="#78A96B"
        />
        <path
          d="M18 27V15.5"
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="24" cy="12" r="2.2" fill="#D6AE62" />
      </svg>
      <div className="flex flex-col leading-none">
        <span className={`font-display text-lg font-bold tracking-tight ${textColor}`}>
          NAYORA
        </span>
        {showTagline && (
          <span className={`text-[10px] font-medium tracking-wide ${subColor}`}>
            Smart Farming. Equal Opportunities.
          </span>
        )}
      </div>
    </div>
  );
};
