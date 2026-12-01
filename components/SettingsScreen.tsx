import React, { useEffect, useState } from 'react';
import { Language, ThemeMode } from '../types';
import { translations } from '../translations';
import {
  AppLogoIcon,
  CheckIcon,
  ChevronIcon,
  FileTextIcon,
  GlobeIcon,
  InfoIcon,
  MailIcon,
  MessageIcon,
  MoonIcon,
  ShieldIcon,
  SunIcon,
  UserIcon
} from './Icons';
import {
  APP_VERSION,
  AboutAppView,
  AboutDeveloperView,
  ContactUsView,
  DEVELOPER_EMAIL,
  DEVELOPER_GITHUB_URL,
  PrivacyPolicyView,
  SendFeedbackView,
  SettingsSubView,
  TermsDisclaimerView
} from './SettingsSupportViews';

interface SettingsScreenProps {
  lang: Language;
  onSelectLang: (lang: Language) => void;
  theme: ThemeMode;
  onSelectTheme: (theme: ThemeMode) => void;
}

const LANGUAGES: Array<{ id: Language; native: string; labelKey: string }> = [
  { id: 'en', native: 'English', labelKey: 'lang_english' },
  { id: 'ml', native: 'മലയാളം', labelKey: 'lang_malayalam' },
  { id: 'ta', native: 'தமிழ்', labelKey: 'lang_tamil' },
  { id: 'ar', native: 'العربية', labelKey: 'lang_arabic' }
];

