import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  AppTab,
  CalculationResult,
  CalculatorStage,
  DetailedAssets,
  DetailedWasiyyah,
  EstateData,
  HEIR_METADATA,
  Heir,
  HeirType,
  Language,
  SavedCalculationRecord,
  ThemeMode
} from './types';
import { calculateShares } from './logic/faraidEngine';
import { translations } from './translations';
import {
  clearCalculationHistory,
  deleteHistoryEntry,
  getCalculationHistory,
  getSavedLanguage,
  getSavedTheme,
  isStorageAvailable,
  saveCalculationToHistory,
  saveLanguage,
  saveTheme
} from './utils/storage';
import { SplashScreen } from './components/SplashScreen';
import { BottomNav } from './components/BottomNav';
import { HomeScreen } from './components/HomeScreen';
import { CalculatorScreen } from './components/CalculatorScreen';
import { HistoryScreen } from './components/HistoryScreen';
import { GuideScreen } from './components/GuideScreen';
import { SettingsScreen } from './components/SettingsScreen';

const INITIAL_ESTATE: EstateData = {
  totalAssets: 0,
  debts: 0,
  funeral: 0,
  will: 0
};

const INITIAL_DETAILED_ASSETS: DetailedAssets = {
  enabled: false,
  land: { area: 0, unit: 'cent', valuePerUnit: 0 },
  gold: { weight: 0, unit: 'gram', ratePerUnit: 0 },
  silver: { weight: 0, unit: 'gram', ratePerUnit: 0 },
  otherCash: 0
};

const INITIAL_DETAILED_WILL: DetailedWasiyyah = {
  cash: 0,
  landArea: 0,
  goldWeight: 0,
  silverWeight: 0
};

