import React, { useState } from 'react';
import { Language } from '../types';
import { translations } from '../translations';
import { usePWAInstall } from '../hooks/usePWAInstall';
import {
  AppLogoIcon,
  CheckIcon,
  CloseIcon,
  DownloadIcon,
  ShareAppleIcon
} from './Icons';

interface PWAInstallBannerProps {
  lang: Language;
}

export const PWAInstallBanner: React.FC<PWAInstallBannerProps> = ({ lang }) => {
  const { isInstallable, isInstalled, isStandalone, isIOS, install } = usePWAInstall();
  const [guideMode, setGuideMode] = useState<'ios' | 'browser' | null>(null);
  const [isPrompting, setIsPrompting] = useState(false);

  const t = (key: string) => (translations[lang] as any)?.[key] || key;

  // When already running inside the installed standalone PWA, hide install banner completely
  if (isStandalone) {
    return null;
  }

  // If installed in this browser (e.g. appinstalled fired or getInstalledRelatedApps matched),
  // replace the Install CTA with a clean non-intrusive installed state.
  if (isInstalled) {
    return (
      <section
        aria-label={t('app_installed_badge')}
        className="app-card px-4 py-3 flex items-center justify-between gap-3 border-[#065F46]/25 dark:border-[#10B981]/30"
      >
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-9 h-9 rounded-xl bg-[#065F46]/10 dark:bg-[#10B981]/15 text-[#065F46] dark:text-[#34D399] flex items-center justify-center shrink-0">
            <CheckIcon className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-bold text-[#065F46] dark:text-[#34D399]">
              {t('app_installed_badge')}
            </p>
            <p className="text-xs leading-snug" style={{ color: 'var(--text-muted)' }}>
              {t('app_installed_desc')}
            </p>
          </div>
        </div>
      </section>
    );
  }

  const handleInstallClick = async () => {
    if (isPrompting) return;

    if (isInstallable) {
      setIsPrompting(true);
      try {
        await install();
      } finally {
        setIsPrompting(false);
      }
      return;
    }

    if (isIOS) {
      setGuideMode('ios');
      return;
    }

    setGuideMode('browser');
  };

  return (
    <>
      {/* Prominent Install App Card near top of Home Screen */}
      <section
        aria-label={t('install_app_btn')}
        className="app-card p-3.5 sm:p-4 border-[#B48A28]/35 dark:border-[#D4AF37]/35 bg-gradient-to-r from-[#064E3B]/[0.04] via-transparent to-[#B48A28]/[0.07] dark:from-[#10B981]/10 dark:to-[#D4AF37]/10"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <AppLogoIcon className="w-11 h-11 shrink-0 shadow-sm" alt={t('app_title')} />
            <div className="min-w-0 space-y-0.5">
              <p className="text-sm font-extrabold leading-snug" style={{ color: 'var(--text-main)' }}>
                {t('app_title')}
              </p>
              <p className="text-xs leading-snug" style={{ color: 'var(--text-muted)' }}>
                {t('install_app_subtitle')}
              </p>
            </div>
          </div>

          <button
            type="button"
            disabled={isPrompting}
            onClick={handleInstallClick}
            className="w-full sm:w-auto min-h-[46px] px-5 py-2.5 rounded-xl bg-[#065F46] hover:bg-[#047857] text-white font-bold text-sm flex items-center justify-center gap-2 shrink-0 shadow-sm border border-[#C59B27]/50 active-press transition-colors disabled:opacity-60"
          >
            <DownloadIcon className="w-4 h-4 text-[#F5D67B] shrink-0" />
            <span className="whitespace-nowrap">{t('install_app_btn')}</span>
          </button>
        </div>
      </section>

      {/* iOS Safari / Browser Fallback Installation Guide Modal */}
      {guideMode && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="pwa-guide-title"
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/55 backdrop-blur-[2px] p-4"
          onClick={() => setGuideMode(null)}
        >
          <div
            className="w-full max-w-sm app-card p-5 sm:p-6 space-y-4 shadow-2xl"
            onClick={e => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <AppLogoIcon className="w-10 h-10 shrink-0 shadow-sm" alt={t('app_title')} />
                <div className="min-w-0">
                  <h2
                    id="pwa-guide-title"
                    className="text-base sm:text-lg font-extrabold leading-snug"
                    style={{ color: 'var(--text-main)' }}
                  >
                    {guideMode === 'ios' ? t('ios_install_title') : t('browser_install_title')}
                  </h2>
                  <p className="text-xs leading-snug mt-0.5" style={{ color: 'var(--text-muted)' }}>
                    {guideMode === 'ios' ? t('ios_install_intro') : t('browser_install_intro')}
                  </p>
                </div>
              </div>

              <button
                type="button"
                aria-label={t('close')}
                onClick={() => setGuideMode(null)}
                className="w-10 h-10 rounded-xl app-surface-subtle flex items-center justify-center shrink-0 active-press"
                style={{ color: 'var(--text-muted)' }}
              >
                <CloseIcon className="w-4 h-4" />
              </button>
            </div>

            <ol className="space-y-2.5 text-sm">
              <li className="p-3 rounded-xl app-surface-subtle flex items-start gap-3">
                <span className="w-6 h-6 rounded-full bg-[#065F46] text-white text-xs font-bold flex items-center justify-center shrink-0 bdi-num mt-0.5">
                  1
                </span>
                <div className="flex items-center gap-2 leading-relaxed" style={{ color: 'var(--text-main)' }}>
                  <span>{guideMode === 'ios' ? t('ios_step_1') : t('browser_install_step_1')}</span>
                  {guideMode === 'ios' && (
                    <ShareAppleIcon className="w-4 h-4 text-[#065F46] dark:text-[#34D399] shrink-0" />
                  )}
                </div>
              </li>

              <li className="p-3 rounded-xl app-surface-subtle flex items-start gap-3">
                <span className="w-6 h-6 rounded-full bg-[#065F46] text-white text-xs font-bold flex items-center justify-center shrink-0 bdi-num mt-0.5">
                  2
                </span>
                <span className="leading-relaxed" style={{ color: 'var(--text-main)' }}>
                  {guideMode === 'ios' ? t('ios_step_2') : t('browser_install_step_2')}
                </span>
              </li>

              <li className="p-3 rounded-xl app-surface-subtle flex items-start gap-3">
                <span className="w-6 h-6 rounded-full bg-[#065F46] text-white text-xs font-bold flex items-center justify-center shrink-0 bdi-num mt-0.5">
                  3
                </span>
                <span className="leading-relaxed" style={{ color: 'var(--text-main)' }}>
                  {guideMode === 'ios' ? t('ios_step_3') : t('browser_install_step_3')}
                </span>
              </li>
            </ol>

            <button
              type="button"
              onClick={() => setGuideMode(null)}
              className="w-full min-h-[46px] px-5 py-2.5 rounded-xl bg-[#065F46] hover:bg-[#047857] text-white font-bold text-sm active-press transition-colors"
            >
              {t('close')}
            </button>
          </div>
        </div>
      )}
    </>
  );
};
