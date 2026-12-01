export enum AppStep {
  LANGUAGE_SELECT = 'LANGUAGE_SELECT',
  WELCOME = 'WELCOME',
  DESCRIPTION = 'DESCRIPTION',
  HADITH = 'HADITH',
  AYAH = 'AYAH',
  RULES = 'RULES',
  ASSETS = 'ASSETS',
  GENDER = 'GENDER',
  SELECTION = 'SELECTION',
  RESULT = 'RESULT'
}

export type AppTab = 'home' | 'calculator' | 'history' | 'guide' | 'settings';

export type CalculatorStage =
  | 'deceased'
  | 'heirs'
  | 'review'
  | 'estate'
  | 'calculate'
  | 'results';

export type ThemeMode = 'light' | 'dark';

export type Language = 'en' | 'ml' | 'ta' | 'ar';

export type LandUnit = 'acre' | 'cent' | 'sqft' | 'sqm';
export type MetalUnit = 'gram' | 'tola';

export interface DetailedAssets {
  enabled: boolean;
  land: {
    area: number;
    unit: LandUnit;
    valuePerUnit: number;
  };
  gold: {
    weight: number;
    unit: MetalUnit;
    ratePerUnit: number;
  };
  silver: {
    weight: number;
    unit: MetalUnit;
    ratePerUnit: number;
  };
  otherCash: number;
}

export interface DetailedWasiyyah {
  cash: number;
  landArea: number;
  goldWeight: number;
  silverWeight: number;
}

export const HEIR_ORDER: string[] = [
  'Husband', 'Wives', 'Sons', 'Daughters', 'Grandsons', 'Granddaughters',
  'Father', 'Mother', 'Grandfather', 'Paternal Grandmother', 'Maternal Grandmother',
  'Full Brothers', 'Full Sisters', 'Paternal Brothers', 'Paternal Sisters',
  'Maternal Brothers', 'Maternal Sisters', 'Full Nephews', 'Paternal Nephews',
  'Full Nephew’s Sons', 'Paternal Nephew’s Sons', 'Full Paternal Uncles',
  'Paternal Paternal Uncles', 'Full Cousins', 'Paternal Cousins',
  'Full Cousin’s Sons', 'Paternal Cousin’s Sons', 'Full Cousin’s Grandsons',
  'Paternal Cousin’s Grandsons'
];