const App: React.FC = () => {
  const [showSplash, setShowSplash] = useState(true);
  const [activeTab, setActiveTab] = useState<AppTab>('home');
  const [calcStage, setCalcStage] = useState<CalculatorStage>('deceased');

  const [lang, setLang] = useState<Language>(() => getSavedLanguage() || 'en');
  const [theme, setTheme] = useState<ThemeMode>(() => getSavedTheme());
  const [storageSupported] = useState<boolean>(() => isStorageAvailable());
  const [historyRecords, setHistoryRecords] = useState<SavedCalculationRecord[]>(() =>
    getCalculationHistory()
  );

  const [deceasedGender, setDeceasedGender] = useState<'Male' | 'Female' | null>(null);
  const [heirs, setHeirs] = useState<Heir[]>([]);
  const [estate, setEstate] = useState<EstateData>(INITIAL_ESTATE);
  const [detailedAssets, setDetailedAssets] = useState<DetailedAssets>(INITIAL_DETAILED_ASSETS);
  const [detailedWill, setDetailedWill] = useState<DetailedWasiyyah>(INITIAL_DETAILED_WILL);
  const [result, setResult] = useState<CalculationResult | null>(null);
  const [uiError, setUiError] = useState<string | null>(null);
  const [activeRecordSaved, setActiveRecordSaved] = useState(false);

  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const t = (key: string) => (translations[lang] as any)?.[key] || key;

  // Apply document lang & RTL direction
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  // Apply Light/Dark class
  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  // Re-localize active result immediately when language changes
  useEffect(() => {
    if (result && deceasedGender && heirs.length > 0) {
      const cashVal = detailedAssets.enabled ? detailedAssets.otherCash || 0 : estate.totalAssets || 0;
      try {
        const updated = calculateShares(
          heirs,
          deceasedGender,
          {
            ...estate,
            totalAssets: cashVal,
            detailed: detailedAssets,
            detailedWill
          },
          lang
        );
        setResult(updated);
      } catch {
        // Keep existing result if re-computation is not applicable
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang]);

  // Scroll to top when switching tabs or calculator stages
  useEffect(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [activeTab, calcStage]);

  const handleSelectLang = useCallback((nextLang: Language) => {
    setLang(nextLang);
    saveLanguage(nextLang);
  }, []);

  const handleSelectTheme = useCallback((nextTheme: ThemeMode) => {
    setTheme(nextTheme);
    saveTheme(nextTheme);
  }, []);

  const handleSelectGender = (gender: 'Male' | 'Female') => {
    setDeceasedGender(gender);
    setActiveRecordSaved(false);
    // Clear incompatible spouse option so Review & Calculation stay accurate
    setHeirs(prev =>
      prev.filter(h => {
        if (gender === 'Male' && h.type === 'Husband') return false;
        if (gender === 'Female' && h.type === 'Wives') return false;
        return true;
      })
    );
  };

  const handleUpdateHeirCount = (type: HeirType, delta: number) => {
    const meta = HEIR_METADATA[type as string];
    setActiveRecordSaved(false);
    setHeirs(prev => {
      const existing = prev.find(h => h.type === type);
      if (existing) {
        let nextCount = Math.max(0, existing.count + delta);
        if (meta?.max) nextCount = Math.min(nextCount, meta.max);
        if (nextCount === 0) return prev.filter(h => h.type !== type);
        return prev.map(h => (h.type === type ? { ...h, count: nextCount } : h));
      } else if (delta > 0) {
        return [...prev, { type, count: 1 }];
      }
      return prev;
    });
  };

  const handleChangeEstate = (nextEstate: EstateData) => {
    setActiveRecordSaved(false);
    setEstate(nextEstate);
  };

  const handleChangeDetailedAssets = (nextAssets: DetailedAssets) => {
    setActiveRecordSaved(false);
    setDetailedAssets(nextAssets);
  };

  const handleChangeDetailedWill = (nextWill: DetailedWasiyyah) => {
    setActiveRecordSaved(false);
    setDetailedWill(nextWill);
  };

  const handleCalculate = () => {
    setUiError(null);
    if (!deceasedGender) {
      setCalcStage('deceased');
      return;
    }
    if (heirs.length === 0) {
      setUiError(t('error_no_heirs'));
      return;
    }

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

    if (grossTotal <= 0) {
      setUiError(t('error_invalid_assets'));
      return;
    }

    if (liabilitiesTotal >= grossTotal) {
      setUiError(t('error_liabilities_exceed_assets'));
      return;
    }

    try {
      const calculated = calculateShares(
        heirs,
        deceasedGender,
        {
          ...estate,
          totalAssets: cashVal,
          detailed: detailedAssets,
          detailedWill
        },
        lang
      );
      setResult(calculated);
      setActiveRecordSaved(false);
      setCalcStage('results');
    } catch {
      setUiError(t('error_general'));
    }
  };

  const handleResetCalculation = () => {
    setDeceasedGender(null);
    setHeirs([]);
    setEstate(INITIAL_ESTATE);
    setDetailedAssets(INITIAL_DETAILED_ASSETS);
    setDetailedWill(INITIAL_DETAILED_WILL);
    setResult(null);
    setUiError(null);
    setActiveRecordSaved(false);
    setCalcStage('deceased');
  };

  const handleStartCalculation = (openAdvanced = false) => {
    if (openAdvanced) {
      setDetailedAssets(prev => ({ ...prev, enabled: true }));
    }
    setActiveTab('calculator');
    if (calcStage === 'results' && !result) {
      setCalcStage('deceased');
    }
  };

  const handleSaveToHistory = () => {
    if (!storageSupported || !deceasedGender || !result || activeRecordSaved) return;
    const record: SavedCalculationRecord = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      createdAt: new Date().toISOString(),
      lang,
      deceasedGender,
      heirs: heirs.map(h => ({ ...h })),
      estate: { ...estate },
      detailedAssets: {
        ...detailedAssets,
        land: { ...detailedAssets.land },
        gold: { ...detailedAssets.gold },
        silver: { ...detailedAssets.silver }
      },
      detailedWill: { ...detailedWill }
    };
    const res = saveCalculationToHistory(record);
    if (res.ok) {
      setHistoryRecords(res.records);
      setActiveRecordSaved(true);
    }
  };

  const handleOpenHistoryRecord = (record: SavedCalculationRecord) => {
    setDeceasedGender(record.deceasedGender);
    setHeirs(record.heirs.map(h => ({ ...h })));
    setEstate({ ...record.estate });
    setDetailedAssets({
      ...record.detailedAssets,
      land: { ...record.detailedAssets.land },
      gold: { ...record.detailedAssets.gold },
      silver: { ...record.detailedAssets.silver }
    });
    setDetailedWill({ ...record.detailedWill });

    const cashVal = record.detailedAssets.enabled
      ? record.detailedAssets.otherCash || 0
      : record.estate.totalAssets || 0;

    try {
      const calculated = calculateShares(
        record.heirs,
        record.deceasedGender,
        {
          ...record.estate,
          totalAssets: cashVal,
          detailed: record.detailedAssets,
          detailedWill: record.detailedWill
        },
        lang
      );
      setResult(calculated);
      setActiveRecordSaved(true);
      setUiError(null);
      setCalcStage('results');
      setActiveTab('calculator');
    } catch {
      setUiError(t('error_general'));
      setCalcStage('calculate');
      setActiveTab('calculator');
    }
  };

  const handleDeleteHistoryRecord = (id: string) => {
    const updated = deleteHistoryEntry(id);
    setHistoryRecords(updated);
  };

  const handleClearHistory = () => {
    if (clearCalculationHistory()) {
      setHistoryRecords([]);
    }
  };

  const handleSplashFinish = useCallback(() => {
    setShowSplash(false);
  }, []);

  const langClass =
    lang === 'ar' ? 'arabic' : lang === 'ml' ? 'malayalam' : lang === 'ta' ? 'tamil' : '';

  return (
    <>
      {showSplash && <SplashScreen lang={lang} onFinish={handleSplashFinish} />}

      <div
        dir={lang === 'ar' ? 'rtl' : 'ltr'}
        className={`h-full w-full flex flex-col lg:flex-row overflow-hidden ${langClass}`}
        style={{ backgroundColor: 'var(--bg-canvas)', color: 'var(--text-main)' }}
      >
        <BottomNav
          activeTab={activeTab}
          onSelectTab={setActiveTab}
          lang={lang}
          historyCount={historyRecords.length}
        />

        <main
          ref={scrollContainerRef}
          className="flex-1 min-w-0 h-full scroll-container pt-safe"
        >
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-10 pt-4 sm:pt-6 pb-24 lg:pb-10">
            {activeTab === 'home' && (
              <HomeScreen
                lang={lang}
                onSelectLang={handleSelectLang}
                onStartCalculation={handleStartCalculation}
                onNavigateTab={setActiveTab}
                historyCount={historyRecords.length}
                storageSupported={storageSupported}
              />
            )}

            {activeTab === 'calculator' && (
              <CalculatorScreen
                lang={lang}
                stage={calcStage}
                onChangeStage={setCalcStage}
                deceasedGender={deceasedGender}
                onSelectGender={handleSelectGender}
                heirs={heirs}
                onUpdateHeirCount={handleUpdateHeirCount}
                estate={estate}
                onChangeEstate={handleChangeEstate}
                detailedAssets={detailedAssets}
                onChangeDetailedAssets={handleChangeDetailedAssets}
                detailedWill={detailedWill}
                onChangeDetailedWill={handleChangeDetailedWill}
                result={result}
                uiError={uiError}
                onClearError={() => setUiError(null)}
                onCalculate={handleCalculate}
                onReset={handleResetCalculation}
                storageSupported={storageSupported}
                isSavedToHistory={activeRecordSaved}
                onSaveToHistory={handleSaveToHistory}
              />
            )}

            {activeTab === 'history' && (
              <HistoryScreen
                lang={lang}
                records={historyRecords}
                storageSupported={storageSupported}
                onOpenRecord={handleOpenHistoryRecord}
                onDeleteRecord={handleDeleteHistoryRecord}
                onClearAll={handleClearHistory}
                onStartNew={() => {
                  handleResetCalculation();
                  setActiveTab('calculator');
                }}
              />
            )}

            {activeTab === 'guide' && (
              <GuideScreen
                lang={lang}
                onStartCalculation={() => handleStartCalculation(false)}
              />
            )}

            {activeTab === 'settings' && (
              <SettingsScreen
                lang={lang}
                onSelectLang={handleSelectLang}
                theme={theme}
                onSelectTheme={handleSelectTheme}
              />
            )}
          </div>
        </main>
      </div>
    </>
  );
};

export default App;