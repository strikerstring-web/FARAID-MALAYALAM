import React, { useState } from 'react';
import { AppTab, Language } from '../types';
import { translations } from '../translations';
import { AppLogoIcon, CalculatorIcon, ChevronIcon, GlobeIcon, GuideIcon, HistoryIcon } from './Icons';

interface HomeScreenProps {
  lang: Language;
  onSelectLang: (lang: Language) => void;
  onStartCalculation: (openAdvanced?: boolean) => void;
  onNavigateTab: (tab: AppTab) => void;
  historyCount: number;
  storageSupported: boolean;
}

const LANG_OPTIONS: Array<{ id: Language; native: string; code: string }> = [
  { id: 'en', native: 'English', code: 'EN' },
  { id: 'ml', native: 'മലയാളം', code: 'ML' },
  { id: 'ta', native: 'தமிழ்', code: 'TA' },
  { id: 'ar', native: 'العربية', code: 'AR' }
];

export const HomeScreen: React.FC<HomeScreenProps> = ({
  lang,
  onSelectLang,
  onStartCalculation,
  onNavigateTab,
  historyCount,
  storageSupported
}) => {
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const t = (key: string) => (translations[lang] as any)?.[key] || key;
  const isRtl = lang === 'ar';

  const activeLangObj = LANG_OPTIONS.find(l => l.id === lang) || LANG_OPTIONS[0];

  return (
    <div className="space-y-6 pb-6">
      {/* Mobile / Tablet Top App Header */}
      <header className="flex items-center justify-between gap-3 pt-1">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-11 h-11 rounded-2xl bg-[#065F46] text-white flex items-center justify-center shrink-0 shadow-sm lg:hidden">
            <AppLogoIcon className="w-6 h-6" />
          </div>
          <div className="min-w-0">
            <p className="text-xs font-semibold text-[#B48A28] dark:text-[#D4AF37] truncate">
              {t('greeting_salam')}
            </p>
            <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight truncate" style={{ color: 'var(--text-main)' }}>
              {t('app_title')}
            </h1>
          </div>
        </div>

        {/* Compact Language Switcher */}
        <div className="relative shrink-0">
          <button
            type="button"
            onClick={() => setLangMenuOpen(prev => !prev)}
            aria-expanded={langMenuOpen}
            aria-label={t('select_language')}
            className="min-h-[44px] px-3.5 py-2 rounded-xl app-card flex items-center gap-2 text-xs sm:text-sm font-semibold active-press whitespace-nowrap"
            style={{ color: 'var(--text-main)' }}
          >
            <GlobeIcon className="w-4 h-4 text-[#065F46] dark:text-[#34D399]" />
            <span>{activeLangObj.native}</span>
          </button>

          {langMenuOpen && (
            <>
              <div
                className="fixed inset-0 z-40"
                onClick={() => setLangMenuOpen(false)}
                aria-hidden="true"
              />
              <div
                role="menu"
                className={`absolute ${isRtl ? 'left-0' : 'right-0'} mt-2 w-44 app-card p-1.5 z-50 shadow-lg`}
              >
                {LANG_OPTIONS.map(opt => {
                  const selected = opt.id === lang;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      role="menuitemradio"
                      aria-checked={selected}
                      onClick={() => {
                        onSelectLang(opt.id);
                        setLangMenuOpen(false);
                      }}
                      className={`w-full min-h-[44px] px-3 py-2 rounded-xl flex items-center justify-between text-sm font-semibold transition-colors ${
                        selected
                          ? 'bg-[#065F46] text-white'
                          : 'hover:bg-black/5 dark:hover:bg-white/5'
                      }`}
                      style={!selected ? { color: 'var(--text-main)' } : undefined}
                    >
                      <span>{opt.native}</span>
                      <span className={`text-[11px] ${selected ? 'text-emerald-100' : 'opacity-50'}`}>
                        {opt.code}
                      </span>
                    </button>
                  );
                })}
              </div>
            </>
          )}
        </div>
      </header>

      {/* Primary Hero Card + Desktop 2-Column Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Welcome & Start Calculation CTA */}
        <section className="lg:col-span-7 rounded-2xl bg-[#064E3B] text-white p-6 sm:p-7 flex flex-col justify-between gap-6 shadow-sm border border-[#C59B27]/30">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#E9C96B]">
              <span>{t('shafii_badge')}</span>
              <span aria-hidden="true">·</span>
              <span>{t('all_29_relatives_note')}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold leading-snug text-white">
              {t('app_subtitle')}
            </h2>
            <p className="text-sm text-emerald-100/85 leading-relaxed max-w-lg">
              {t('home_tagline')}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onStartCalculation(false)}
              className="w-full sm:w-auto min-h-[48px] px-6 py-3.5 rounded-xl bg-white text-[#064E3B] hover:bg-emerald-50 font-bold text-base flex items-center justify-center gap-2.5 active-press transition-colors shadow-sm"
            >
              <CalculatorIcon className="w-5 h-5" />
              <span className="whitespace-nowrap">{t('start')}</span>
              <ChevronIcon className="w-4 h-4" dir={isRtl ? 'left' : 'right'} />
            </button>

            <button
              type="button"
              onClick={() => onNavigateTab('guide')}
              className="w-full sm:w-auto min-h-[48px] px-5 py-3 rounded-xl bg-white/10 hover:bg-white/15 text-white border border-white/20 font-semibold text-sm flex items-center justify-center gap-2 active-press transition-colors"
            >
              <GuideIcon className="w-4 h-4 text-[#E9C96B]" />
              <span className="whitespace-nowrap">{t('read_guide')}</span>
            </button>
          </div>
        </section>

        {/* Short Faraid Introduction Card */}
        <section className="lg:col-span-5 app-card p-6 flex flex-col justify-between gap-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-lg font-bold" style={{ color: 'var(--text-main)' }}>
                {t('what_is_faraid')}
              </h2>
              <span className="text-xs font-semibold text-[#B48A28] dark:text-[#D4AF37]">
                4:11
              </span>
            </div>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              {t('faraid_desc_1')}
            </p>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              {t('faraid_desc_2')}
            </p>
          </div>

          <div className="pt-3 border-t flex items-center justify-between" style={{ borderColor: 'var(--border-hairline)' }}>
            <span className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
              {t('ayah_ref')}
            </span>
            <button
              type="button"
              onClick={() => onNavigateTab('guide')}
              className="min-h-[40px] px-2 text-sm font-bold text-[#065F46] dark:text-[#34D399] hover:underline flex items-center gap-1"
            >
              <span>{t('guide_shortcut')}</span>
              <ChevronIcon className="w-4 h-4" dir={isRtl ? 'left' : 'right'} />
            </button>
          </div>
        </section>
      </div>

      {/* Quick Access Cards */}
      <section className="space-y-3">
        <h2 className="text-sm font-bold tracking-wide" style={{ color: 'var(--text-muted)' }}>
          {t('quick_access')}
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {/* Quick Access 1: Detailed Estate Calculator */}
          <button
            type="button"
            onClick={() => onStartCalculation(true)}
            className="app-card p-4 sm:p-5 text-start flex items-start gap-4 hover:border-[#065F46]/40 transition-colors active-press min-h-[44px]"
          >
            <div className="w-11 h-11 rounded-xl bg-[#065F46]/10 dark:bg-[#10B981]/15 text-[#065F46] dark:text-[#34D399] flex items-center justify-center shrink-0">
              <CalculatorIcon className="w-5 h-5" />
            </div>
            <div className="min-w-0 flex-1 space-y-1">
              <p className="font-bold text-sm sm:text-base" style={{ color: 'var(--text-main)' }}>
                {t('asset_modes_title')}
              </p>
              <p className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                {t('asset_modes_desc')}
              </p>
            </div>
          </button>

          {/* Quick Access 2: Islamic Guide */}
          <button
            type="button"
            onClick={() => onNavigateTab('guide')}
            className="app-card p-4 sm:p-5 text-start flex items-start gap-4 hover:border-[#065F46]/40 transition-colors active-press min-h-[44px]"
          >
            <div className="w-11 h-11 rounded-xl bg-[#FBF7EB] dark:bg-[#D4AF37]/15 text-[#B48A28] dark:text-[#D4AF37] flex items-center justify-center shrink-0">
              <GuideIcon className="w-5 h-5" />
            </div>
            <div className="min-w-0 flex-1 space-y-1">
              <p className="font-bold text-sm sm:text-base" style={{ color: 'var(--text-main)' }}>
                {t('guide_shortcut')}
              </p>
              <p className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                {t('guide_shortcut_desc')}
              </p>
            </div>
          </button>

          {/* Quick Access 3: History */}
          <button
            type="button"
            onClick={() => onNavigateTab('history')}
            className="app-card p-4 sm:p-5 text-start flex items-start gap-4 hover:border-[#065F46]/40 transition-colors active-press min-h-[44px] sm:col-span-2 lg:col-span-1"
          >
            <div className="w-11 h-11 rounded-xl bg-[#065F46]/10 dark:bg-[#10B981]/15 text-[#065F46] dark:text-[#34D399] flex items-center justify-center shrink-0">
              <HistoryIcon className="w-5 h-5" />
            </div>
            <div className="min-w-0 flex-1 space-y-1">
              <div className="flex items-center justify-between gap-2">
                <p className="font-bold text-sm sm:text-base" style={{ color: 'var(--text-main)' }}>
                  {t('history_shortcut')}
                </p>
                {storageSupported && historyCount > 0 && (
                  <span className="text-xs font-bold text-[#065F46] dark:text-[#34D399] bdi-num">
                    {historyCount}
                  </span>
                )}
              </div>
              <p className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                {t('history_shortcut_desc')}
              </p>
            </div>
          </button>
        </div>
      </section>
    </div>
  );
};
