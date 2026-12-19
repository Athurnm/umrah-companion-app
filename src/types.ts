export type TabId = 'itinerary' | 'pack' | 'titipan' | 'dua';
export type TimezoneLabel = 'WIB' | 'AST';
export type DressCode = 'Casual' | 'Putih Seragam' | 'Seragam Batik' | 'Ihram #1' | 'Ihram #2';

export type PackingCategory =
  | 'pre-departure'
  | 'already-bought'
  | 'uniforms-ihram'
  | 'sling-bag'
  | 'cabin-bag'
  | 'checked-bag';

export type ArabicFontScale = 'sm' | 'md' | 'lg' | 'xl';

export interface ScheduleItem {
  id: string;
  timeLabel: string;
  tz: TimezoneLabel;
  title: string;
  details?: string;
  dressCode?: DressCode;
  alertLevel?: 'info' | 'warning';
  linkedDuaId?: string;
  isPrepTask?: boolean;
}

export interface DaySchedule {
  dayIndex: number;
  dateIso: string;
  shortLabel: string;
  dateLabel: string;
  title: string;
  location: string;
  heroSummary: string;
  primaryDressCode?: DressCode;
  keyAlert?: string;
  items: ScheduleItem[];
}

export interface PackingItem {
  id: string;
  category: PackingCategory;
  label: string;
  note?: string;
  defaultChecked?: boolean;
  isCustom?: boolean;
}

export interface TitipanItem {
  id: string;
  requester: string;
  item: string;
  qty: string;
  notes?: string;
  bought: boolean;
  packed: boolean;
  createdAt: string;
}

export interface DuaTitipanItem {
  id: string;
  requester: string;
  duaText: string;
  notes?: string;
  prayed: boolean;
  prayedCount: number;
  createdAt: string;
}

export interface DuaCard {
  id: string;
  moment: string;
  days: number[];
  arabic: string;
  latin: string;
  basis: string;
  geminiPrompt: string;
}

export interface FiqhRuling {
  id: string;
  title: string;
  mosqueTag?: string;
  days: number[];
  summary: string;
  practicalFix: string;
  geminiPrompt: string;
}

export interface ShalatSunnahGuide {
  id: string;
  name: string;
  scope: 'location' | 'general';
  locationBadge?: string;
  days: number[];
  rakaat: string;
  bestTime: string;
  virtue: string;
  niat: {
    arabic: string;
    latin: string;
    translation: string;
  };
  howToSteps: string[];
  doa: {
    title: string;
    arabic: string;
    latin: string;
    translation: string;
    basis: string;
  };
}

export type BulkParseTarget = 'auto' | 'dua-titipan' | 'oleh-oleh' | 'packing';

export interface ParsedDuaTitipanDraft {
  requester: string;
  duaText: string;
  notes?: string;
}

export interface ParsedTitipanDraft {
  requester: string;
  item: string;
  qty: string;
  notes?: string;
}

export interface ParsedPackingDraft {
  category: PackingCategory;
  label: string;
  note?: string;
}

export interface BulkParseResult {
  duaTitipan: ParsedDuaTitipanDraft[];
  titipan: ParsedTitipanDraft[];
  packing: ParsedPackingDraft[];
}

export type DzikrCategory = 'almatsurat' | 'morning-evening' | 'shalawat';

export interface DzikrItem {
  id: string;
  category: DzikrCategory;
  title: string;
  period?: 'morning' | 'evening' | 'both';
  arabic: string;
  eveningArabic?: string;
  latin: string;
  eveningLatin?: string;
  translation: string;
  basis: string;
  targetCount: number | null;
}

export interface PersistedState {
  version: 1;
  travelerName: string;
  onboardingCompleted: boolean;
  checkedPackingIds: string[];
  customPackingItems: PackingItem[];
  deletedSeedPackingIds: string[];
  checkedPrepIds: string[];
  titipanItems: TitipanItem[];
  duaTitipanItems: DuaTitipanItem[];
  arabicFontScale: ArabicFontScale;
  tawafLapCount: number;
  saiLapCount: number;
  dzikrCounts: Record<string, number>;
  dzikrDateIso: string;
  lastUpdated: string;
}
