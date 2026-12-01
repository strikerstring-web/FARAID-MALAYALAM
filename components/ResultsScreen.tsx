import React from 'react';
import { CalculationResult, DetailedAssets, Language } from '../types';
import { translations } from '../translations';
import { AlertIcon, CheckIcon, ChevronIcon, InfoIcon } from './Icons';

interface ResultsScreenProps {
  lang: Language;
  result: CalculationResult;
  detailedAssets: DetailedAssets;
  deceasedGender: 'Male' | 'Female' | null;
  storageSupported: boolean;
  isSavedToHistory: boolean;
  onSaveToHistory: () => void;
  onEditInputs: () => void;
  onNewCalculation: () => void;
}

export const ResultsScreen: React.FC<ResultsScreenProps> = ({
  lang,
  result,
  detailedAssets,
  deceasedGender,
  storageSupported,
  isSavedToHistory,
  onSaveToHistory,
  onEditInputs,
  onNewCalculation
}) => {
  const t = (key: string) => (translations[lang] as any)?.[key] || key;
  const isRtl = lang === 'ar';

  const formatShareType = (rawType: string): string => {
    switch (rawType) {
      case 'Fixed':
        return t('share_type_fixed');
      case 'Asabah':
        return t('share_type_asabah');
      case 'Fixed + Asabah':
        return t('share_type_fixed_asabah');
      case 'Fixed + Radd':
        return t('share_type_fixed_radd');
      case 'Excluded':
        return t('excluded');
      default:
        return rawType;
    }
  };

  const activeShares = result.shares.filter(s => s.type !== 'Excluded');
  const excludedShares = result.shares.filter(s => s.type === 'Excluded');

  const hasSeparatePhysicalAssets =
    detailedAssets.enabled || result.totalLand > 0 || result.totalGold > 0 || result.totalSilver > 0;

  return (
    <div className="space-y-5 pb-8">
      {/* Top Action Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <div>
          <p className="text-xs font-semibold text-[#B48A28] dark:text-[#D4AF37]">
            {deceasedGender === 'Male' ? t('male') : t('female')}
            <span aria-hidden="true"> · </span>
            <span>{t('step_results')}</span>
          </p>
          <h1 className="text-2xl font-extrabold tracking-tight" style={{ color: 'var(--text-main)' }}>
            {t('distribution_result')}
          </h1>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onEditInputs}
            className="min-h-[44px] px-3.5 py-2 rounded-xl app-card text-xs sm:text-sm font-semibold active-press flex items-center gap-1.5"
            style={{ color: 'var(--text-main)' }}
          >
            <ChevronIcon className="w-4 h-4" dir={isRtl ? 'right' : 'left'} />
            <span>{t('edit_inputs')}</span>
          </button>
          <button
            type="button"
            onClick={onNewCalculation}
            className="min-h-[44px] px-3.5 py-2 rounded-xl bg-[#065F46] text-white text-xs sm:text-sm font-bold active-press hover:bg-[#047857] transition-colors"
          >
            {t('new_calculation')}
          </button>
        </div>
      </div>

      {/* Inheritance Summary Hero + Separate Assets Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        <section className="lg:col-span-5 rounded-2xl bg-[#064E3B] text-white p-5 sm:p-6 flex flex-col justify-between gap-4 border border-[#C59B27]/30 shadow-sm">
          <div className="space-y-1">
            <p className="text-xs font-semibold text-emerald-100/80">{t('net_estate')}</p>
            <p className="text-3xl sm:text-4xl font-extrabold text-[#F5D67B] bdi-num tracking-tight">
              ₹{Math.round(result.netEstate).toLocaleString()}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-3 border-t border-white/15">
            <div>
              <p className="text-[11px] text-emerald-100/75 font-medium">{t('fixed_shares')}</p>
              <p className="text-lg font-bold text-white bdi-num">
                {(result.summary.fixedTotal * 100).toFixed(1)}%
              </p>
            </div>
            <div>
              <p className="text-[11px] text-emerald-100/75 font-medium">{t('residue_shares')}</p>
              <p className="text-lg font-bold text-white bdi-num">
                {(result.summary.residueTotal * 100).toFixed(1)}%
              </p>
            </div>
          </div>

          {storageSupported && (
            <button
              type="button"
              disabled={isSavedToHistory}
              onClick={onSaveToHistory}
              className={`min-h-[44px] w-full px-4 py-2.5 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-colors active-press ${
                isSavedToHistory
                  ? 'bg-white/15 text-emerald-100 cursor-default'
                  : 'bg-white text-[#064E3B] hover:bg-emerald-50'
              }`}
            >
              {isSavedToHistory && <CheckIcon className="w-4 h-4" />}
              <span>{isSavedToHistory ? t('saved_to_history') : t('save_to_history')}</span>
            </button>
          )}
        </section>

        {/* Separate Money and Land / Metals Summary Cards */}
        <section className="lg:col-span-7 grid grid-cols-2 gap-3">
          {/* Money / Cash Available */}
          <div className="app-card p-4 flex flex-col justify-between gap-2">
            <span className="text-xs font-semibold" style={{ color: 'var(--text-muted)' }}>
              {t('cash_available')}
            </span>
            <p className="text-xl sm:text-2xl font-extrabold text-[#065F46] dark:text-[#34D399] bdi-num">
              ₹{Math.round(result.distributableCash).toLocaleString()}
            </p>
          </div>

          {/* Land Available */}
          <div className="app-card p-4 flex flex-col justify-between gap-2">
            <span className="text-xs font-semibold" style={{ color: 'var(--text-muted)' }}>
              {t('land_available')}
            </span>
            {result.totalLand > 0 ? (
              <div>
                <p className="text-lg sm:text-xl font-extrabold text-[#065F46] dark:text-[#34D399] bdi-num">
                  {result.totalLand.toFixed(2)} {t(detailedAssets.land.unit)}
                </p>
                <p className="text-xs font-medium bdi-num" style={{ color: 'var(--text-muted)' }}>
                  ₹{Math.round(result.totalLandValue).toLocaleString()}
                </p>
              </div>
            ) : (
              <p className="text-sm font-semibold bdi-num" style={{ color: 'var(--text-muted)' }}>
                0
              </p>
            )}
          </div>

          {/* Gold Available */}
          {hasSeparatePhysicalAssets && (
            <div className="app-card p-4 flex flex-col justify-between gap-2">
              <span className="text-xs font-semibold" style={{ color: 'var(--text-muted)' }}>
                {t('gold_available')}
              </span>
              {result.totalGold > 0 ? (
                <div>
                  <p className="text-lg font-extrabold text-[#B48A28] dark:text-[#D4AF37] bdi-num">
                    {result.totalGold.toFixed(3)} {t(detailedAssets.gold.unit)}
                  </p>
                  <p className="text-xs font-medium bdi-num" style={{ color: 'var(--text-muted)' }}>
                    ₹{Math.round(result.totalGoldValue).toLocaleString()}
                  </p>
                </div>
              ) : (
                <p className="text-sm font-semibold bdi-num" style={{ color: 'var(--text-muted)' }}>
                  0
                </p>
              )}
            </div>
          )}

          {/* Silver Available */}
          {hasSeparatePhysicalAssets && (
            <div className="app-card p-4 flex flex-col justify-between gap-2">
              <span className="text-xs font-semibold" style={{ color: 'var(--text-muted)' }}>
                {t('silver_available')}
              </span>
              {result.totalSilver > 0 ? (
                <div>
                  <p className="text-lg font-extrabold bdi-num" style={{ color: 'var(--text-main)' }}>
                    {result.totalSilver.toFixed(3)} {t(detailedAssets.silver.unit)}
                  </p>
                  <p className="text-xs font-medium bdi-num" style={{ color: 'var(--text-muted)' }}>
                    ₹{Math.round(result.totalSilverValue).toLocaleString()}
                  </p>
                </div>
              ) : (
                <p className="text-sm font-semibold bdi-num" style={{ color: 'var(--text-muted)' }}>
                  0
                </p>
              )}
            </div>
          )}
        </section>
      </div>

      {/* Notices & Jurisprudence Explanations (Aul, Radd, Will Ceiling, Liabilities) */}
      {(result.summary.aulApplied || result.summary.raddApplied || result.warnings.length > 0) && (
        <section className="space-y-3" aria-label={t('rules_title')}>
          {result.summary.aulApplied && (
            <div className="app-card p-4 border-amber-500/40 bg-amber-50/70 dark:bg-amber-950/25 flex items-start gap-3">
              <InfoIcon className="w-5 h-5 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5" />
              <div className="space-y-1 text-xs sm:text-sm">
                <p className="font-bold text-amber-900 dark:text-amber-200">{t('aul_warning')}</p>
                <p className="text-amber-800/90 dark:text-amber-300/90 leading-relaxed">{t('aul_desc')}</p>
              </div>
            </div>
          )}

          {result.summary.raddApplied && (
            <div className="app-card p-4 border-emerald-600/30 bg-emerald-50/70 dark:bg-emerald-950/25 flex items-start gap-3">
              <InfoIcon className="w-5 h-5 text-[#065F46] dark:text-[#34D399] shrink-0 mt-0.5" />
              <div className="space-y-1 text-xs sm:text-sm">
                <p className="font-bold text-[#064E3B] dark:text-emerald-200">{t('radd_warning')}</p>
                <p className="text-emerald-900/90 dark:text-emerald-300/90 leading-relaxed">{t('radd_desc')}</p>
              </div>
            </div>
          )}

          {result.warnings.map((w, idx) => (
            <div
              key={idx}
              className="app-card p-4 border-amber-500/40 bg-amber-50/70 dark:bg-amber-950/25 flex items-start gap-3"
            >
              <AlertIcon className="w-5 h-5 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5" />
              <p className="text-xs sm:text-sm font-semibold text-amber-900 dark:text-amber-200 leading-relaxed">
                {t(w)}
              </p>
            </div>
          ))}
        </section>
      )}

      {/* Individual Heir Shares */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-base sm:text-lg font-bold" style={{ color: 'var(--text-main)' }}>
            {t('individual_shares')}
          </h2>
          <span className="text-xs font-semibold bdi-num" style={{ color: 'var(--text-muted)' }}>
            {activeShares.length}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {activeShares.map((s, idx) => (
            <article key={`${s.heirKey}-${idx}`} className="app-card p-5 flex flex-col justify-between gap-4">
              {/* Heir Header */}
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="text-lg font-extrabold leading-snug" style={{ color: 'var(--text-main)' }}>
                    {s.label}
                  </h3>
                  <div className="flex flex-wrap items-center gap-1.5 text-xs font-semibold mt-0.5">
                    <span className="text-[#065F46] dark:text-[#34D399]">{formatShareType(s.type)}</span>
                    <span aria-hidden="true" style={{ color: 'var(--text-muted)' }}>·</span>
                    <span className="bdi-num" style={{ color: 'var(--text-muted)' }}>
                      {s.symbol === 'Asabah' ? t('symbol_asabah') : s.symbol}
                    </span>
                    <span aria-hidden="true" style={{ color: 'var(--text-muted)' }}>·</span>
                    <span className="bdi-num" style={{ color: 'var(--text-muted)' }}>
                      {s.count} {s.count === 1 ? t('person') : t('persons')}
                    </span>
                  </div>
                </div>

                <div className="text-end shrink-0">
                  <p className="text-sm font-extrabold bdi-num" style={{ color: 'var(--text-main)' }}>
                    {s.fraction}
                  </p>
                  <p className="text-xs font-semibold text-[#B48A28] dark:text-[#D4AF37] bdi-num">
                    {s.percentage}
                  </p>
                </div>
              </div>

              {/* Total Monetary Share */}
              <div
                className="p-3.5 rounded-xl app-surface-subtle flex items-center justify-between gap-2"
              >
                <span className="text-xs font-semibold" style={{ color: 'var(--text-muted)' }}>
                  {t('total_value_each')}
                </span>
                <div className="text-end">
                  <p className="text-xl font-extrabold text-[#065F46] dark:text-[#34D399] bdi-num">
                    ₹{Math.round(s.amountEach).toLocaleString()}
                  </p>
                  {s.count > 1 && (
                    <p className="text-[11px] font-medium bdi-num" style={{ color: 'var(--text-muted)' }}>
                      {t('total_group_value')}: ₹{Math.round(s.amount).toLocaleString()}
                    </p>
                  )}
                </div>
              </div>

              {/* Separate Cash, Land, Gold, Silver Breakdown */}
              <div className="space-y-2 text-xs sm:text-sm pt-1">
                {result.distributableCash > 0 && (
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-medium" style={{ color: 'var(--text-muted)' }}>
                      {t('cash_each')}
                    </span>
                    <span className="font-bold bdi-num" style={{ color: 'var(--text-main)' }}>
                      ₹{Math.round(s.cashEach).toLocaleString()}
                    </span>
                  </div>
                )}

                {result.totalLand > 0 && s.landEach > 0 && (
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-medium" style={{ color: 'var(--text-muted)' }}>
                      {t('land_each')}
                    </span>
                    <span className="font-bold text-[#065F46] dark:text-[#34D399] bdi-num text-end">
                      {s.landEach.toFixed(3)} {t(detailedAssets.land.unit)}
                      <span className="font-medium text-xs ms-1.5" style={{ color: 'var(--text-muted)' }}>
                        (₹{Math.round(s.landValueEach).toLocaleString()})
                      </span>
                    </span>
                  </div>
                )}

                {result.totalGold > 0 && s.goldEach > 0 && (
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-medium" style={{ color: 'var(--text-muted)' }}>
                      {t('gold_each')}
                    </span>
                    <span className="font-bold text-[#B48A28] dark:text-[#D4AF37] bdi-num text-end">
                      {s.goldEach.toFixed(3)} {t(detailedAssets.gold.unit)}
                      <span className="font-medium text-xs ms-1.5" style={{ color: 'var(--text-muted)' }}>
                        (₹{Math.round(s.goldValueEach).toLocaleString()})
                      </span>
                    </span>
                  </div>
                )}

                {result.totalSilver > 0 && s.silverEach > 0 && (
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-medium" style={{ color: 'var(--text-muted)' }}>
                      {t('silver_each')}
                    </span>
                    <span className="font-bold bdi-num text-end" style={{ color: 'var(--text-main)' }}>
                      {s.silverEach.toFixed(3)} {t(detailedAssets.silver.unit)}
                      <span className="font-medium text-xs ms-1.5" style={{ color: 'var(--text-muted)' }}>
                        (₹{Math.round(s.silverValueEach).toLocaleString()})
                      </span>
                    </span>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Excluded Relatives (Hajb) Explanation & List */}
      {excludedShares.length > 0 && (
        <section className="app-card p-5 space-y-3">
          <div className="space-y-1">
            <h2 className="text-base font-bold" style={{ color: 'var(--text-main)' }}>
              {t('excluded_heirs_section')}
            </h2>
            <p className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              {t('hajb_applied_note')}
            </p>
          </div>

          <div className="divide-y" style={{ borderColor: 'var(--border-hairline)' }}>
            {excludedShares.map((s, idx) => (
              <div key={`${s.heirKey}-excl-${idx}`} className="py-2.5 flex items-center justify-between gap-2 text-sm">
                <span className="font-semibold" style={{ color: 'var(--text-main)' }}>
                  {s.label}
                  <span className="ms-2 text-xs font-normal bdi-num" style={{ color: 'var(--text-muted)' }}>
                    ({s.count})
                  </span>
                </span>
                <span className="text-xs font-semibold" style={{ color: 'var(--text-muted)' }}>
                  {t('excluded')}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
