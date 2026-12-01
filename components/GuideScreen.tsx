import React, { useState } from 'react';
import { Language } from '../types';
import { translations } from '../translations';
import { CalculatorIcon, ChevronIcon } from './Icons';

interface GuideScreenProps {
  lang: Language;
  onStartCalculation: () => void;
}

type GuideTab = 'basics' | 'rules' | 'scripture';

export const GuideScreen: React.FC<GuideScreenProps> = ({ lang, onStartCalculation }) => {
  const [activeSubTab, setActiveSubTab] = useState<GuideTab>('basics');
  const t = (key: string) => (translations[lang] as any)?.[key] || key;
  const isRtl = lang === 'ar';

  const ruleItems = [
    { key: 'fixed_shares', title: t('fixed_shares_title'), desc: t('fixed_shares_desc') },
    { key: 'asabah', title: t('asabah_title'), desc: t('asabah_desc') },
    { key: 'hijb', title: t('hijb_title'), desc: t('hijb_desc') },
    { key: 'aul', title: t('aul_title'), desc: t('aul_desc') },
    { key: 'radd', title: t('radd_title'), desc: t('radd_desc') }
  ];

  return (
    <div className="space-y-5 pb-6">
      <header className="space-y-1 pt-1">
        <p className="text-xs font-semibold text-[#B48A28] dark:text-[#D4AF37]">
          {t('shafii_badge')}
        </p>
        <h1 className="text-2xl font-extrabold tracking-tight" style={{ color: 'var(--text-main)' }}>
          {t('guide_title')}
        </h1>
        <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
          {t('guide_subtitle')}
        </p>
      </header>

      {/* Segmented Tabs */}
      <div className="app-card p-1.5 grid grid-cols-3 gap-1.5" role="tablist">
        {(
          [
            { id: 'basics', labelKey: 'guide_tab_basics' },
            { id: 'rules', labelKey: 'guide_tab_rules' },
            { id: 'scripture', labelKey: 'guide_tab_scripture' }
          ] as const
        ).map(tab => {
          const active = activeSubTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveSubTab(tab.id)}
              className={`min-h-[44px] px-2 py-2 rounded-xl text-xs sm:text-sm font-bold leading-tight text-center transition-colors ${
                active
                  ? 'bg-[#065F46] text-white shadow-sm'
                  : 'hover:bg-black/5 dark:hover:bg-white/5'
              }`}
              style={!active ? { color: 'var(--text-muted)' } : undefined}
            >
              {t(tab.labelKey)}
            </button>
          );
        })}
      </div>

      {/* Tab 1: Overview */}
      {activeSubTab === 'basics' && (
        <div className="space-y-4">
          <article className="app-card p-5 sm:p-6 space-y-3">
            <h2 className="text-lg font-bold" style={{ color: 'var(--text-main)' }}>
              {t('what_is_faraid')}
            </h2>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              {t('faraid_desc_1')}
            </p>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              {t('faraid_desc_2')}
            </p>
          </article>

          <article className="app-card p-5 sm:p-6 space-y-2.5">
            <h2 className="text-lg font-bold text-[#065F46] dark:text-[#34D399]">
              {t('settlement_order_title')}
            </h2>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              {t('settlement_order_desc')}
            </p>
          </article>
        </div>
      )}

      {/* Tab 2: Core Rules (Furudh, Asabah, Hajb, Aul, Radd) */}
      {activeSubTab === 'rules' && (
        <div className="space-y-3">
          {ruleItems.map((rule, index) => (
            <article key={rule.key} className="app-card p-5 space-y-2">
              <div className="flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-lg bg-[#065F46]/10 dark:bg-[#10B981]/15 text-[#065F46] dark:text-[#34D399] text-xs font-extrabold flex items-center justify-center shrink-0 bdi-num">
                  {index + 1}
                </span>
                <h2 className="text-base font-bold" style={{ color: 'var(--text-main)' }}>
                  {rule.title}
                </h2>
              </div>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                {rule.desc}
              </p>
            </article>
          ))}
        </div>
      )}

      {/* Tab 3: Qur'an & Hadith */}
      {activeSubTab === 'scripture' && (
        <div className="space-y-4">
          <article className="app-card p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-base font-bold text-[#065F46] dark:text-[#34D399]">
                {t('ayah_title')}
              </h2>
              <span className="text-xs font-semibold text-[#B48A28] dark:text-[#D4AF37]">
                {t('ayah_ref')}
              </span>
            </div>
            <p
              dir="rtl"
              lang="ar"
              className="arabic-display text-2xl sm:text-[26px] leading-[2.1] text-center py-4 px-3 rounded-xl app-surface-subtle"
              style={{ color: 'var(--text-main)' }}
            >
              {t('ayah_arabic')}
            </p>
            <p className="text-sm leading-relaxed italic" style={{ color: 'var(--text-muted)' }}>
              {t('ayah_translation')}
            </p>
          </article>

          <article className="app-card p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-base font-bold text-[#065F46] dark:text-[#34D399]">
                {t('hadith_title')}
              </h2>
              <span className="text-xs font-semibold text-[#B48A28] dark:text-[#D4AF37]">
                {t('hadith_ref')}
              </span>
            </div>
            <p
              dir="rtl"
              lang="ar"
              className="arabic-display text-2xl sm:text-[26px] leading-[2.1] text-center py-4 px-3 rounded-xl app-surface-subtle"
              style={{ color: 'var(--text-main)' }}
            >
              {t('hadith_arabic')}
            </p>
            <p className="text-sm leading-relaxed italic" style={{ color: 'var(--text-muted)' }}>
              {t('hadith_translation')}
            </p>
            <p className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              {t('hadith_desc')}
            </p>
          </article>
        </div>
      )}

      {/* Shortcut CTA back into calculation */}
      <button
        type="button"
        onClick={onStartCalculation}
        className="w-full min-h-[48px] px-6 py-3.5 rounded-xl bg-[#065F46] hover:bg-[#047857] text-white font-bold text-base flex items-center justify-center gap-2.5 active-press transition-colors shadow-sm"
      >
        <CalculatorIcon className="w-5 h-5" />
        <span>{t('start')}</span>
        <ChevronIcon className="w-4 h-4" dir={isRtl ? 'left' : 'right'} />
      </button>
    </div>
  );
};