export const HEIR_METADATA: Record<string, { en: string, ml: string, ta: string, ar: string, max?: number }> = {
  'Husband': { en: 'Husband', ml: 'ഭർത്താവ്', ta: 'கணவர்', ar: 'الزوج', max: 1 },
  'Wives': { en: 'Wives', ml: 'ഭാര്യമാർ', ta: 'மனைவிகள்', ar: 'الزوجات', max: 4 },
  'Sons': { en: 'Sons', ml: 'ആൺമക്കൾ', ta: 'மகன்கள்', ar: 'الأبناء' },
  'Daughters': { en: 'Daughters', ml: 'പെൺമക്കൾ', ta: 'மகள்கள்', ar: 'البنات' },
  'Grandsons': { en: 'Grandsons (Son’s Sons)', ml: 'മകന്റെ ആൺമക്കൾ', ta: 'மகனின் மகன்கள்', ar: 'أبناء الابن' },
  'Granddaughters': { en: 'Granddaughters (Son’s Daughters)', ml: 'മകന്റെ പെൺമക്കൾ', ta: 'மகனின் மகள்கள்', ar: 'بنات الابن' },
  'Father': { en: 'Father', ml: 'പിതാവ്', ta: 'தந்தை', ar: 'الأب', max: 1 },
  'Mother': { en: 'Mother', ml: 'മാതാവ്', ta: 'தாய்', ar: 'الأم', max: 1 },
  'Grandfather': { en: 'Grandfather (Father’s Father)', ml: 'പിതാവിന്റെ പിതാവ്', ta: 'தந்தையின் தந்தை', ar: 'الجد (أبو الأب)', max: 1 },
  'Paternal Grandmother': { en: 'Paternal Grandmother', ml: 'പിതാവിന്റെ മാതാവ്', ta: 'தந்தை வழிப் பாட்டி', ar: 'الجدة (أم الأب)', max: 1 },
  'Maternal Grandmother': { en: 'Maternal Grandmother', ml: 'മാതാവിന്റെ മാതാവ്', ta: 'தாய் வழிப் பாட்டி', ar: 'الجدة (أم الأم)', max: 1 },
  'Full Brothers': { en: 'Full Brothers', ml: 'കൂടപ്പിറന്ന സഹോദരങ്ങൾ', ta: 'உடன் பிறந்த சகோதரர்கள்', ar: 'الإخوة الأشقاء' },
  'Full Sisters': { en: 'Full Sisters', ml: 'കൂടപ്പിറന്ന സഹോദരിമാർ', ta: 'உடன் பிறந்த சகோதரிகள்', ar: 'الأخوات الشقيقات' },
  'Paternal Brothers': { en: 'Paternal Brothers', ml: 'പിതാവിലൂടെയുള്ള സഹോദരങ്ങൾ', ta: 'தந்தை வழிச் சகோதரர்கள்', ar: 'الإخوة لأب' },
  'Paternal Sisters': { en: 'Paternal Sisters', ml: 'പിതാവിലൂടെയുള്ള സഹോദരിമാർ', ta: 'தந்தை வழிச் சகோதரிகள்', ar: 'الأخوات لأب' },
  'Maternal Brothers': { en: 'Maternal Brothers', ml: 'മാതാവിലൂടെയുള്ള സഹോദരങ്ങൾ', ta: 'தாய் வழிச் சகோதரர்கள்', ar: 'الإخوة لأم' },
  'Maternal Sisters': { en: 'Maternal Sisters', ml: 'മാതാവിലൂടെയുള്ള സഹോദരിമാർ', ta: 'தாய் வழிச் சகோதரிகள்', ar: 'الأخوات لأم' },
  'Full Nephews': { en: 'Full Nephews', ml: 'കൂടപ്പിറന്ന സഹോദരന്റെ ആൺമക്കൾ', ta: 'உடன் பிறந்த சகோதரரின் மகன்கள்', ar: 'أبناء الأخ الشقيق' },
  'Paternal Nephews': { en: 'Paternal Nephews', ml: 'പിതാവിലൂടെയുള്ള സഹോദരന്റെ ആൺമക്കൾ', ta: 'தந்தை வழிச் சகோதரரின் மகன்கள்', ar: 'أبناء الأخ لأب' },
  'Full Nephew’s Sons': { en: 'Full Nephew’s Sons', ml: 'കൂടപ്പിറന്ന സഹോദരന്റെ മകന്റെ ആൺമക്കൾ', ta: 'உடன் பிறந்த சகோதரர் மகனின் மகன்கள்', ar: 'أبناء ابن الأخ الشقيق' },
  'Paternal Nephew’s Sons': { en: 'Paternal Nephew’s Sons', ml: 'പിതാവിലൂടെയുള്ള സഹോദരന്റെ മകന്റെ ആൺമക്കൾ', ta: 'தந்தை வழிச் சகோதரர் மகனின் மகன்கள்', ar: 'أبناء ابن الأخ لأب' },
  'Full Paternal Uncles': { en: 'Full Paternal Uncles', ml: 'പിതാവിന്റെ കൂടപ്പിറന്ന സഹോദരന്മാർ', ta: 'தந்தையின் உடன் பிறந்த சகோதரர்கள்', ar: 'الأعمام الأشقاء' },
  'Paternal Paternal Uncles': { en: 'Paternal Paternal Uncles', ml: 'പിതാവിന്റെ പിതാവിലൂടെയുള്ള സഹോദരന്മാർ', ta: 'தந்தையின் தந்தை வழிச் சகோதரர்கள்', ar: 'الأعمام لأب' },
  'Full Cousins': { en: 'Full Cousins', ml: 'പിതാവിന്റെ കൂടപ്പിറന്ന സഹോദരന്റെ ആൺമക്കൾ', ta: 'தந்தையின் உடன் பிறந்த சகோதரரின் மகன்கள்', ar: 'أبناء العم الشقيق' },
  'Paternal Cousins': { en: 'Paternal Cousins', ml: 'പിതാവിന്റെ പിതാവിലൂടെയുള്ള സഹോദരന്റെ ആൺമക്കൾ', ta: 'தந்தையின் தந்தை வழிச் சகோதரரின் மகன்கள்', ar: 'أبناء العم لأب' },
  'Full Cousin’s Sons': { en: 'Full Cousin’s Sons', ml: 'പിതാവിന്റെ കൂടപ്പിറന്ന സഹോദരന്റെ മകന്റെ ആൺമക്കൾ', ta: 'தந்தையின் உடன் பிறந்த சகோதரர் மகனின் மகன்கள்', ar: 'أبناء ابن العم الشقيق' },
  'Paternal Cousin’s Sons': { en: 'Paternal Cousin’s Sons', ml: 'പിതാവിന്റെ പിതാവിലൂടെയുള്ള സഹോദരന്റെ മകന്റെ ആൺമക്കൾ', ta: 'தந்தையின் தந்தை வழிச் சகோதரர் மகனின் மகன்கள்', ar: 'أبناء ابن العم لأب' },
  'Full Cousin’s Grandsons': { en: 'Full Cousin’s Grandsons', ml: 'പിതാവിന്റെ കൂടപ്പിറന്ന സഹോദരന്റെ പേരക്കുട്ടിയുടെ ആൺമക്കൾ', ta: 'தந்தையின் உடன் பிறந்த சகோதரர் மகனின் பேரன்கள்', ar: 'أبناء ابن ابن العم الشقيق' },
  'Paternal Cousin’s Grandsons': { en: 'Paternal Cousin’s Grandsons', ml: 'പിതാവിന്റെ പിതാവിലൂടെയുള്ള സഹോദരന്റെ പേരക്കുട്ടിയുടെ ആൺമക്കൾ', ta: 'தந்தையின் தந்தை வழிச் சகோதரர் மகனின் பேரன்கள்', ar: 'أبناء ابن ابن العم لأب' }
};

