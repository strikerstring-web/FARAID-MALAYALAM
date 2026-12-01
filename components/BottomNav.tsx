import React from 'react';
import { AppTab, Language } from '../types';
import { translations } from '../translations';
import { AppLogoIcon, CalculatorIcon, GuideIcon, HistoryIcon, HomeIcon, SettingsIcon } from './Icons';

interface BottomNavProps {
  activeTab: AppTab;
  onSelectTab: (tab: AppTab) => void;
  lang: Language;
  historyCount: number;
}

export const BottomNav: React.FC<BottomNavProps> = ({ activeTab, onSelectTab, lang, historyCount }) => {
  const t = (key: string) => (translations[lang] as any)?.[key] || key;

  const items: Array<{ id: AppTab; labelKey: string; Icon: React.FC<{ className?: string; filled?: boolean }> }> = [
    { id: 'home', labelKey: 'nav_home', Icon: HomeIcon },
    { id: 'calculator', labelKey: 'nav_calculator', Icon: CalculatorIcon },
    { id: 'history', labelKey: 'nav_history', Icon: HistoryIcon },
    { id: 'guide', labelKey: 'nav_guide', Icon: GuideIcon },
    { id: 'settings', labelKey: 'nav_settings', Icon: SettingsIcon }
  ];

  return (
    <>
      {/* Desktop Navigation Rail (lg+) */}
      <aside
        aria-label="Primary Navigation"
        className="hidden lg:flex lg:flex-col lg:w-64 lg:shrink-0 border-r rtl:border-r-0 rtl:border-l h-full px-4 py-6 justify-between"
        style={{
          backgroundColor: 'var(--surface)',
          borderColor: 'var(--border-hairline)'
        }}
      >
        <div className="space-y-8">
          <div className="flex items-center gap-3 px-2">
            <div className="w-10 h-10 rounded-xl bg-[#065F46] text-white flex items-center justify-center shrink-0">
              <AppLogoIcon className="w-6 h-6" />
            </div>
            <div className="min-w-0">
              <p className="font-bold text-base truncate" style={{ color: 'var(--text-main)' }}>
                {t('app_title')}
              </p>
              <p className="text-xs truncate" style={{ color: 'var(--text-muted)' }}>
                {t('shafii_badge')}
              </p>
            </div>
          </div>

          <nav className="space-y-1.5">
            {items.map(({ id, labelKey, Icon }) => {
              const isActive = activeTab === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => onSelectTab(id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`w-full flex items-center justify-between px-3.5 py-3 rounded-xl text-sm font-semibold transition-colors active-press min-h-[44px] ${
                    isActive
                      ? 'bg-[#065F46] text-white shadow-sm'
                      : 'hover:bg-black/5 dark:hover:bg-white/5'
                  }`}
                  style={!isActive ? { color: 'var(--text-main)' } : undefined}
                >
                  <span className="flex items-center gap-3 min-w-0">
                    <Icon className="w-5 h-5 shrink-0" filled={isActive} />
                    <span className="truncate whitespace-nowrap">{t(labelKey)}</span>
                  </span>
                  {id === 'history' && historyCount > 0 && (
                    <span
                      className={`text-xs font-bold bdi-num ${
                        isActive ? 'text-emerald-100' : ''
                      }`}
                      style={!isActive ? { color: 'var(--text-muted)' } : undefined}
                    >
                      {historyCount}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="px-2 pt-4 border-t" style={{ borderColor: 'var(--border-hairline)' }}>
          <p className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
            {t('all_29_relatives_note')}
          </p>
        </div>
      </aside>

      {/* Android Fixed Bottom Navigation Bar (< lg) */}
      <nav
        aria-label="Bottom Navigation"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-40 border-t pb-safe backdrop-blur-md"
        style={{
          backgroundColor: 'var(--nav-bg)',
          borderColor: 'var(--border-hairline)'
        }}
      >
        <div className="grid grid-cols-5 max-w-2xl mx-auto h-16 px-1">
          {items.map(({ id, labelKey, Icon }) => {
            const isActive = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => onSelectTab(id)}
                aria-current={isActive ? 'page' : undefined}
                aria-label={t(labelKey)}
                className="relative flex flex-col items-center justify-center gap-1 min-h-[44px] px-1 transition-colors active-press"
              >
                {/* Active top indicator bar */}
                <span
                  aria-hidden="true"
                  className={`absolute top-0 w-8 h-0.5 rounded-full transition-opacity ${
                    isActive ? 'opacity-100 bg-[#065F46] dark:bg-[#10B981]' : 'opacity-0'
                  }`}
                />
                <div
                  className={`px-3 py-1 rounded-full transition-colors ${
                    isActive
                      ? 'bg-[#065F46]/12 dark:bg-[#10B981]/20 text-[#065F46] dark:text-[#34D399]'
                      : 'text-[#5E6B66] dark:text-[#9BA8A3]'
                  }`}
                >
                  <Icon className="w-5 h-5" filled={isActive} />
                </div>
                <span
                  className={`text-[11px] leading-none font-semibold whitespace-nowrap truncate max-w-full ${
                    isActive
                      ? 'text-[#065F46] dark:text-[#34D399]'
                      : 'text-[#5E6B66] dark:text-[#9BA8A3]'
                  }`}
                >
                  {t(labelKey)}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
};
