import React from 'react';

interface BrandMarkProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
  className?: string;
}

export const BrandMark: React.FC<BrandMarkProps> = ({
  variant = 'light',
  compact = false,
  className = '',
}) => {
  const textColor = variant === 'dark' ? 'text-white' : 'text-[#27251F]';

  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}>
      <svg
        width={compact ? '36' : '40'}
        height={compact ? '28' : '32'}
        viewBox="0 0 36 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <path
          d="M25.6 2.5C28.9 2.5 31.6 12.9 31.6 26H35.5C35.5 11.4 31.1 0 25.6 0C22.4 0 19.6 3.5 18 9C16.4 3.5 13.6 0 10.4 0C4.9 0 0.5 11.4 0.5 26H4.4C4.4 12.9 7.1 2.5 10.4 2.5C13.7 2.5 16.4 11.9 16.4 24.1H19.6C19.6 11.9 22.3 2.5 25.6 2.5Z"
          fill="#FFC72C"
        />
      </svg>
      <span className={`font-display text-lg font-extrabold tracking-tight ${textColor}`}>
        McDonald&apos;s UK
      </span>
    </span>
  );
};
