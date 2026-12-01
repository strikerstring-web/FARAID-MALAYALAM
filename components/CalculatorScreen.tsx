import React, { useMemo, useState } from 'react';
import {
  CalculationResult,
  CalculatorStage,
  DetailedAssets,
  DetailedWasiyyah,
  EstateData,
  HEIR_METADATA,
  HEIR_ORDER,
  Heir,
  HeirType,
  LandUnit,
  Language,
  MetalUnit
} from '../types';
import { translations } from '../translations';
import {
  AlertIcon,
  CheckIcon,
  ChevronIcon,
  MinusIcon,
  PlusIcon,
  SearchIcon
} from './Icons';
import { ResultsScreen } from './ResultsScreen';

interface CalculatorScreenProps {
  lang: Language;
  stage: CalculatorStage;
  onChangeStage: (stage: CalculatorStage) => void;
  deceasedGender: 'Male' | 'Female' | null;
  onSelectGender: (gender: 'Male' | 'Female') => void;
  heirs: Heir[];
  onUpdateHeirCount: (type: HeirType, delta: number) => void;
  estate: EstateData;
  onChangeEstate: (estate: EstateData) => void;
  detailedAssets: DetailedAssets;
  onChangeDetailedAssets: (assets: DetailedAssets) => void;
  detailedWill: DetailedWasiyyah;
  onChangeDetailedWill: (will: DetailedWasiyyah) => void;
  result: CalculationResult | null;
  uiError: string | null;
  onClearError: () => void;
  onCalculate: () => void;
  onReset: () => void;
  storageSupported: boolean;
  isSavedToHistory: boolean;
  onSaveToHistory: () => void;
}

type HeirGroup = 'all' | 'immediate' | 'ancestors' | 'siblings' | 'extended';

const HEIR_GROUPS: Record<Exclude<HeirGroup, 'all'>, string[]> = {
  immediate: ['Husband', 'Wives', 'Sons', 'Daughters', 'Grandsons', 'Granddaughters'],
  ancestors: ['Father', 'Mother', 'Grandfather', 'Paternal Grandmother', 'Maternal Grandmother'],
  siblings: [
    'Full Brothers',
    'Full Sisters',
    'Paternal Brothers',
    'Paternal Sisters',
    'Maternal Brothers',
    'Maternal Sisters'
  ],
  extended: [
    'Full Nephews',
    'Paternal Nephews',
    'Full Nephew’s Sons',
    'Paternal Nephew’s Sons',
    'Full Paternal Uncles',
    'Paternal Paternal Uncles',
    'Full Cousins',
    'Paternal Cousins',
    'Full Cousin’s Sons',
    'Paternal Cousin’s Sons',
    'Full Cousin’s Grandsons',
    'Paternal Cousin’s Grandsons'
  ]
};

const STAGE_ORDER: CalculatorStage[] = [
  'deceased',
  'heirs',
  'review',
  'estate',
  'calculate',
  'results'
];

