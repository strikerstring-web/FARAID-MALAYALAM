import React from 'react';
import { HEIR_METADATA, Language, SavedCalculationRecord } from '../types';
import { translations } from '../translations';
import { AlertIcon, ChevronIcon, HistoryIcon, TrashIcon } from './Icons';

interface HistoryScreenProps {
  lang: Language;
  records: SavedCalculationRecord[];
  storageSupported: boolean;
  onOpenRecord: (record: SavedCalculationRecord) => void;
  onDeleteRecord: (id: string) => void;
  onClearAll: () => void;
  onStartNew: () => void;
}

export const HistoryScreen: React.FC<HistoryScreenProps> = ({
  lang,
  records,
  storageSupported,
  onOpenRecord,
  onDeleteRecord,
  onClearAll,
  onStartNew
}) => {
  const t = (key: string) => (translations[lang] as any)?.[key] || key;
  const isRtl = lang === 'ar';

  const getRecordGrossTotal = (record: SavedCalculationRecord): number => {
    const da = record.detailedAssets;
    if (da && da.enabled) {
      return (
        (da.otherCash || 0) +
        (da.land.area || 0) * (da.land.valuePerUnit || 0) +
        (da.gold.weight || 0) * (da.gold.ratePerUnit || 0) +
        (da.silver.weight || 0) * (da.silver.ratePerUnit || 0)
      );
    }
    return record.estate.totalAssets || 0;
  };

  const formatTimestamp = (iso: string): string => {
    try {
      const date = new Date(iso);
      return date.toLocaleString(lang === 'ar' ? 'ar-SA' : lang === 'ml' ? 'ml-IN' : lang === 'ta' ? 'ta-IN' : 'en-IN', {
        dateStyle: 'medium',
        timeStyle: 'short'
      });
    } catch {
      return iso;
    }
  };

  return (
    <div className="space-y-5 pb-6">
      <header className="flex items-start justify-between gap-3 pt-1">
        <div className="space-y-1">
          <h1 className="text-2xl font-extrabold tracking-tight" style={{ color: 'var(--text-main)' }}>
            {t('history_title')}
          </h1>
          <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
            {t('history_subtitle')}
          </p>
        </div>

        {storageSupported && records.length > 0 && (
          <button
            type="button"
            onClick={onClearAll}
            className="min-h-[44px] px-3.5 py-2 rounded-xl app-card text-xs font-bold text-rose-600 dark:text-rose-400 hover:border-rose-400/50 active-press shrink-0"
          >
            {t('clear_history')}
          </button>
        )}
      </header>

      {!storageSupported ? (
        <div className="app-card p-5 border-amber-500/40 bg-amber-50/70 dark:bg-amber-950/25 flex items-start gap-3">
          <AlertIcon className="w-5 h-5 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5" />
          <p className="text-sm font-medium text-amber-900 dark:text-amber-200 leading-relaxed">
            {t('history_storage_disabled')}
          </p>
        </div>
      ) : records.length === 0 ? (
        <div className="app-card p-8 text-center space-y-4">
          <div className="w-14 h-14 rounded-2xl bg-[#065F46]/10 dark:bg-[#10B981]/15 text-[#065F46] dark:text-[#34D399] flex items-center justify-center mx-auto">
            <HistoryIcon className="w-7 h-7" />
          </div>
          <div className="space-y-1.5 max-w-sm mx-auto">
            <h2 className="text-lg font-bold" style={{ color: 'var(--text-main)' }}>
              {t('history_empty_title')}
            </h2>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              {t('history_empty_desc')}
            </p>
          </div>
          <button
            type="button"
            onClick={onStartNew}
            className="min-h-[48px] px-6 py-3 rounded-xl bg-[#065F46] hover:bg-[#047857] text-white font-bold text-sm inline-flex items-center gap-2 active-press transition-colors"
          >
            <span>{t('start')}</span>
            <ChevronIcon className="w-4 h-4" dir={isRtl ? 'left' : 'right'} />
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {records.map(record => {
            const gross = getRecordGrossTotal(record);
            const heirSummary = record.heirs
              .map(h => `${HEIR_METADATA[h.type]?.[lang] || h.type} ×${h.count}`)
              .join(', ');

            return (
              <article key={record.id} className="app-card p-4 sm:p-5 space-y-3.5">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                      <span className="text-[#065F46] dark:text-[#34D399]">
                        {record.deceasedGender === 'Male' ? t('male') : t('female')}
                      </span>
                      <span aria-hidden="true" style={{ color: 'var(--text-muted)' }}>·</span>
                      <span className="bdi-num" style={{ color: 'var(--text-muted)' }}>
                        {formatTimestamp(record.createdAt)}
                      </span>
                    </div>
                    <p className="text-lg font-extrabold bdi-num" style={{ color: 'var(--text-main)' }}>
                      ₹{Math.round(gross).toLocaleString()}
                    </p>
                  </div>

                  <button
                    type="button"
                    aria-label={t('delete_record')}
                    onClick={() => onDeleteRecord(record.id)}
                    className="w-11 h-11 rounded-xl app-surface-subtle border flex items-center justify-center text-rose-600 dark:text-rose-400 hover:border-rose-400/50 active-press shrink-0"
                    style={{ borderColor: 'var(--border-hairline)' }}
                  >
                    <TrashIcon className="w-4 h-4" />
                  </button>
                </div>

                <p className="text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                  <span className="font-semibold" style={{ color: 'var(--text-main)' }}>
                    {t('selected_heirs_label')}:{' '}
                  </span>
                  {heirSummary}
                </p>

                <button
                  type="button"
                  onClick={() => onOpenRecord(record)}
                  className="w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-[#065F46]/10 dark:bg-[#10B981]/15 hover:bg-[#065F46]/15 text-[#065F46] dark:text-[#34D399] font-bold text-sm flex items-center justify-center gap-2 active-press transition-colors"
                >
                  <span>{t('view_result')}</span>
                  <ChevronIcon className="w-4 h-4" dir={isRtl ? 'left' : 'right'} />
                </button>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
