import React from 'react';

interface IconProps {
  className?: string;
  filled?: boolean;
}

export const AppLogoIcon: React.FC<{ className?: string }> = ({ className = 'w-10 h-10' }) => (
  <svg className={className} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    {/* Subtle 8-pointed Islamic geometric star frame */}
    <rect x="9" y="9" width="30" height="30" rx="6" transform="rotate(45 24 24)" stroke="currentColor" strokeWidth="2.2" strokeOpacity="0.35" />
    <rect x="9" y="9" width="30" height="30" rx="6" stroke="currentColor" strokeWidth="2.2" />
    {/* Balance scales emblem */}
    <path d="M24 14V34M17 34H31M15 20H33" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M15 20L12.5 26.5C12.5 28 13.7 29 15 29C16.3 29 17.5 28 17.5 26.5L15 20Z" stroke="#C59B27" strokeWidth="1.9" strokeLinejoin="round" />
    <path d="M33 20L30.5 26.5C30.5 28 31.7 29 33 29C34.3 29 35.5 28 35.5 26.5L33 20Z" stroke="#C59B27" strokeWidth="1.9" strokeLinejoin="round" />
  </svg>
);

export const HomeIcon: React.FC<IconProps> = ({ className = 'w-6 h-6', filled = false }) => (
  <svg className={className} viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={filled ? 1.8 : 2} d="M3 10.5L12 3l9 7.5V20a1 1 0 01-1 1h-5.5v-6.5h-5V21H4a1 1 0 01-1-1v-9.5z" />
  </svg>
);

export const CalculatorIcon: React.FC<IconProps> = ({ className = 'w-6 h-6', filled = false }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
    <rect x="4" y="2.5" width="16" height="19" rx="3" strokeWidth={filled ? 2.2 : 1.9} fill={filled ? 'currentColor' : 'none'} fillOpacity={filled ? 0.14 : 0} />
    <rect x="7.5" y="6" width="9" height="3.5" rx="1" strokeWidth={1.8} />
    <circle cx="8.5" cy="13" r="1" fill="currentColor" />
    <circle cx="12" cy="13" r="1" fill="currentColor" />
    <circle cx="15.5" cy="13" r="1" fill="currentColor" />
    <circle cx="8.5" cy="17" r="1" fill="currentColor" />
    <circle cx="12" cy="17" r="1" fill="currentColor" />
    <circle cx="15.5" cy="17" r="1" fill="currentColor" />
  </svg>
);

export const HistoryIcon: React.FC<IconProps> = ({ className = 'w-6 h-6', filled = false }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={filled ? 2.2 : 1.9} d="M3 12a9 9 0 103.3-6.95L3 8" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={filled ? 2.2 : 1.9} d="M3 3.5V8h4.5" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={filled ? 2.2 : 1.9} d="M12 7.5V12l3 1.8" />
  </svg>
);

export const GuideIcon: React.FC<IconProps> = ({ className = 'w-6 h-6', filled = false }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={filled ? 2.1 : 1.9} fill={filled ? 'currentColor' : 'none'} fillOpacity={filled ? 0.12 : 0} d="M12 6.25C10.5 5 8.5 4.5 6 4.5S3 5 3 5v14s1.5-.5 3.5-.5c2.2 0 4 .5 5.5 1.75m0-14C13.5 5 15.5 4.5 18 4.5s3 .5 3 .5v14s-1.5-.5-3.5-.5c-2.2 0-4 .5-5.5 1.75m0-14v14" />
  </svg>
);

export const SettingsIcon: React.FC<IconProps> = ({ className = 'w-6 h-6', filled = false }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={filled ? 2.1 : 1.9} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
    <circle cx="12" cy="12" r="3" strokeWidth={filled ? 2.1 : 1.9} />
  </svg>
);

export const ChevronIcon: React.FC<{ className?: string; dir?: 'left' | 'right' | 'down' }> = ({ className = 'w-5 h-5', dir = 'right' }) => {
  const rotation = dir === 'left' ? 'rotate-180' : dir === 'down' ? 'rotate-90' : '';
  return (
    <svg className={`${className} ${rotation}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M9 5l7 7-7 7" />
    </svg>
  );
};

export const PlusIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.4} d="M12 5v14m7-7H5" />
  </svg>
);

export const MinusIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.4} d="M19 12H5" />
  </svg>
);

export const SearchIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
    <circle cx="11" cy="11" r="7" strokeWidth={2} />
    <path strokeLinecap="round" strokeWidth={2} d="M20 20l-3.5-3.5" />
  </svg>
);

export const CheckIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.4} d="M5 13l4 4L19 7" />
  </svg>
);

export const TrashIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 002 2h6a2 2 0 002-2l1-12M9 7V4a1 1 0 011-1h4a1 1 0 011 1v3" />
  </svg>
);

export const GlobeIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
    <circle cx="12" cy="12" r="9" strokeWidth={1.9} />
    <path strokeWidth={1.8} d="M3.6 9h16.8M3.6 15h16.8M12 3a14 14 0 010 18M12 3a14 14 0 000 18" />
  </svg>
);

export const SunIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
    <circle cx="12" cy="12" r="4" strokeWidth={2} />
    <path strokeLinecap="round" strokeWidth={2} d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32l1.41-1.41" />
  </svg>
);

export const MoonIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
  </svg>
);

export const AlertIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v4m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
  </svg>
);

export const InfoIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
    <circle cx="12" cy="12" r="9" strokeWidth={2} />
    <path strokeLinecap="round" strokeWidth={2} d="M12 16v-4m0-4h.01" />
  </svg>
);