export const CalculatorScreen: React.FC<CalculatorScreenProps> = ({
  lang,
  stage,
  onChangeStage,
  deceasedGender,
  onSelectGender,
  heirs,
  onUpdateHeirCount,
  estate,
  onChangeEstate,
  detailedAssets,
  onChangeDetailedAssets,
  detailedWill,
  onChangeDetailedWill,
  result,
  uiError,
  onClearError,
  onCalculate,
  onReset,
  storageSupported,
  isSavedToHistory,
  onSaveToHistory
}) => {
  const [heirSearch, setHeirSearch] = useState('');
  const [heirGroup, setHeirGroup] = useState<HeirGroup>('all');

  const t = (key: string) => (translations[lang] as any)?.[key] || key;
  const isRtl = lang === 'ar';

  const stageIndex = STAGE_ORDER.indexOf(stage);
  const totalHeirsCount = heirs.reduce((sum, h) => sum + h.count, 0);

  const cashVal = detailedAssets.enabled ? detailedAssets.otherCash || 0 : estate.totalAssets || 0;
  const landVal = detailedAssets.enabled
    ? (detailedAssets.land.area || 0) * (detailedAssets.land.valuePerUnit || 0)
    : 0;
  const goldVal = detailedAssets.enabled
    ? (detailedAssets.gold.weight || 0) * (detailedAssets.gold.ratePerUnit || 0)
    : 0;
  const silverVal = detailedAssets.enabled
    ? (detailedAssets.silver.weight || 0) * (detailedAssets.silver.ratePerUnit || 0)
    : 0;
  const grossTotal = cashVal + landVal + goldVal + silverVal;
  const liabilitiesTotal = (estate.debts || 0) + (estate.funeral || 0);

  const proposedWillValue = detailedAssets.enabled
    ? (detailedWill.cash || 0) +
      (detailedWill.landArea || 0) * (detailedAssets.land.valuePerUnit || 0) +
      (detailedWill.goldWeight || 0) * (detailedAssets.gold.ratePerUnit || 0) +
      (detailedWill.silverWeight || 0) * (detailedAssets.silver.ratePerUnit || 0)
    : estate.will || 0;

  const getHeirCount = (type: HeirType) => heirs.find(h => h.type === type)?.count || 0;

  const filteredHeirKeys = useMemo(() => {
    const query = heirSearch.trim().toLowerCase();
    return HEIR_ORDER.filter(type => {
      if (type === 'Husband' && deceasedGender === 'Male') return false;
      if (type === 'Wives' && deceasedGender === 'Female') return false;

      if (heirGroup !== 'all' && !HEIR_GROUPS[heirGroup].includes(type)) {
        return false;
      }

      if (!query) return true;
      const meta = HEIR_METADATA[type];
      return (
        meta.en.toLowerCase().includes(query) ||
        meta.ml.toLowerCase().includes(query) ||
        meta.ta.toLowerCase().includes(query) ||
        meta.ar.toLowerCase().includes(query)
      );
    });
  }, [deceasedGender, heirGroup, heirSearch]);

  const canNavigateToStage = (target: CalculatorStage): boolean => {
    if (target === 'deceased') return true;
    if (!deceasedGender) return false;
    if (target === 'heirs' || target === 'review') return true;
    if (target === 'estate' || target === 'calculate') return heirs.length > 0;
    if (target === 'results') return result !== null;
    return false;
  };

  const handleStepClick = (target: CalculatorStage) => {
    if (!canNavigateToStage(target)) return;
    onClearError();
    onChangeStage(target);
  };

  const parseNonNegative = (val: string): number => {
    if (!val) return 0;
    const parsed = Number(val);
    if (Number.isNaN(parsed) || parsed < 0) return 0;
    return parsed;
  };

  const stageLabels: Record<CalculatorStage, string> = {
    deceased: t('step_deceased'),
    heirs: t('step_heirs'),
    review: t('step_review'),
    estate: t('step_estate'),
    calculate: t('step_calculate'),
    results: t('step_results')
  };

  // Compact 6-stage progress stepper (shown above all calculator stages)
  const renderStepper = () => (
    <div className="app-card p-3 sm:p-4 space-y-3">
      <div className="flex items-center justify-between gap-2 text-xs">
        <span className="font-bold text-[#065F46] dark:text-[#34D399]">
          {stageLabels[stage]}
        </span>
        <span className="font-semibold bdi-num" style={{ color: 'var(--text-muted)' }}>
          {stageIndex + 1} / {STAGE_ORDER.length}
        </span>
      </div>

      <div className="grid grid-cols-6 gap-1.5" role="tablist" aria-label="Calculator Steps">
        {STAGE_ORDER.map((s, idx) => {
          const isCurrent = s === stage;
          const isDone = idx < stageIndex;
          const reachable = canNavigateToStage(s);
          return (
            <button
              key={s}
              type="button"
              disabled={!reachable}
              onClick={() => handleStepClick(s)}
              aria-selected={isCurrent}
              className="group flex flex-col items-center gap-1.5 py-1 disabled:opacity-40 focus:outline-none"
            >
              <div
                className={`w-full h-1.5 rounded-full transition-colors ${
                  isCurrent
                    ? 'bg-[#065F46] dark:bg-[#10B981]'
                    : isDone
                    ? 'bg-[#B48A28] dark:bg-[#D4AF37]'
                    : 'bg-black/10 dark:bg-white/15'
                }`}
              />
              <span
                className={`text-[10px] sm:text-xs font-semibold truncate max-w-full ${
                  isCurrent
                    ? 'text-[#065F46] dark:text-[#34D399]'
                    : ''
                }`}
                style={!isCurrent ? { color: 'var(--text-muted)' } : undefined}
              >
                {stageLabels[s]}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );

  // Stage 6: Results Screen
  if (stage === 'results' && result) {
    return (
      <div className="space-y-4">
        {renderStepper()}
        <ResultsScreen
          lang={lang}
          result={result}
          detailedAssets={detailedAssets}
          deceasedGender={deceasedGender}
          storageSupported={storageSupported}
          isSavedToHistory={isSavedToHistory}
          onSaveToHistory={onSaveToHistory}
          onEditInputs={() => {
            onClearError();
            onChangeStage('calculate');
          }}
          onNewCalculation={onReset}
        />
      </div>
    );
  }

  return (
    <div className="space-y-5 pb-6">
      {renderStepper()}

      {/* STAGE 1: DECEASED INFORMATION */}
      {stage === 'deceased' && (
        <section className="space-y-5">
          <div className="flex items-start justify-between gap-3">
            <div className="space-y-1">
              <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight" style={{ color: 'var(--text-main)' }}>
                {t('deceased_person')}
              </h1>
              <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
                {t('select_gender')}
              </p>
            </div>
            {(deceasedGender || heirs.length > 0 || grossTotal > 0) && (
              <button
                type="button"
                onClick={onReset}
                className="min-h-[44px] px-3 text-xs font-semibold rounded-xl app-card hover:border-rose-400/50 text-rose-600 dark:text-rose-400 active-press shrink-0"
              >
                {t('clear_all')}
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {(['Male', 'Female'] as const).map(gender => {
              const selected = deceasedGender === gender;
              return (
                <button
                  key={gender}
                  type="button"
                  onClick={() => {
                    onClearError();
                    onSelectGender(gender);
                  }}
                  aria-pressed={selected}
                  className={`app-card p-5 sm:p-6 text-start flex items-center justify-between gap-4 min-h-[84px] transition-all active-press ${
                    selected
                      ? 'border-[#065F46] dark:border-[#10B981] bg-[#065F46]/5 dark:bg-[#10B981]/10 ring-1 ring-[#065F46] dark:ring-[#10B981]'
                      : 'hover:border-[#065F46]/40'
                  }`}
                >
                  <div className="space-y-1">
                    <p className="text-lg font-extrabold" style={{ color: 'var(--text-main)' }}>
                      {gender === 'Male' ? t('male') : t('female')}
                    </p>
                    <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                      {gender === 'Male' ? HEIR_METADATA['Wives'][lang] : HEIR_METADATA['Husband'][lang]}
                    </p>
                  </div>

                  <div
                    className={`w-7 h-7 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${
                      selected
                        ? 'bg-[#065F46] border-[#065F46] dark:bg-[#10B981] dark:border-[#10B981] text-white'
                        : 'border-black/20 dark:border-white/25'
                    }`}
                  >
                    {selected && <CheckIcon className="w-4 h-4" />}
                  </div>
                </button>
              );
            })}
          </div>

          <p className="text-xs leading-relaxed px-1" style={{ color: 'var(--text-muted)' }}>
            {t('deceased_info_desc')}
          </p>

          <div className="pt-2 flex justify-end">
            <button
              type="button"
              disabled={!deceasedGender}
              onClick={() => {
                onClearError();
                onChangeStage('heirs');
              }}
              className="w-full sm:w-auto min-h-[48px] px-7 py-3 rounded-xl bg-[#065F46] hover:bg-[#047857] text-white font-bold text-base flex items-center justify-center gap-2 active-press transition-colors disabled:opacity-40"
            >
              <span>{t('continue')}</span>
              <ChevronIcon className="w-4 h-4" dir={isRtl ? 'left' : 'right'} />
            </button>
          </div>
        </section>
      )}

      {/* STAGE 2: SELECT AVAILABLE HEIRS (ALL 29 RELATIVES) */}
      {stage === 'heirs' && (
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight" style={{ color: 'var(--text-main)' }}>
                {t('heirs')}
              </h1>
              <p className="text-xs sm:text-sm" style={{ color: 'var(--text-muted)' }}>
                {t('enter_count')}
              </p>
            </div>
            <div className="text-xs font-bold text-[#065F46] dark:text-[#34D399] bdi-num">
              {t('selected_heirs_count')}: {totalHeirsCount}
            </div>
          </div>

          {/* Search Bar */}
          <div className="relative">
            <SearchIcon
              className={`w-4 h-4 absolute top-1/2 -translate-y-1/2 ${
                isRtl ? 'right-3.5' : 'left-3.5'
              } text-[#5E6B66] dark:text-[#9BA8A3] pointer-events-none`}
            />
            <input
              type="search"
              value={heirSearch}
              onChange={e => setHeirSearch(e.target.value)}
              placeholder={t('search_heirs')}
              aria-label={t('search_heirs')}
              className={`w-full min-h-[44px] py-2.5 app-card text-sm font-medium outline-none focus:border-[#065F46] dark:focus:border-[#10B981] ${
                isRtl ? 'pr-10 pl-3.5' : 'pl-10 pr-3.5'
              }`}
              style={{ color: 'var(--text-main)' }}
            />
          </div>

          {/* Category Filter Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 hide-scrollbar">
            {(
              [
                { id: 'all', labelKey: 'all_categories' },
                { id: 'immediate', labelKey: 'group_immediate' },
                { id: 'ancestors', labelKey: 'group_ancestors' },
                { id: 'siblings', labelKey: 'group_siblings' },
                { id: 'extended', labelKey: 'group_extended' }
              ] as const
            ).map(cat => {
              const active = heirGroup === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setHeirGroup(cat.id)}
                  className={`min-h-[40px] px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-colors shrink-0 ${
                    active
                      ? 'bg-[#065F46] text-white'
                      : 'app-card hover:border-[#065F46]/40'
                  }`}
                  style={!active ? { color: 'var(--text-muted)' } : undefined}
                >
                  {t(cat.labelKey)}
                </button>
              );
            })}
          </div>

          {/* Relatives List */}
          <div className="app-card divide-y overflow-hidden" style={{ borderColor: 'var(--border-hairline)' }}>
            {filteredHeirKeys.map(type => {
              const meta = HEIR_METADATA[type];
              const count = getHeirCount(type as HeirType);
              const atMax = Boolean(meta.max && count >= meta.max);

              return (
                <div
                  key={type}
                  className={`flex items-center justify-between gap-3 px-4 py-3 transition-colors ${
                    count > 0 ? 'bg-[#065F46]/[0.04] dark:bg-[#10B981]/[0.07]' : ''
                  }`}
                >
                  <div className="min-w-0 flex-1">
                    <p className="text-sm sm:text-base font-bold leading-snug" style={{ color: 'var(--text-main)' }}>
                      {meta[lang]}
                    </p>
                    <div className="flex items-center gap-2 text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
                      {lang !== 'en' && <span className="truncate">{meta.en}</span>}
                      {meta.max && (
                        <span className="text-[#B48A28] dark:text-[#D4AF37] font-semibold bdi-num">
                          {t('max_label')}: {meta.max}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      aria-label={`Decrease ${meta[lang]}`}
                      disabled={count === 0}
                      onClick={() => {
                        onClearError();
                        onUpdateHeirCount(type as HeirType, -1);
                      }}
                      className="w-11 h-11 rounded-xl app-surface-subtle border flex items-center justify-center active-press disabled:opacity-30 transition-colors"
                      style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-main)' }}
                    >
                      <MinusIcon className="w-4 h-4" />
                    </button>

                    <span
                      className={`w-8 text-center text-base font-extrabold bdi-num ${
                        count > 0 ? 'text-[#065F46] dark:text-[#34D399]' : ''
                      }`}
                      style={count === 0 ? { color: 'var(--text-muted)' } : undefined}
                    >
                      {count}
                    </span>

                    <button
                      type="button"
                      aria-label={`Increase ${meta[lang]}`}
                      disabled={atMax}
                      onClick={() => {
                        onClearError();
                        onUpdateHeirCount(type as HeirType, 1);
                      }}
                      className="w-11 h-11 rounded-xl bg-[#065F46] hover:bg-[#047857] text-white flex items-center justify-center active-press disabled:opacity-30 transition-colors"
                    >
                      <PlusIcon className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Step Actions */}
          <div className="flex items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => onChangeStage('deceased')}
              className="min-h-[48px] px-5 py-3 rounded-xl app-card font-bold text-sm flex items-center justify-center gap-1.5 active-press"
              style={{ color: 'var(--text-main)' }}
            >
              <ChevronIcon className="w-4 h-4" dir={isRtl ? 'right' : 'left'} />
              <span>{t('back')}</span>
            </button>

            <button
              type="button"
              disabled={heirs.length === 0}
              onClick={() => {
                onClearError();
                onChangeStage('review');
              }}
              className="flex-1 min-h-[48px] px-6 py-3 rounded-xl bg-[#065F46] hover:bg-[#047857] text-white font-bold text-base flex items-center justify-center gap-2 active-press transition-colors disabled:opacity-40"
            >
              <span>{t('continue')}</span>
              <ChevronIcon className="w-4 h-4" dir={isRtl ? 'left' : 'right'} />
            </button>
          </div>
        </section>
      )}

      {/* STAGE 3: REVIEW SELECTED HEIRS */}
      {stage === 'review' && (
        <section className="space-y-5">
          <div className="flex items-start justify-between gap-3">
            <div className="space-y-1">
              <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight" style={{ color: 'var(--text-main)' }}>
                {t('review_heirs_title')}
              </h1>
              <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
                {t('review_heirs_desc')}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onChangeStage('heirs')}
              className="min-h-[44px] px-3.5 py-2 rounded-xl app-card text-xs sm:text-sm font-bold text-[#065F46] dark:text-[#34D399] active-press shrink-0"
            >
              {t('edit_heirs')}
            </button>
          </div>

          {heirs.length === 0 ? (
            <div className="app-card p-6 text-center space-y-4">
              <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
                {t('no_heirs_selected_yet')}
              </p>
              <button
                type="button"
                onClick={() => onChangeStage('heirs')}
                className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#065F46] text-white text-sm font-bold active-press"
              >
                {t('edit_heirs')}
              </button>
            </div>
          ) : (
            <div className="app-card divide-y overflow-hidden" style={{ borderColor: 'var(--border-hairline)' }}>
              {heirs.map(h => {
                const meta = HEIR_METADATA[h.type as string];
                const atMax = Boolean(meta?.max && h.count >= meta.max);
                return (
                  <div key={h.type} className="flex items-center justify-between gap-3 px-4 py-3.5">
                    <div className="min-w-0">
                      <p className="font-bold text-base truncate" style={{ color: 'var(--text-main)' }}>
                        {meta ? meta[lang] : h.type}
                      </p>
                      <p className="text-xs bdi-num" style={{ color: 'var(--text-muted)' }}>
                        {h.count} {h.count === 1 ? t('person') : t('persons')}
                      </p>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        aria-label={`Decrease ${meta?.[lang] || h.type}`}
                        onClick={() => onUpdateHeirCount(h.type, -1)}
                        className="w-11 h-11 rounded-xl app-surface-subtle border flex items-center justify-center active-press"
                        style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-main)' }}
                      >
                        <MinusIcon className="w-4 h-4" />
                      </button>
                      <span className="w-8 text-center font-extrabold text-base text-[#065F46] dark:text-[#34D399] bdi-num">
                        {h.count}
                      </span>
                      <button
                        type="button"
                        aria-label={`Increase ${meta?.[lang] || h.type}`}
                        disabled={atMax}
                        onClick={() => onUpdateHeirCount(h.type, 1)}
                        className="w-11 h-11 rounded-xl bg-[#065F46] text-white flex items-center justify-center active-press disabled:opacity-30"
                      >
                        <PlusIcon className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          <div className="flex items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => onChangeStage('heirs')}
              className="min-h-[48px] px-5 py-3 rounded-xl app-card font-bold text-sm flex items-center justify-center gap-1.5 active-press"
              style={{ color: 'var(--text-main)' }}
            >
              <ChevronIcon className="w-4 h-4" dir={isRtl ? 'right' : 'left'} />
              <span>{t('back')}</span>
            </button>

            <button
              type="button"
              disabled={heirs.length === 0}
              onClick={() => {
                onClearError();
                onChangeStage('estate');
              }}
              className="flex-1 min-h-[48px] px-6 py-3 rounded-xl bg-[#065F46] hover:bg-[#047857] text-white font-bold text-base flex items-center justify-center gap-2 active-press transition-colors disabled:opacity-40"
            >
              <span>{t('continue')}</span>
              <ChevronIcon className="w-4 h-4" dir={isRtl ? 'left' : 'right'} />
            </button>
          </div>
        </section>
      )}

      {/* STAGE 4: ESTATE INFORMATION */}
      {stage === 'estate' && (
        <section className="space-y-4">
          <div className="space-y-1">
            <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight" style={{ color: 'var(--text-main)' }}>
              {t('estate_info')}
            </h1>
            <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
              {t('estate_subtitle')}
            </p>
          </div>

          {/* Mode Toggle: Simple Cash vs Detailed (Land, Gold, Silver, Cash) */}
          <div className="app-card p-1.5 grid grid-cols-2 gap-1.5" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={!detailedAssets.enabled}
              onClick={() => onChangeDetailedAssets({ ...detailedAssets, enabled: false })}
              className={`min-h-[44px] px-3 py-2 rounded-xl text-xs sm:text-sm font-bold transition-colors ${
                !detailedAssets.enabled
                  ? 'bg-[#065F46] text-white shadow-sm'
                  : 'hover:bg-black/5 dark:hover:bg-white/5'
              }`}
              style={detailedAssets.enabled ? { color: 'var(--text-muted)' } : undefined}
            >
              {t('simple_assets')}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={detailedAssets.enabled}
              onClick={() => onChangeDetailedAssets({ ...detailedAssets, enabled: true })}
              className={`min-h-[44px] px-3 py-2 rounded-xl text-xs sm:text-sm font-bold transition-colors ${
                detailedAssets.enabled
                  ? 'bg-[#065F46] text-white shadow-sm'
                  : 'hover:bg-black/5 dark:hover:bg-white/5'
              }`}
              style={!detailedAssets.enabled ? { color: 'var(--text-muted)' } : undefined}
            >
              {t('advanced_assets')}
            </button>
          </div>

          {/* Live Total Asset Summary Banner */}
          <div className="rounded-2xl bg-[#064E3B] text-white p-4 sm:p-5 flex items-center justify-between gap-3 border border-[#C59B27]/30">
            <div className="space-y-0.5">
              <p className="text-xs font-semibold text-emerald-100/80">{t('total_gross_assets')}</p>
              <p className="text-2xl sm:text-3xl font-extrabold text-[#F5D67B] bdi-num">
                ₹{Math.round(grossTotal).toLocaleString()}
              </p>
            </div>
            {liabilitiesTotal > 0 && (
              <div className="text-end">
                <p className="text-[11px] text-emerald-100/75">{t('total_liabilities')}</p>
                <p className="text-sm font-bold text-amber-200 bdi-num">
                  -₹{Math.round(liabilitiesTotal).toLocaleString()}
                </p>
              </div>
            )}
          </div>

          {!detailedAssets.enabled ? (
            <div className="app-card p-4 sm:p-5 space-y-2">
              <label htmlFor="simple-total-assets" className="text-xs font-bold block" style={{ color: 'var(--text-muted)' }}>
                {t('total_assets')} (₹)
              </label>
              <div className="relative flex items-center">
                <span
                  className={`absolute ${isRtl ? 'right-3.5' : 'left-3.5'} text-lg font-bold pointer-events-none`}
                  style={{ color: 'var(--text-muted)' }}
                >
                  ₹
                </span>
                <input
                  id="simple-total-assets"
                  type="number"
                  min={0}
                  inputMode="numeric"
                  placeholder="0"
                  value={estate.totalAssets || ''}
                  onChange={e => onChangeEstate({ ...estate, totalAssets: parseNonNegative(e.target.value) })}
                  className={`w-full min-h-[48px] py-2.5 rounded-xl app-surface-subtle border text-xl font-extrabold bdi-num outline-none focus:border-[#065F46] ${
                    isRtl ? 'pr-9 pl-3.5' : 'pl-9 pr-3.5'
                  }`}
                  style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-main)' }}
                />
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Land Details */}
              <div className="app-card p-4 sm:p-5 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-sm font-bold text-[#065F46] dark:text-[#34D399]">
                    {t('land_details')}
                  </h2>
                  <select
                    aria-label="Land Unit"
                    value={detailedAssets.land.unit}
                    onChange={e =>
                      onChangeDetailedAssets({
                        ...detailedAssets,
                        land: { ...detailedAssets.land, unit: e.target.value as LandUnit }
                      })
                    }
                    className="min-h-[40px] px-3 py-1.5 rounded-xl app-surface-subtle border text-xs font-bold outline-none"
                    style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-main)' }}
                  >
                    <option value="cent">{t('cent')}</option>
                    <option value="acre">{t('acre')}</option>
                    <option value="sqft">{t('sqft')}</option>
                    <option value="sqm">{t('sqm')}</option>
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold block" style={{ color: 'var(--text-muted)' }}>
                      {t('land_area')}
                    </label>
                    <input
                      type="number"
                      min={0}
                      step="any"
                      inputMode="decimal"
                      placeholder="0"
                      value={detailedAssets.land.area || ''}
                      onChange={e =>
                        onChangeDetailedAssets({
                          ...detailedAssets,
                          land: { ...detailedAssets.land, area: parseNonNegative(e.target.value) }
                        })
                      }
                      className="w-full min-h-[44px] px-3 py-2 rounded-xl app-surface-subtle border text-base font-bold bdi-num outline-none focus:border-[#065F46]"
                      style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-main)' }}
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold block" style={{ color: 'var(--text-muted)' }}>
                      {t('value_per_unit')} (₹)
                    </label>
                    <input
                      type="number"
                      min={0}
                      inputMode="numeric"
                      placeholder="0"
                      value={detailedAssets.land.valuePerUnit || ''}
                      onChange={e =>
                        onChangeDetailedAssets({
                          ...detailedAssets,
                          land: { ...detailedAssets.land, valuePerUnit: parseNonNegative(e.target.value) }
                        })
                      }
                      className="w-full min-h-[44px] px-3 py-2 rounded-xl app-surface-subtle border text-base font-bold bdi-num outline-none focus:border-[#065F46]"
                      style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-main)' }}
                    />
                  </div>
                </div>
                {landVal > 0 && (
                  <p className="text-xs font-semibold text-end text-[#065F46] dark:text-[#34D399] bdi-num">
                    {t('total_value')}: ₹{Math.round(landVal).toLocaleString()}
                  </p>
                )}
              </div>

              {/* Gold Details */}
              <div className="app-card p-4 sm:p-5 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-sm font-bold text-[#B48A28] dark:text-[#D4AF37]">
                    {t('gold_details')}
                  </h2>
                  <select
                    aria-label="Gold Unit"
                    value={detailedAssets.gold.unit}
                    onChange={e =>
                      onChangeDetailedAssets({
                        ...detailedAssets,
                        gold: { ...detailedAssets.gold, unit: e.target.value as MetalUnit }
                      })
                    }
                    className="min-h-[40px] px-3 py-1.5 rounded-xl app-surface-subtle border text-xs font-bold outline-none"
                    style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-main)' }}
                  >
                    <option value="gram">{t('gram')}</option>
                    <option value="tola">{t('tola')}</option>
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold block" style={{ color: 'var(--text-muted)' }}>
                      {t('quantity')}
                    </label>
                    <input
                      type="number"
                      min={0}
                      step="any"
                      inputMode="decimal"
                      placeholder="0"
                      value={detailedAssets.gold.weight || ''}
                      onChange={e =>
                        onChangeDetailedAssets({
                          ...detailedAssets,
                          gold: { ...detailedAssets.gold, weight: parseNonNegative(e.target.value) }
                        })
                      }
                      className="w-full min-h-[44px] px-3 py-2 rounded-xl app-surface-subtle border text-base font-bold bdi-num outline-none focus:border-[#065F46]"
                      style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-main)' }}
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold block" style={{ color: 'var(--text-muted)' }}>
                      {t('gold_rate')} (₹)
                    </label>
                    <input
                      type="number"
                      min={0}
                      inputMode="numeric"
                      placeholder="0"
                      value={detailedAssets.gold.ratePerUnit || ''}
                      onChange={e =>
                        onChangeDetailedAssets({
                          ...detailedAssets,
                          gold: { ...detailedAssets.gold, ratePerUnit: parseNonNegative(e.target.value) }
                        })
                      }
                      className="w-full min-h-[44px] px-3 py-2 rounded-xl app-surface-subtle border text-base font-bold bdi-num outline-none focus:border-[#065F46]"
                      style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-main)' }}
                    />
                  </div>
                </div>
                {goldVal > 0 && (
                  <p className="text-xs font-semibold text-end text-[#B48A28] dark:text-[#D4AF37] bdi-num">
                    {t('total_value')}: ₹{Math.round(goldVal).toLocaleString()}
                  </p>
                )}
              </div>

              {/* Silver Details */}
              <div className="app-card p-4 sm:p-5 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-sm font-bold" style={{ color: 'var(--text-main)' }}>
                    {t('silver_details')}
                  </h2>
                  <select
                    aria-label="Silver Unit"
                    value={detailedAssets.silver.unit}
                    onChange={e =>
                      onChangeDetailedAssets({
                        ...detailedAssets,
                        silver: { ...detailedAssets.silver, unit: e.target.value as MetalUnit }
                      })
                    }
                    className="min-h-[40px] px-3 py-1.5 rounded-xl app-surface-subtle border text-xs font-bold outline-none"
                    style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-main)' }}
                  >
                    <option value="gram">{t('gram')}</option>
                    <option value="tola">{t('tola')}</option>
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold block" style={{ color: 'var(--text-muted)' }}>
                      {t('quantity')}
                    </label>
                    <input
                      type="number"
                      min={0}
                      step="any"
                      inputMode="decimal"
                      placeholder="0"
                      value={detailedAssets.silver.weight || ''}
                      onChange={e =>
                        onChangeDetailedAssets({
                          ...detailedAssets,
                          silver: { ...detailedAssets.silver, weight: parseNonNegative(e.target.value) }
                        })
                      }
                      className="w-full min-h-[44px] px-3 py-2 rounded-xl app-surface-subtle border text-base font-bold bdi-num outline-none focus:border-[#065F46]"
                      style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-main)' }}
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold block" style={{ color: 'var(--text-muted)' }}>
                      {t('silver_rate')} (₹)
                    </label>
                    <input
                      type="number"
                      min={0}
                      inputMode="numeric"
                      placeholder="0"
                      value={detailedAssets.silver.ratePerUnit || ''}
                      onChange={e =>
                        onChangeDetailedAssets({
                          ...detailedAssets,
                          silver: { ...detailedAssets.silver, ratePerUnit: parseNonNegative(e.target.value) }
                        })
                      }
                      className="w-full min-h-[44px] px-3 py-2 rounded-xl app-surface-subtle border text-base font-bold bdi-num outline-none focus:border-[#065F46]"
                      style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-main)' }}
                    />
                  </div>
                </div>
                {silverVal > 0 && (
                  <p className="text-xs font-semibold text-end bdi-num" style={{ color: 'var(--text-muted)' }}>
                    {t('total_value')}: ₹{Math.round(silverVal).toLocaleString()}
                  </p>
                )}
              </div>

              {/* Liquid Bank / Cash Balance */}
              <div className="app-card p-4 sm:p-5 space-y-2">
                <label htmlFor="detailed-other-cash" className="text-xs font-bold block" style={{ color: 'var(--text-muted)' }}>
                  {t('other_cash')} (₹)
                </label>
                <div className="relative flex items-center">
                  <span
                    className={`absolute ${isRtl ? 'right-3.5' : 'left-3.5'} text-lg font-bold pointer-events-none`}
                    style={{ color: 'var(--text-muted)' }}
                  >
                    ₹
                  </span>
                  <input
                    id="detailed-other-cash"
                    type="number"
                    min={0}
                    inputMode="numeric"
                    placeholder="0"
                    value={detailedAssets.otherCash || ''}
                    onChange={e =>
                      onChangeDetailedAssets({
                        ...detailedAssets,
                        otherCash: parseNonNegative(e.target.value)
                      })
                    }
                    className={`w-full min-h-[48px] py-2.5 rounded-xl app-surface-subtle border text-lg font-bold bdi-num outline-none focus:border-[#065F46] ${
                      isRtl ? 'pr-9 pl-3.5' : 'pl-9 pr-3.5'
                    }`}
                    style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-main)' }}
                  />
                </div>
              </div>

              {/* Detailed Wasiyyah */}
              <div className="app-card p-4 sm:p-5 space-y-3">
                <h2 className="text-sm font-bold text-[#B48A28] dark:text-[#D4AF37]">
                  {t('will_wasiyyah')}
                </h2>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold block" style={{ color: 'var(--text-muted)' }}>
                      {t('wasiyyah_cash')} (₹)
                    </label>
                    <input
                      type="number"
                      min={0}
                      inputMode="numeric"
                      placeholder="0"
                      value={detailedWill.cash || ''}
                      onChange={e => onChangeDetailedWill({ ...detailedWill, cash: parseNonNegative(e.target.value) })}
                      className="w-full min-h-[44px] px-3 py-2 rounded-xl app-surface-subtle border text-sm font-bold bdi-num outline-none focus:border-[#065F46]"
                      style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-main)' }}
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold block" style={{ color: 'var(--text-muted)' }}>
                      {t('wasiyyah_land')} ({t(detailedAssets.land.unit)})
                    </label>
                    <input
                      type="number"
                      min={0}
                      step="any"
                      inputMode="decimal"
                      placeholder="0"
                      value={detailedWill.landArea || ''}
                      onChange={e =>
                        onChangeDetailedWill({ ...detailedWill, landArea: parseNonNegative(e.target.value) })
                      }
                      className="w-full min-h-[44px] px-3 py-2 rounded-xl app-surface-subtle border text-sm font-bold bdi-num outline-none focus:border-[#065F46]"
                      style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-main)' }}
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold block" style={{ color: 'var(--text-muted)' }}>
                      {t('wasiyyah_gold')} ({t(detailedAssets.gold.unit)})
                    </label>
                    <input
                      type="number"
                      min={0}
                      step="any"
                      inputMode="decimal"
                      placeholder="0"
                      value={detailedWill.goldWeight || ''}
                      onChange={e =>
                        onChangeDetailedWill({ ...detailedWill, goldWeight: parseNonNegative(e.target.value) })
                      }
                      className="w-full min-h-[44px] px-3 py-2 rounded-xl app-surface-subtle border text-sm font-bold bdi-num outline-none focus:border-[#065F46]"
                      style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-main)' }}
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold block" style={{ color: 'var(--text-muted)' }}>
                      {t('wasiyyah_silver')} ({t(detailedAssets.silver.unit)})
                    </label>
                    <input
                      type="number"
                      min={0}
                      step="any"
                      inputMode="decimal"
                      placeholder="0"
                      value={detailedWill.silverWeight || ''}
                      onChange={e =>
                        onChangeDetailedWill({ ...detailedWill, silverWeight: parseNonNegative(e.target.value) })
                      }
                      className="w-full min-h-[44px] px-3 py-2 rounded-xl app-surface-subtle border text-sm font-bold bdi-num outline-none focus:border-[#065F46]"
                      style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-main)' }}
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Liabilities: Debts, Funeral, Simple Will */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className="app-card p-4 space-y-2">
              <label htmlFor="estate-debts" className="text-xs font-bold block" style={{ color: 'var(--text-muted)' }}>
                {t('debts')} (₹)
              </label>
              <input
                id="estate-debts"
                type="number"
                min={0}
                inputMode="numeric"
                placeholder="0"
                value={estate.debts || ''}
                onChange={e => onChangeEstate({ ...estate, debts: parseNonNegative(e.target.value) })}
                className="w-full min-h-[44px] px-3 py-2 rounded-xl app-surface-subtle border text-base font-bold bdi-num outline-none focus:border-[#065F46]"
                style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-main)' }}
              />
            </div>

            <div className="app-card p-4 space-y-2">
              <label htmlFor="estate-funeral" className="text-xs font-bold block" style={{ color: 'var(--text-muted)' }}>
                {t('funeral_expenses')} (₹)
              </label>
              <input
                id="estate-funeral"
                type="number"
                min={0}
                inputMode="numeric"
                placeholder="0"
                value={estate.funeral || ''}
                onChange={e => onChangeEstate({ ...estate, funeral: parseNonNegative(e.target.value) })}
                className="w-full min-h-[44px] px-3 py-2 rounded-xl app-surface-subtle border text-base font-bold bdi-num outline-none focus:border-[#065F46]"
                style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-main)' }}
              />
            </div>

            {!detailedAssets.enabled && (
              <div className="app-card p-4 space-y-2 sm:col-span-2">
                <label htmlFor="estate-will" className="text-xs font-bold block" style={{ color: 'var(--text-muted)' }}>
                  {t('will_wasiyyah')} (₹)
                </label>
                <input
                  id="estate-will"
                  type="number"
                  min={0}
                  inputMode="numeric"
                  placeholder="0"
                  value={estate.will || ''}
                  onChange={e => onChangeEstate({ ...estate, will: parseNonNegative(e.target.value) })}
                  className="w-full min-h-[44px] px-3 py-2 rounded-xl app-surface-subtle border text-base font-bold bdi-num outline-none focus:border-[#065F46]"
                  style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-main)' }}
                />
              </div>
            )}
          </div>

          <div className="flex items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => onChangeStage('review')}
              className="min-h-[48px] px-5 py-3 rounded-xl app-card font-bold text-sm flex items-center justify-center gap-1.5 active-press"
              style={{ color: 'var(--text-main)' }}
            >
              <ChevronIcon className="w-4 h-4" dir={isRtl ? 'right' : 'left'} />
              <span>{t('back')}</span>
            </button>

            <button
              type="button"
              disabled={grossTotal <= 0}
              onClick={() => {
                onClearError();
                onChangeStage('calculate');
              }}
              className="flex-1 min-h-[48px] px-6 py-3 rounded-xl bg-[#065F46] hover:bg-[#047857] text-white font-bold text-base flex items-center justify-center gap-2 active-press transition-colors disabled:opacity-40"
            >
              <span>{t('continue')}</span>
              <ChevronIcon className="w-4 h-4" dir={isRtl ? 'left' : 'right'} />
            </button>
          </div>
        </section>
      )}

      {/* STAGE 5: CALCULATE INHERITANCE */}
      {stage === 'calculate' && (
        <section className="space-y-5">
          <div className="space-y-1">
            <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight" style={{ color: 'var(--text-main)' }}>
              {t('ready_to_calculate')}
            </h1>
            <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
              {t('review_summary_desc')}
            </p>
          </div>

          <div className="app-card divide-y overflow-hidden" style={{ borderColor: 'var(--border-hairline)' }}>
            <div className="p-4 flex items-center justify-between gap-3">
              <span className="text-sm font-medium" style={{ color: 'var(--text-muted)' }}>
                {t('deceased_label')}
              </span>
              <span className="text-sm font-bold" style={{ color: 'var(--text-main)' }}>
                {deceasedGender === 'Male' ? t('male') : t('female')}
              </span>
            </div>

            <div className="p-4 flex items-center justify-between gap-3">
              <span className="text-sm font-medium" style={{ color: 'var(--text-muted)' }}>
                {t('selected_heirs_label')}
              </span>
              <span className="text-sm font-bold bdi-num" style={{ color: 'var(--text-main)' }}>
                {totalHeirsCount} ({heirs.map(h => `${HEIR_METADATA[h.type]?.[lang] || h.type} ×${h.count}`).join(', ')})
              </span>
            </div>

            <div className="p-4 flex items-center justify-between gap-3">
              <span className="text-sm font-medium" style={{ color: 'var(--text-muted)' }}>
                {t('gross_estate_label')}
              </span>
              <span className="text-base font-extrabold text-[#065F46] dark:text-[#34D399] bdi-num">
                ₹{Math.round(grossTotal).toLocaleString()}
              </span>
            </div>

            <div className="p-4 flex items-center justify-between gap-3">
              <span className="text-sm font-medium" style={{ color: 'var(--text-muted)' }}>
                {t('liabilities_label')}
              </span>
              <span className="text-sm font-bold bdi-num" style={{ color: 'var(--text-main)' }}>
                ₹{Math.round(liabilitiesTotal).toLocaleString()}
              </span>
            </div>

            <div className="p-4 flex items-center justify-between gap-3">
              <span className="text-sm font-medium" style={{ color: 'var(--text-muted)' }}>
                {t('wasiyyah_label')}
              </span>
              <span className="text-sm font-bold bdi-num" style={{ color: 'var(--text-main)' }}>
                ₹{Math.round(proposedWillValue).toLocaleString()}
              </span>
            </div>
          </div>

          {/* Real-time validation errors */}
          {uiError && (
            <div
              role="alert"
              className="app-card p-4 border-rose-500/40 bg-rose-50/80 dark:bg-rose-950/30 flex items-start gap-3"
            >
              <AlertIcon className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
              <p className="text-sm font-semibold text-rose-800 dark:text-rose-200 leading-relaxed">
                {uiError}
              </p>
            </div>
          )}

          <div className="flex items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => {
                onClearError();
                onChangeStage('estate');
              }}
              className="min-h-[48px] px-5 py-3 rounded-xl app-card font-bold text-sm flex items-center justify-center gap-1.5 active-press"
              style={{ color: 'var(--text-main)' }}
            >
              <ChevronIcon className="w-4 h-4" dir={isRtl ? 'right' : 'left'} />
              <span>{t('back')}</span>
            </button>

            <button
              type="button"
              onClick={onCalculate}
              className="flex-1 min-h-[48px] px-6 py-3 rounded-xl bg-[#065F46] hover:bg-[#047857] text-white font-bold text-base flex items-center justify-center gap-2 active-press transition-colors shadow-sm"
            >
              <span>{t('calculate_now')}</span>
              <ChevronIcon className="w-4 h-4" dir={isRtl ? 'left' : 'right'} />
            </button>
          </div>
        </section>
      )}
    </div>
  );
};
