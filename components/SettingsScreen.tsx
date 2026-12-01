import React from 'react';
import { Language, ThemeMode } from '../types';
import { translations } from '../translations';
import { AppLogoIcon, CheckIcon, GlobeIcon, MoonIcon, SunIcon } from './Icons';

interface SettingsScreenProps {
  lang: Language;
  onSelectLang: (lang: Language) => void;
  theme: ThemeMode;
  onSelectTheme: (theme: ThemeMode) => void;
}

const LANGUAGES: Array<{ id: Language; native: string; label: string }> = [
  { id: 'en', native: 'English', label: 'English' },
  { id: 'ml', native: 'മലയാളം', label: 'Malayalam' },
  { id: 'ta', native: 'தமிழ்', label: 'Tamil' },
  { id: 'ar', native: 'العربية', label: 'Arabic (RTL)' }
];

export const SettingsScreen: React.FC<SettingsScreenProps> = ({
  lang,
  onSelectLang,
  theme,
  onSelectTheme
}) => {
  const t = (key: string) => (translations[lang] as any)?.[key] || key;

  return (
    <div className="space-y-6 pb-6">
      <header className="space-y-1 pt-1">
        <h1 className="text-2xl font-extrabold tracking-tight" style={{ color: 'var(--text-main)' }}>
          {t('settings_title')}
        </h1>
        <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
          {t('settings_subtitle')}
        </p>
      </header>

      {/* Language Selection */}
      <section className="app-card p-5 space-y-4">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#065F46]/10 dark:bg-[#10B981]/15 text-[#065F46] dark:text-[#34D399] flex items-center justify-center shrink-0">
            <GlobeIcon className="w-5 h-5" />
          </div>
          <div className="space-y-0.5">
            <h2 className="text-base font-bold" style={{ color: 'var(--text-main)' }}>
              {t('language_section')}
            </h2>
            <p className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              {t('language_desc')}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {LANGUAGES.map(item => {
            const active = lang === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={active}
                onClick={() => onSelectLang(item.id)}
                className={`min-h-[52px] px-4 py-3 rounded-xl border flex items-center justify-between gap-3 transition-colors active-press ${
                  active
                    ? 'bg-[#065F46] text-white border-[#065F46]'
                    : 'app-surface-subtle hover:border-[#065F46]/40'
                }`}
                style={!active ? { borderColor: 'var(--border-hairline)', color: 'var(--text-main)' } : undefined}
              >
                <div className="text-start">
                  <p className="text-sm font-bold">{item.native}</p>
                  <p className={`text-[11px] ${active ? 'text-emerald-100' : ''}`} style={!active ? { color: 'var(--text-muted)' } : undefined}>
                    {item.label}
                  </p>
                </div>
                {active && <CheckIcon className="w-4 h-4 shrink-0" />}
              </button>
            );
          })}
        </div>
      </section>

      {/* Theme Toggle */}
      <section className="app-card p-5 space-y-4">
        <div className="space-y-0.5">
          <h2 className="text-base font-bold" style={{ color: 'var(--text-main)' }}>
            {t('theme_section')}
          </h2>
          <p className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
            {t('theme_desc')}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            aria-pressed={theme === 'light'}
            onClick={() => onSelectTheme('light')}
            className={`min-h-[48px] px-4 py-3 rounded-xl border flex items-center justify-center gap-2 text-sm font-bold transition-colors active-press ${
              theme === 'light'
                ? 'bg-[#065F46] text-white border-[#065F46]'
                : 'app-surface-subtle hover:border-[#065F46]/40'
            }`}
            style={theme !== 'light' ? { borderColor: 'var(--border-hairline)', color: 'var(--text-main)' } : undefined}
          >
            <SunIcon className="w-4 h-4" />
            <span>{t('theme_light')}</span>
          </button>

          <button
            type="button"
            aria-pressed={theme === 'dark'}
            onClick={() => onSelectTheme('dark')}
            className={`min-h-[48px] px-4 py-3 rounded-xl border flex items-center justify-center gap-2 text-sm font-bold transition-colors active-press ${
              theme === 'dark'
                ? 'bg-[#065F46] text-white border-[#065F46]'
                : 'app-surface-subtle hover:border-[#065F46]/40'
            }`}
            style={theme !== 'dark' ? { borderColor: 'var(--border-hairline)', color: 'var(--text-main)' } : undefined}
          >
            <MoonIcon className="w-4 h-4" />
            <span>{t('theme_dark')}</span>
          </button>
        </div>
      </section>

      {/* App Information & About */}
      <section className="app-card p-5 space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-[#064E3B] text-white flex items-center justify-center shrink-0">
            <AppLogoIcon className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-base font-bold" style={{ color: 'var(--text-main)' }}>
              {t('about_section')}
            </h2>
            <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
              {t('all_29_relatives_note')}
            </p>
          </div>
        </div>

        <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
          {t('about_desc')}
        </p>

        <div className="divide-y rounded-xl app-surface-subtle border overflow-hidden" style={{ borderColor: 'var(--border-hairline)' }}>
          <div className="px-4 py-3 flex items-center justify-between gap-2 text-xs sm:text-sm">
            <span style={{ color: 'var(--text-muted)' }}>{t('jurisprudence_label')}</span>
            <span className="font-bold" style={{ color: 'var(--text-main)' }}>{t('jurisprudence_value')}</span>
          </div>
          <div className="px-4 py-3 flex items-center justify-between gap-2 text-xs sm:text-sm">
            <span style={{ color: 'var(--text-muted)' }}>{t('supported_assets_label')}</span>
            <span className="font-bold" style={{ color: 'var(--text-main)' }}>{t('supported_assets_value')}</span>
          </div>
        </div>

        <div className="pt-1 space-y-1">
          <h3 className="text-xs font-bold text-[#065F46] dark:text-[#34D399]">
            {t('privacy_title')}
          </h3>
          <p className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
            {t('privacy_desc')}
          </p>
        </div>
      </section>
    </div>
  );
};
