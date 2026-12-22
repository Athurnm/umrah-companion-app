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

export interface PackingItemOverride {
  label: string;
  category: PackingCategory;
  note?: string;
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
  isSelf?: boolean;
  prayed: boolean;
  prayedCount: number;
  createdAt: string;
}

export interface DuaVariant {
  label: string;
  arabic: string;
  latin: string;
  translation: string;
}

export interface DuaCard {
  id: string;
  moment: string;
  days: number[];
  arabic: string;
  latin: string;
  basis: string;
  geminiPrompt: string;
  variants?: DuaVariant[];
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

export interface ShalatDoaScript {
  title: string;
  arabic: string;
  latin: string;
  translation: string;
  basis: string;
}

export interface ShalatSunnahGuide {
  id: string;
  name: string;
  scope: 'trip' | 'daily-mosque' | 'occasional';
  locationBadge?: string;
  cadenceBadge?: string;
  fiqhNote?: string;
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
  doa: ShalatDoaScript;
  extraDoas?: ShalatDoaScript[];
}

export type BulkParseTarget = 'auto' | 'dua-titipan' | 'oleh-oleh' | 'packing';

export interface ParsedDuaTitipanDraft {
  requester: string;
  duaText: string;
  notes?: string;
  isSelf?: boolean;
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
  packingItemOverrides: Record<string, PackingItemOverride>;
  packingOrder: string[];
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