export const SettingsScreen: React.FC<SettingsScreenProps> = ({
  lang,
  onSelectLang,
  theme,
  onSelectTheme
}) => {
  const [subView, setSubView] = useState<SettingsSubView>('main');
  const t = (key: string) => (translations[lang] as any)?.[key] || key;
  const isRtl = lang === 'ar';

  useEffect(() => {
    const container = document.querySelector('.scroll-container');
    if (container) {
      container.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [subView]);

  if (subView === 'about_app') {
    return <AboutAppView lang={lang} onBack={() => setSubView('main')} />;
  }
  if (subView === 'about_developer') {
    return (
      <AboutDeveloperView
        lang={lang}
        onBack={() => setSubView('main')}
        onOpenContact={() => setSubView('contact')}
      />
    );
  }
  if (subView === 'contact') {
    return <ContactUsView lang={lang} onBack={() => setSubView('main')} />;
  }
  if (subView === 'feedback') {
    return <SendFeedbackView lang={lang} onBack={() => setSubView('main')} />;
  }
  if (subView === 'privacy') {
    return <PrivacyPolicyView lang={lang} onBack={() => setSubView('main')} />;
  }
  if (subView === 'terms') {
    return <TermsDisclaimerView lang={lang} onBack={() => setSubView('main')} />;
  }

  const supportRows: Array<{
    id: Exclude<SettingsSubView, 'main'>;
    title: string;
    subtitle: string;
    Icon: React.FC<{ className?: string }>;
    accent?: 'emerald' | 'gold';
  }> = [
    {
      id: 'about_app',
      title: t('about_app_title'),
      subtitle: t('about_app_subtitle'),
      Icon: InfoIcon,
      accent: 'emerald'
    },
    {
      id: 'about_developer',
      title: t('about_dev_title'),
      subtitle: t('about_dev_subtitle'),
      Icon: UserIcon,
      accent: 'gold'
    },
    {
      id: 'contact',
      title: t('contact_us_title'),
      subtitle: t('contact_us_subtitle'),
      Icon: MailIcon,
      accent: 'emerald'
    },
    {
      id: 'feedback',
      title: t('send_feedback_title'),
      subtitle: t('send_feedback_subtitle'),
      Icon: MessageIcon,
      accent: 'gold'
    },
    {
      id: 'privacy',
      title: t('privacy_policy_title'),
      subtitle: t('privacy_policy_subtitle'),
      Icon: ShieldIcon,
      accent: 'emerald'
    },
    {
      id: 'terms',
      title: t('terms_disclaimer_title'),
      subtitle: t('terms_disclaimer_subtitle'),
      Icon: FileTextIcon,
      accent: 'gold'
    }
  ];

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
                  <p
                    className={`text-[11px] ${active ? 'text-emerald-100' : ''}`}
                    style={!active ? { color: 'var(--text-muted)' } : undefined}
                  >
                    {t(item.labelKey)}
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

      {/* App Information */}
      <section className="app-card p-5 space-y-4">
        <div className="flex items-center gap-3">
          <AppLogoIcon className="w-11 h-11 shrink-0 shadow-sm" alt={t('app_title')} />
          <div>
            <h2 className="text-base font-bold" style={{ color: 'var(--text-main)' }}>
              {t('about_section')}
            </h2>
            <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
              {t('all_29_relatives_note')}
            </p>
          </div>
        </div>

        <div className="divide-y rounded-xl app-surface-subtle border overflow-hidden" style={{ borderColor: 'var(--border-hairline)' }}>
          <div className="px-4 py-3 flex items-center justify-between gap-2 text-xs sm:text-sm">
            <span style={{ color: 'var(--text-muted)' }}>{t('app_name_label')}</span>
            <span className="font-bold text-end" style={{ color: 'var(--text-main)' }}>{t('app_title')}</span>
          </div>
          <div className="px-4 py-3 flex items-center justify-between gap-2 text-xs sm:text-sm">
            <span style={{ color: 'var(--text-muted)' }}>{t('dev_name_label')}</span>
            <span className="font-bold text-end" style={{ color: 'var(--text-main)' }}>{t('dev_name')}</span>
          </div>
          <div className="px-4 py-3 flex items-center justify-between gap-2 text-xs sm:text-sm">
            <span style={{ color: 'var(--text-muted)' }}>{t('email_label')}</span>
            <a
              href={`mailto:${DEVELOPER_EMAIL}`}
              className="font-bold text-[#065F46] dark:text-[#34D399] hover:underline bdi-num truncate"
            >
              {DEVELOPER_EMAIL}
            </a>
          </div>
          <div className="px-4 py-3 flex items-center justify-between gap-2 text-xs sm:text-sm">
            <span style={{ color: 'var(--text-muted)' }}>{t('github_label')}</span>
            <a
              href={DEVELOPER_GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-[#065F46] dark:text-[#34D399] hover:underline bdi-num truncate"
            >
              github.com/strikerstring-web
            </a>
          </div>
          <div className="px-4 py-3 flex items-center justify-between gap-2 text-xs sm:text-sm">
            <span style={{ color: 'var(--text-muted)' }}>{t('app_version_label')}</span>
            <span className="font-bold bdi-num" style={{ color: 'var(--text-main)' }}>v{APP_VERSION}</span>
          </div>
          <div className="px-4 py-3 flex items-center justify-between gap-2 text-xs sm:text-sm">
            <span style={{ color: 'var(--text-muted)' }}>{t('jurisprudence_label')}</span>
            <span className="font-bold" style={{ color: 'var(--text-main)' }}>{t('jurisprudence_value')}</span>
          </div>
        </div>

        <p className="text-xs text-center pt-1 font-medium" style={{ color: 'var(--text-muted)' }}>
          {t('copyright_text')}
        </p>
      </section>

      {/* Dedicated About & Support Section at bottom of Settings */}
      <section className="space-y-3">
        <div className="space-y-0.5 px-1">
          <h2 className="text-base font-bold" style={{ color: 'var(--text-main)' }}>
            {t('about_support_section')}
          </h2>
          <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
            {t('about_support_desc')}
          </p>
        </div>

        <div className="app-card divide-y overflow-hidden" style={{ borderColor: 'var(--border-hairline)' }}>
          {supportRows.map(({ id, title, subtitle, Icon, accent }) => (
            <button
              key={id}
              type="button"
              onClick={() => setSubView(id)}
              className="w-full min-h-[60px] px-4 py-3.5 flex items-center justify-between gap-3 text-start hover:bg-black/[0.03] dark:hover:bg-white/[0.03] transition-colors active-press"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                    accent === 'gold'
                      ? 'bg-[#FBF7EB] dark:bg-[#D4AF37]/15 text-[#B48A28] dark:text-[#D4AF37]'
                      : 'bg-[#065F46]/10 dark:bg-[#10B981]/15 text-[#065F46] dark:text-[#34D399]'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-bold leading-snug" style={{ color: 'var(--text-main)' }}>
                    {title}
                  </p>
                  <p className="text-xs leading-snug mt-0.5" style={{ color: 'var(--text-muted)' }}>
                    {subtitle}
                  </p>
                </div>
              </div>

              <ChevronIcon
                className="w-4 h-4 shrink-0 opacity-60"
                dir={isRtl ? 'left' : 'right'}
              />
            </button>
          ))}
        </div>
      </section>
    </div>
  );
};
