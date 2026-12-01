import React, { useEffect, useState } from 'react';
import { Language } from '../types';
import { translations } from '../translations';
import { AppLogoIcon } from './Icons';

interface SplashScreenProps {
  lang: Language;
  onFinish: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ lang, onFinish }) => {
  const [fading, setFading] = useState(false);
  const t = (key: string) => (translations[lang] as any)?.[key] || key;
  const isRtl = lang === 'ar';
  const langClass = lang === 'ar' ? 'arabic' : lang === 'ml' ? 'malayalam' : lang === 'ta' ? 'tamil' : '';

  useEffect(() => {
    const fadeTimer = setTimeout(() => setFading(true), 850);
    const doneTimer = setTimeout(() => onFinish(), 1150);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(doneTimer);
    };
  }, [onFinish]);

  return (
    <div
      onClick={onFinish}
      role="status"
      aria-label={t('app_title')}
      dir={isRtl ? 'rtl' : 'ltr'}
      className={`fixed inset-0 z-[100] bg-[#064E3B] text-white flex flex-col items-center justify-center p-8 text-center cursor-pointer transition-opacity duration-300 ${fading ? 'opacity-0' : 'opacity-100'} ${langClass}`}
    >
      <div className="max-w-xs w-full flex flex-col items-center space-y-6">
        <div className="w-20 h-20 rounded-2xl bg-white/10 border border-[#C59B27]/40 flex items-center justify-center shadow-lg">
          <AppLogoIcon className="w-12 h-12 text-white" />
        </div>

        <div className="space-y-2">
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
            {t('app_title')}
          </h1>
          <p className="text-xs sm:text-sm text-emerald-100/80 font-medium leading-relaxed">
            {t('home_tagline')}
          </p>
        </div>

        <div className="w-12 h-0.5 rounded-full bg-[#C59B27]/70" aria-hidden="true" />
      </div>
    </div>
  );
};
