import React, { useState } from 'react';
import packageJson from '../package.json';
import { Language } from '../types';
import { translations } from '../translations';
import {
  AlertIcon,
  AppLogoIcon,
  CheckIcon,
  ChevronIcon,
  FileTextIcon,
  GitHubIcon,
  InfoIcon,
  MailIcon,
  MessageIcon,
  SendIcon,
  ShieldIcon,
  WhatsAppIcon
} from './Icons';

export type SettingsSubView =
  | 'main'
  | 'about_app'
  | 'about_developer'
  | 'contact'
  | 'feedback'
  | 'privacy'
  | 'terms';

export const DEVELOPER_EMAIL = 'strikersingh@gmail.com';
export const DEVELOPER_WHATSAPP_DISPLAY = '+91 9047188553';
export const DEVELOPER_WHATSAPP_URL = 'https://wa.me/919047188553';
export const DEVELOPER_GITHUB_URL = 'https://github.com/strikerstring-web';
export const APP_VERSION = packageJson.version;

interface SubViewShellProps {
  lang: Language;
  title: string;
  subtitle?: string;
  onBack: () => void;
  children: React.ReactNode;
}

const SubViewShell: React.FC<SubViewShellProps> = ({
  lang,
  title,
  subtitle,
  onBack,
  children
}) => {
  const t = (key: string) => (translations[lang] as any)?.[key] || key;
  const isRtl = lang === 'ar';

  return (
    <div className="space-y-5 pb-6">
      <div className="flex items-center gap-3 pt-1">
        <button
          type="button"
          onClick={onBack}
          aria-label={t('back')}
          className="w-11 h-11 rounded-xl app-card flex items-center justify-center shrink-0 active-press hover:border-[#065F46]/40 transition-colors"
          style={{ color: 'var(--text-main)' }}
        >
          <ChevronIcon className="w-5 h-5" dir={isRtl ? 'right' : 'left'} />
        </button>

        <div className="min-w-0">
          <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight leading-snug" style={{ color: 'var(--text-main)' }}>
            {title}
          </h1>
          {subtitle && (
            <p className="text-xs sm:text-sm leading-snug mt-0.5" style={{ color: 'var(--text-muted)' }}>
              {subtitle}
            </p>
          )}
        </div>
      </div>

      {children}
    </div>
  );
};

