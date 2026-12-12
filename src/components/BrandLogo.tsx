import React from 'react';
import { SITE_CONFIG } from '../data/siteConfig';

export function BrandLogo({ size = 'md' }: { size?: 'sm' | 'md' }) {
  const iconBox = size === 'sm' ? 'w-8 h-8 rounded-lg' : 'w-9 h-9 rounded-xl';
  const textSize = size === 'sm' ? 'text-lg' : 'text-xl';

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none">
      <span
        className={`${iconBox} bg-gradient-to-br from-[#DC2626] to-[#F97316] flex items-center justify-center shadow-xs shrink-0`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 28 28" className="w-5 h-5" fill="none">
          {/* Automotive Toolbox + Speedometer Arc */}
          <rect x="4" y="10" width="20" height="13" rx="3" fill="#FFFFFF" />
          <path
            d="M10 10V8C10 6.89543 10.8954 6 12 6H16C17.1046 6 18 6.89543 18 8V10"
            stroke="#FFFFFF"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M9.5 18.5C9.5 16.0147 11.5147 14 14 14C16.4853 14 18.5 16.0147 18.5 18.5"
            stroke="#DC2626"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M14 18.5L16.8 15.7"
            stroke="#F97316"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="14" cy="18.5" r="1.4" fill="#171717" />
        </svg>
      </span>
      <span className={`${textSize} font-display font-extrabold tracking-tight leading-none`}>
        <span className="text-[#171717] dark:text-white">{SITE_CONFIG.brandPrefix}</span>
        <span className="text-[#DC2626]">{SITE_CONFIG.brandAccent}</span>
      </span>
    </span>
  );
}