export type HeirType = keyof typeof HEIR_METADATA;

export interface Heir {
  type: HeirType;
  count: number;
}

export interface EstateData {
  totalAssets: number;
  debts: number;
  funeral: number;
  will: number;
  detailed?: DetailedAssets;
  detailedWill?: DetailedWasiyyah;
}

export interface ShareResultItem {
  label: string;
  heirKey: HeirType;
  type: string;
  symbol: string;
  fraction: string;
  percentage: string;
  ratio: number;
  amount: number; // total monetary value for this heir group
  cashAmount: number; // cash portion for this group
  landAmount: number; // land area for this group
  goldAmount: number; // gold weight for this group
  silverAmount: number; // silver weight for this group
  count: number;
  amountEach: number; // total monetary value each person
  cashEach: number; // cash portion each person
  landEach: number; // land area each person
  goldEach: number; // gold weight each person
  silverEach: number; // silver weight each person
  landValueEach: number; // land monetary value each person
  goldValueEach: number; // gold monetary value each person
  silverValueEach: number; // silver monetary value each person
  goldUnit?: MetalUnit;
  silverUnit?: MetalUnit;
  landUnit?: LandUnit;
}

export interface CalculationResult {
  shares: ShareResultItem[];
  netEstate: number; // Total net estate monetary value
  distributableCash: number; // Distributable cash / bank balance
  totalLand: number; // Distributable land area
  totalGold: number; // Distributable gold weight
  totalSilver: number; // Distributable silver weight
  totalLandValue: number; // Distributable land monetary value
  totalGoldValue: number; // Distributable gold monetary value
  totalSilverValue: number; // Distributable silver monetary value
  summary: {
    fixedTotal: number;
    residueTotal: number;
    aulApplied: boolean;
    raddApplied: boolean;
  };
  warnings: string[];
}

export interface SavedCalculationRecord {
  id: string;
  createdAt: string;
  lang: Language;
  deceasedGender: 'Male' | 'Female';
  heirs: Heir[];
  estate: EstateData;
  detailedAssets: DetailedAssets;
  detailedWill: DetailedWasiyyah;
}