/* 2. ABOUT THE APP */
export const AboutAppView: React.FC<{ lang: Language; onBack: () => void }> = ({ lang, onBack }) => {
  const t = (key: string) => (translations[lang] as any)?.[key] || key;

  const features = [t('feature_1'), t('feature_2'), t('feature_3'), t('feature_4')];

  return (
    <SubViewShell
      lang={lang}
      title={t('about_app_title')}
      subtitle={t('about_app_subtitle')}
      onBack={onBack}
    >
      {/* Brand Identity Card */}
      <section className="rounded-2xl bg-[#064E3B] text-white p-6 border border-[#C59B27]/30 shadow-sm space-y-4">
        <div className="flex items-center gap-4">
          <AppLogoIcon className="w-16 h-16 shrink-0 shadow-md" alt={t('app_title')} />
          <div className="min-w-0 space-y-1">
            <h2 className="text-xl font-extrabold text-white">{t('app_title')}</h2>
            <p className="text-xs font-semibold text-[#E9C96B]">{t('shafii_badge')}</p>
          </div>
        </div>
        <p className="text-sm text-emerald-50/90 leading-relaxed">
          {t('about_app_description')}
        </p>
      </section>

      {/* Mission Statement */}
      <section className="app-card p-5 space-y-2 border-[#B48A28]/30 dark:border-[#D4AF37]/30">
        <p className="text-xs font-bold text-[#B48A28] dark:text-[#D4AF37] uppercase tracking-wider">
          {t('mission_label')}
        </p>
        <p className="text-base font-bold leading-relaxed" style={{ color: 'var(--text-main)' }}>
          “{t('mission_statement')}”
        </p>
      </section>

      {/* Main Features */}
      <section className="app-card p-5 space-y-3.5">
        <h2 className="text-base font-bold" style={{ color: 'var(--text-main)' }}>
          {t('main_features_label')}
        </h2>
        <ul className="space-y-3">
          {features.map((item, idx) => (
            <li key={idx} className="flex items-start gap-3 text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              <span className="w-6 h-6 rounded-lg bg-[#065F46]/10 dark:bg-[#10B981]/15 text-[#065F46] dark:text-[#34D399] flex items-center justify-center shrink-0 mt-0.5">
                <CheckIcon className="w-3.5 h-3.5" />
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Supported Languages & Metadata */}
      <section className="app-card divide-y overflow-hidden" style={{ borderColor: 'var(--border-hairline)' }}>
        <div className="px-5 py-3.5 flex flex-wrap items-center justify-between gap-2 text-sm">
          <span style={{ color: 'var(--text-muted)' }}>{t('supported_languages_label')}</span>
          <span className="font-bold text-end" style={{ color: 'var(--text-main)' }}>
            {t('supported_languages_value')}
          </span>
        </div>
        <div className="px-5 py-3.5 flex items-center justify-between gap-2 text-sm">
          <span style={{ color: 'var(--text-muted)' }}>{t('app_version_label')}</span>
          <span className="font-bold bdi-num" style={{ color: 'var(--text-main)' }}>
            v{APP_VERSION}
          </span>
        </div>
        <div className="px-5 py-3.5 flex items-center justify-between gap-2 text-sm">
          <span style={{ color: 'var(--text-muted)' }}>{t('copyright_label')}</span>
          <span className="font-semibold" style={{ color: 'var(--text-main)' }}>
            {t('copyright_text')}
          </span>
        </div>
      </section>
    </SubViewShell>
  );
};

/* 3. ABOUT THE DEVELOPER */
export const AboutDeveloperView: React.FC<{
  lang: Language;
  onBack: () => void;
  onOpenContact: () => void;
}> = ({ lang, onBack, onOpenContact }) => {
  const t = (key: string) => (translations[lang] as any)?.[key] || key;
  const isRtl = lang === 'ar';

  return (
    <SubViewShell
      lang={lang}
      title={t('about_dev_title')}
      subtitle={t('about_dev_subtitle')}
      onBack={onBack}
    >
      {/* Profile Card */}
      <section className="app-card overflow-hidden">
        <div className="bg-[#064E3B] text-white p-6 border-b border-[#C59B27]/30 flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-white/10 border border-[#C59B27]/50 text-[#F5D67B] flex items-center justify-center text-xl font-extrabold shrink-0 tracking-wide">
            MN
          </div>
          <div className="min-w-0 space-y-1">
            <h2 className="text-xl font-extrabold text-white">{t('dev_name')}</h2>
            <p className="text-xs sm:text-sm font-semibold text-[#E9C96B]">
              {t('dev_role')}
            </p>
          </div>
        </div>

        <div className="p-5 sm:p-6 space-y-5">
          <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-main)' }}>
            {t('dev_bio')}
          </p>

          <div className="divide-y rounded-xl app-surface-subtle border overflow-hidden" style={{ borderColor: 'var(--border-hairline)' }}>
            <div className="px-4 py-3 flex items-center justify-between gap-3 text-xs sm:text-sm">
              <span style={{ color: 'var(--text-muted)' }}>{t('email_label')}</span>
              <a
                href={`mailto:${DEVELOPER_EMAIL}`}
                className="font-bold text-[#065F46] dark:text-[#34D399] hover:underline bdi-num truncate"
              >
                {DEVELOPER_EMAIL}
              </a>
            </div>
            <div className="px-4 py-3 flex items-center justify-between gap-3 text-xs sm:text-sm">
              <span style={{ color: 'var(--text-muted)' }}>{t('whatsapp_label')}</span>
              <a
                href={DEVELOPER_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-[#065F46] dark:text-[#34D399] hover:underline bdi-num"
              >
                {DEVELOPER_WHATSAPP_DISPLAY}
              </a>
            </div>
            <div className="px-4 py-3 flex items-center justify-between gap-3 text-xs sm:text-sm">
              <span style={{ color: 'var(--text-muted)' }}>{t('github_label')}</span>
              <a
                href={DEVELOPER_GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-[#065F46] dark:text-[#34D399] hover:underline bdi-num truncate"
              >
                strikerstring-web
              </a>
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenContact}
            className="w-full min-h-[48px] px-5 py-3 rounded-xl bg-[#065F46] hover:bg-[#047857] text-white font-bold text-sm flex items-center justify-center gap-2 active-press transition-colors"
          >
            <span>{t('contact_us_title')}</span>
            <ChevronIcon className="w-4 h-4" dir={isRtl ? 'left' : 'right'} />
          </button>
        </div>
      </section>
    </SubViewShell>
  );
};

/* 4. CONTACT US */
export const ContactUsView: React.FC<{ lang: Language; onBack: () => void }> = ({ lang, onBack }) => {
  const t = (key: string) => (translations[lang] as any)?.[key] || key;

  return (
    <SubViewShell
      lang={lang}
      title={t('contact_us_title')}
      subtitle={t('contact_us_subtitle')}
      onBack={onBack}
    >
      <div className="space-y-3.5">
        {/* Email Card */}
        <article className="app-card p-5 space-y-4">
          <div className="flex items-start gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-[#065F46]/10 dark:bg-[#10B981]/15 text-[#065F46] dark:text-[#34D399] flex items-center justify-center shrink-0">
              <MailIcon className="w-5 h-5" />
            </div>
            <div className="min-w-0 flex-1 space-y-0.5">
              <h2 className="text-sm font-bold" style={{ color: 'var(--text-muted)' }}>
                {t('email_label')}
              </h2>
              <p className="text-base font-extrabold bdi-num break-all" style={{ color: 'var(--text-main)' }}>
                {DEVELOPER_EMAIL}
              </p>
            </div>
          </div>

          <a
            href={`mailto:${DEVELOPER_EMAIL}?subject=${encodeURIComponent('Faraid Calculator - Contact')}`}
            className="w-full min-h-[48px] px-5 py-3 rounded-xl bg-[#065F46] hover:bg-[#047857] text-white font-bold text-sm flex items-center justify-center gap-2 active-press transition-colors"
          >
            <MailIcon className="w-4 h-4" />
            <span>{t('send_email_btn')}</span>
          </a>
        </article>

        {/* WhatsApp Card */}
        <article className="app-card p-5 space-y-4">
          <div className="flex items-start gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-[#065F46]/10 dark:bg-[#10B981]/15 text-[#065F46] dark:text-[#34D399] flex items-center justify-center shrink-0">
              <WhatsAppIcon className="w-5 h-5" />
            </div>
            <div className="min-w-0 flex-1 space-y-0.5">
              <h2 className="text-sm font-bold" style={{ color: 'var(--text-muted)' }}>
                {t('whatsapp_label')}
              </h2>
              <p className="text-base font-extrabold bdi-num" style={{ color: 'var(--text-main)' }}>
                {DEVELOPER_WHATSAPP_DISPLAY}
              </p>
            </div>
          </div>

          <a
            href={DEVELOPER_WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full min-h-[48px] px-5 py-3 rounded-xl bg-[#064E3B] hover:bg-[#065F46] text-white font-bold text-sm flex items-center justify-center gap-2 active-press transition-colors border border-[#C59B27]/30"
          >
            <WhatsAppIcon className="w-4 h-4 text-[#E9C96B]" />
            <span>{t('contact_whatsapp_btn')}</span>
          </a>
        </article>

        {/* GitHub Card */}
        <article className="app-card p-5 space-y-4">
          <div className="flex items-start gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-[#FBF7EB] dark:bg-[#D4AF37]/15 text-[#B48A28] dark:text-[#D4AF37] flex items-center justify-center shrink-0">
              <GitHubIcon className="w-5 h-5" />
            </div>
            <div className="min-w-0 flex-1 space-y-0.5">
              <h2 className="text-sm font-bold" style={{ color: 'var(--text-muted)' }}>
                {t('github_label')}
              </h2>
              <p className="text-sm sm:text-base font-extrabold bdi-num break-all" style={{ color: 'var(--text-main)' }}>
                {DEVELOPER_GITHUB_URL}
              </p>
            </div>
          </div>

          <a
            href={DEVELOPER_GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full min-h-[48px] px-5 py-3 rounded-xl app-surface-subtle border hover:border-[#065F46]/40 font-bold text-sm flex items-center justify-center gap-2 active-press transition-colors"
            style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-main)' }}
          >
            <GitHubIcon className="w-4 h-4" />
            <span>{t('visit_github_btn')}</span>
          </a>
        </article>
      </div>
    </SubViewShell>
  );
};

/* 5. SEND FEEDBACK */
export const SendFeedbackView: React.FC<{ lang: Language; onBack: () => void }> = ({ lang, onBack }) => {
  const t = (key: string) => (translations[lang] as any)?.[key] || key;

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [category, setCategory] = useState<'bug' | 'suggestion' | 'calculation' | 'general'>('general');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [mailtoHref, setMailtoHref] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const categories: Array<{ id: 'bug' | 'suggestion' | 'calculation' | 'general'; label: string }> = [
    { id: 'bug', label: t('cat_bug') },
    { id: 'suggestion', label: t('cat_suggestion') },
    { id: 'calculation', label: t('cat_calculation') },
    { id: 'general', label: t('cat_general') }
  ];

  const getCategoryEnglishLabel = (id: typeof category): string => {
    switch (id) {
      case 'bug':
        return 'Bug Report';
      case 'suggestion':
        return 'Suggestion';
      case 'calculation':
        return 'Calculation Issue';
      default:
        return 'General Feedback';
    }
  };

  const buildMailtoAndBody = () => {
    const catLabel = getCategoryEnglishLabel(category);
    const subject = `Faraid Calculator Feedback [${catLabel}]`;
    const bodyLines = [
      `Category: ${catLabel}`,
      `App Version: v${APP_VERSION}`,
      `Language: ${lang.toUpperCase()}`,
      name.trim() ? `Name: ${name.trim()}` : null,
      email.trim() ? `Reply Email: ${email.trim()}` : null,
      '',
      'Message:',
      message.trim()
    ].filter((line): line is string => line !== null);

    const body = bodyLines.join('\n');
    const href = `mailto:${DEVELOPER_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    return { href, body };
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setCopied(false);

    if (!message.trim()) {
      setError(t('feedback_error_empty'));
      return;
    }

    const { href } = buildMailtoAndBody();
    setMailtoHref(href);

    try {
      window.location.href = href;
    } catch {
      // Fallback UI card below still provides direct mailto link & copy button
    }
  };

  const handleCopy = async () => {
    const { body } = buildMailtoAndBody();
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(`To: ${DEVELOPER_EMAIL}\n\n${body}`);
        setCopied(true);
      }
    } catch {
      // Ignore clipboard rejection in restricted contexts
    }
  };

  return (
    <SubViewShell
      lang={lang}
      title={t('send_feedback_title')}
      subtitle={t('send_feedback_subtitle')}
      onBack={onBack}
    >
      <form onSubmit={handleSubmit} className="app-card p-5 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div className="space-y-1.5">
            <label htmlFor="fb-name" className="text-xs font-bold block" style={{ color: 'var(--text-muted)' }}>
              {t('feedback_name_label')}
            </label>
            <input
              id="fb-name"
              type="text"
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder={t('feedback_name_placeholder')}
              className="w-full min-h-[44px] px-3.5 py-2 rounded-xl app-surface-subtle border text-sm font-medium outline-none focus:border-[#065F46]"
              style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-main)' }}
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="fb-email" className="text-xs font-bold block" style={{ color: 'var(--text-muted)' }}>
              {t('feedback_email_label')}
            </label>
            <input
              id="fb-email"
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder={t('feedback_email_placeholder')}
              className="w-full min-h-[44px] px-3.5 py-2 rounded-xl app-surface-subtle border text-sm font-medium outline-none focus:border-[#065F46]"
              style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-main)' }}
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <span className="text-xs font-bold block" style={{ color: 'var(--text-muted)' }}>
            {t('feedback_category_label')}
          </span>
          <div className="grid grid-cols-2 gap-2">
            {categories.map(cat => {
              const active = category === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setCategory(cat.id)}
                  className={`min-h-[44px] px-3 py-2 rounded-xl border text-xs sm:text-sm font-bold transition-colors active-press ${
                    active
                      ? 'bg-[#065F46] text-white border-[#065F46]'
                      : 'app-surface-subtle hover:border-[#065F46]/40'
                  }`}
                  style={!active ? { borderColor: 'var(--border-hairline)', color: 'var(--text-main)' } : undefined}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="fb-message" className="text-xs font-bold block" style={{ color: 'var(--text-muted)' }}>
            {t('feedback_message_label')}
          </label>
          <textarea
            id="fb-message"
            rows={4}
            value={message}
            onChange={e => {
              setMessage(e.target.value);
              if (error) setError(null);
            }}
            placeholder={t('feedback_message_placeholder')}
            className="w-full px-3.5 py-3 rounded-xl app-surface-subtle border text-sm leading-relaxed outline-none focus:border-[#065F46] resize-y"
            style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-main)' }}
          />
        </div>

        {error && (
          <div
            role="alert"
            className="p-3.5 rounded-xl border border-rose-500/40 bg-rose-50/80 dark:bg-rose-950/30 flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-rose-800 dark:text-rose-200"
          >
            <AlertIcon className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <button
          type="submit"
          className="w-full min-h-[48px] px-6 py-3 rounded-xl bg-[#065F46] hover:bg-[#047857] text-white font-bold text-sm sm:text-base flex items-center justify-center gap-2 active-press transition-colors"
        >
          <SendIcon className="w-4 h-4" />
          <span>{t('feedback_submit_btn')}</span>
        </button>
      </form>

      {mailtoHref && (
        <div className="app-card p-5 border-emerald-600/30 bg-emerald-50/70 dark:bg-emerald-950/25 space-y-3">
          <div className="flex items-start gap-3">
            <MessageIcon className="w-5 h-5 text-[#065F46] dark:text-[#34D399] shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="text-sm font-bold text-[#064E3B] dark:text-emerald-200">
                {t('feedback_ready_title')}
              </p>
              <p className="text-xs leading-relaxed text-emerald-900/90 dark:text-emerald-300/90">
                {t('feedback_ready_desc')}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <a
              href={mailtoHref}
              className="flex-1 min-h-[44px] px-4 py-2 rounded-xl bg-[#065F46] text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2 active-press"
            >
              <MailIcon className="w-4 h-4" />
              <span>{t('open_email_app')}</span>
            </a>

            <button
              type="button"
              onClick={handleCopy}
              className="min-h-[44px] px-4 py-2 rounded-xl app-card text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 active-press"
              style={{ color: 'var(--text-main)' }}
            >
              {copied && <CheckIcon className="w-4 h-4 text-[#065F46] dark:text-[#34D399]" />}
              <span>{copied ? t('copied_label') : t('copy_message')}</span>
            </button>
          </div>
        </div>
      )}
    </SubViewShell>
  );
};

/* 6. PRIVACY POLICY */
export const PrivacyPolicyView: React.FC<{ lang: Language; onBack: () => void }> = ({ lang, onBack }) => {
  const t = (key: string) => (translations[lang] as any)?.[key] || key;

  const sections = [
    { title: t('pp_data_collection_title'), body: t('pp_data_collection_desc') },
    { title: t('pp_storage_title'), body: t('pp_storage_desc') },
    { title: t('pp_calculation_title'), body: t('pp_calculation_desc') },
    { title: t('pp_external_title'), body: t('pp_external_desc') },
    { title: t('pp_permissions_title'), body: t('pp_permissions_desc') }
  ];

  return (
    <SubViewShell
      lang={lang}
      title={t('privacy_policy_title')}
      subtitle={t('privacy_policy_subtitle')}
      onBack={onBack}
    >
      <div className="space-y-3.5">
        {sections.map((sec, idx) => (
          <article key={idx} className="app-card p-5 space-y-2">
            <div className="flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-lg bg-[#065F46]/10 dark:bg-[#10B981]/15 text-[#065F46] dark:text-[#34D399] flex items-center justify-center shrink-0">
                <ShieldIcon className="w-4 h-4" />
              </span>
              <h2 className="text-base font-bold" style={{ color: 'var(--text-main)' }}>
                {sec.title}
              </h2>
            </div>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              {sec.body}
            </p>
          </article>
        ))}
      </div>
    </SubViewShell>
  );
};

/* 7. TERMS & DISCLAIMER */
export const TermsDisclaimerView: React.FC<{ lang: Language; onBack: () => void }> = ({ lang, onBack }) => {
  const t = (key: string) => (translations[lang] as any)?.[key] || key;

  return (
    <SubViewShell
      lang={lang}
      title={t('terms_disclaimer_title')}
      subtitle={t('terms_disclaimer_subtitle')}
      onBack={onBack}
    >
      <section className="rounded-2xl bg-[#064E3B] text-white p-5 sm:p-6 border border-[#C59B27]/40 space-y-3 shadow-sm">
        <div className="flex items-center gap-2.5 text-[#E9C96B]">
          <FileTextIcon className="w-5 h-5 shrink-0" />
          <h2 className="text-base font-bold">{t('terms_disclaimer_title')}</h2>
        </div>
        <p className="text-sm leading-relaxed text-emerald-50/95">
          {t('disclaimer_text')}
        </p>
      </section>

      <article className="app-card p-5 space-y-2">
        <div className="flex items-center gap-2">
          <InfoIcon className="w-4 h-4 text-[#065F46] dark:text-[#34D399] shrink-0" />
          <h3 className="text-base font-bold" style={{ color: 'var(--text-main)' }}>
            {t('disclaimer_scope_title')}
          </h3>
        </div>
        <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
          {t('disclaimer_scope_desc')}
        </p>
      </article>

      <article className="app-card p-5 space-y-2">
        <div className="flex items-center gap-2">
          <AlertIcon className="w-4 h-4 text-[#B48A28] dark:text-[#D4AF37] shrink-0" />
          <h3 className="text-base font-bold" style={{ color: 'var(--text-main)' }}>
            {t('disclaimer_accuracy_title')}
          </h3>
        </div>
        <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
          {t('disclaimer_accuracy_desc')}
        </p>
      </article>
    </SubViewShell>
  );
};
