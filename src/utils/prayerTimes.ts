import type { DaySchedule, ScheduleItem } from '../types';
import { getAstDateIso } from './clock';

export type PrayerCity = 'madinah' | 'makkah' | 'jeddah';
export type PrayerKey = 'fajr' | 'syuruq' | 'dhuhr' | 'asr' | 'maghrib' | 'isha';
export type FardhuPrayerKey = 'fajr' | 'dhuhr' | 'asr' | 'maghrib' | 'isha';

export interface PrayerSlot {
  key: PrayerKey;
  label: string;
  timeLabel: string;
  minutesAst: number;
  city: PrayerCity;
  cityName: string;
  mosqueName: string;
  active: boolean;
  isFardhu: boolean;
}

export interface DayPrayerPlan {
  dayIndex: number;
  dateIso: string;
  cityLabel: string;
  slots: PrayerSlot[];
  syuruqSlot: PrayerSlot | null;
}

export type MergedTimelineEntry =
  | {
      kind: 'itinerary';
      id: string;
      sortMinutesAst: number;
      sortPriority: 3;
      originalIndex: number;
      item: ScheduleItem;
    }
  | {
      kind: 'go-to-mosque';
      id: string;
      sortMinutesAst: number;
      sortPriority: 0;
      originalIndex: number;
      timeLabel: string;
      prayerKey: FardhuPrayerKey;
      prayerLabel: string;
      prayerTimeLabel: string;
      cityName: string;
      mosqueName: string;
    }
  | {
      kind: 'prayer';
      id: string;
      sortMinutesAst: number;
      sortPriority: 1;
      originalIndex: number;
      timeLabel: string;
      prayerKey: FardhuPrayerKey;
      prayerLabel: string;
      cityName: string;
      mosqueName: string;
    }
  | {
      kind: 'syuruq';
      id: string;
      sortMinutesAst: number;
      sortPriority: 2;
      originalIndex: number;
      timeLabel: string;
      cityName: string;
    };

export interface NextPrayerInfo {
  key: FardhuPrayerKey;
  label: string;
  timeLabel: string;
  cityName: string;
  inLabel: string;
}

const CITY_META: Record<
  PrayerCity,
  { lat: number; lon: number; name: string; mosque: string }
> = {
  madinah: {
    lat: 24.4672,
    lon: 39.6111,
    name: 'Madinah',
    mosque: 'Masjid an-Nabawi'
  },
  makkah: {
    lat: 21.4225,
    lon: 39.8262,
    name: 'Makkah',
    mosque: 'Masjidil Haram'
  },
  jeddah: {
    lat: 21.6796,
    lon: 39.1565,
    name: 'Jeddah (JED)',
    mosque: 'Airport Musalla'
  }
};

function pad2(n: number): string {
  return n < 10 ? `0${n}` : `${n}`;
}

export function formatHHMM(minutesFromMidnight: number): string {
  const normalized = ((Math.round(minutesFromMidnight) % 1440) + 1440) % 1440;
  const h = Math.floor(normalized / 60);
  const m = normalized % 60;
  return `${pad2(h)}:${pad2(m)}`;
}

export function subtractMinutes(minutesFromMidnight: number, delta: number): number {
  return ((minutesFromMidnight - delta) % 1440 + 1440) % 1440;
}

function julianDate(year: number, month: number, day: number): number {
  let y = year;
  let m = month;
  if (m <= 2) {
    y -= 1;
    m += 12;
  }
  const A = Math.floor(y / 100);
  const B = 2 - A + Math.floor(A / 4);
  return Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + day + B - 1524.5;
}

function sunPosition(jd: number): { decl: number; eqt: number } {
  const D = jd - 2451545.0;
  const degToRad = Math.PI / 180;
  const radToDeg = 180 / Math.PI;
  const g = (((357.529 + 0.98560028 * D) % 360) + 360) % 360;
  const q = (((280.459 + 0.98564736 * D) % 360) + 360) % 360;
  const L =
    (((q + 1.915 * Math.sin(g * degToRad) + 0.02 * Math.sin(2 * g * degToRad)) % 360) + 360) %
    360;
  const e = 23.439 - 0.00000036 * D;
  const raDeg =
    Math.atan2(Math.cos(e * degToRad) * Math.sin(L * degToRad), Math.cos(L * degToRad)) * radToDeg;
  const raHours = (((raDeg / 15.0) % 24) + 24) % 24;
  const decl = Math.asin(Math.sin(e * degToRad) * Math.sin(L * degToRad)) * radToDeg;
  let eqt = q / 15.0 - raHours;
  if (eqt > 12) eqt -= 24;
  if (eqt < -12) eqt += 24;
  return { decl, eqt };
}

function hourAngle(lat: number, decl: number, altitudeDeg: number): number {
  const degToRad = Math.PI / 180;
  const radToDeg = 180 / Math.PI;
  const cosHa =
    (Math.sin(altitudeDeg * degToRad) - Math.sin(lat * degToRad) * Math.sin(decl * degToRad)) /
    (Math.cos(lat * degToRad) * Math.cos(decl * degToRad));
  const clamped = Math.min(1, Math.max(-1, cosHa));
  return (Math.acos(clamped) * radToDeg) / 15.0;
}

/**
 * Pure offline Umm al-Qura astronomical prayer calculator (AST / UTC+3).
 * Fajr: -18.5°, Sunrise/Maghrib: -0.8333°, Asr: Shafi'i shadow factor 1, Isha: Maghrib + 90m.
 */
export function calculateUmmAlQuraMinutes(
  dateIso: string,
  city: PrayerCity
): Record<PrayerKey, number> {
  const [yStr, mStr, dStr] = dateIso.split('-');
  const year = Number(yStr);
  const month = Number(mStr);
  const day = Number(dStr);
  const { lat, lon } = CITY_META[city];
  const tz = 3; // AST (UTC+3)
  const jdBase = julianDate(year, month, day);
  const atHour = (h: number) => sunPosition(jdBase + (h - tz) / 24.0);

  const degToRad = Math.PI / 180;
  const radToDeg = 180 / Math.PI;

  const posFajr = atHour(5.5);
  const fajrHours = 12 + tz - lon / 15.0 - posFajr.eqt - hourAngle(lat, posFajr.decl, -18.5);

  const posSunrise = atHour(6.8);
  const syuruqHours =
    12 + tz - lon / 15.0 - posSunrise.eqt - hourAngle(lat, posSunrise.decl, -0.8333);

  const posNoon = atHour(12.3);
  const dhuhrHours = 12 + tz - lon / 15.0 - posNoon.eqt;

  const posAsr = atHour(15.3);
  const asrAltDeg =
    Math.atan(1.0 / (1.0 + Math.tan(Math.abs(lat - posAsr.decl) * degToRad))) * radToDeg;
  const asrHours = 12 + tz - lon / 15.0 - posAsr.eqt + hourAngle(lat, posAsr.decl, asrAltDeg);

  const posMaghrib = atHour(17.7);
  const maghribHours =
    12 + tz - lon / 15.0 - posMaghrib.eqt + hourAngle(lat, posMaghrib.decl, -0.8333);

  const ishaHours = maghribHours + 1.5;

  return {
    fajr: Math.round(fajrHours * 60),
    syuruq: Math.round(syuruqHours * 60),
    dhuhr: Math.round(dhuhrHours * 60),
    asr: Math.round(asrHours * 60),
    maghrib: Math.round(maghribHours * 60),
    isha: Math.round(ishaHours * 60)
  };
}

function makeSlot(
  dateIso: string,
  key: PrayerKey,
  city: PrayerCity,
  active: boolean,
  labelOverride?: string
): PrayerSlot {
  const times = calculateUmmAlQuraMinutes(dateIso, city);
  const meta = CITY_META[city];
  const defaultLabels: Record<PrayerKey, string> = {
    fajr: 'Subuh',
    syuruq: 'Syuruq',
    dhuhr: 'Dzuhur',
    asr: 'Ashar',
    maghrib: 'Maghrib',
    isha: 'Isya'
  };
  const minutesAst = times[key];
  return {
    key,
    label: labelOverride ?? defaultLabels[key],
    timeLabel: formatHHMM(minutesAst),
    minutesAst,
    city,
    cityName: meta.name,
    mosqueName: meta.mosque,
    active,
    isFardhu: key !== 'syuruq'
  };
}

export function getDayPrayerPlan(dayIndex: number, dateIso: string): DayPrayerPlan | null {
  if (dayIndex === 0) {
    // Jakarta Prep day: no Saudi prayer times injected
    return null;
  }

  if (dayIndex === 1) {
    // D1 (Dec 20): In transit until afternoon, Madinah Maghrib & Isya active
    return {
      dayIndex,
      dateIso,
      cityLabel: 'Madinah',
      syuruqSlot: makeSlot(dateIso, 'syuruq', 'madinah', false),
      slots: [
        makeSlot(dateIso, 'fajr', 'madinah', false),
        makeSlot(dateIso, 'dhuhr', 'madinah', false),
        makeSlot(dateIso, 'asr', 'madinah', false),
        makeSlot(dateIso, 'maghrib', 'madinah', true),
        makeSlot(dateIso, 'isha', 'madinah', true)
      ]
    };
  }

  if (dayIndex === 2 || dayIndex === 3) {
    return {
      dayIndex,
      dateIso,
      cityLabel: 'Madinah',
      syuruqSlot: makeSlot(dateIso, 'syuruq', 'madinah', true),
      slots: [
        makeSlot(dateIso, 'fajr', 'madinah', true),
        makeSlot(dateIso, 'dhuhr', 'madinah', true),
        makeSlot(dateIso, 'asr', 'madinah', true),
        makeSlot(dateIso, 'maghrib', 'madinah', true),
        makeSlot(dateIso, 'isha', 'madinah', true)
      ]
    };
  }

  if (dayIndex === 4) {
    // D4 (Dec 23): Split day Madinah (Subuh-Ashar) -> Makkah (Maghrib-Isya)
    return {
      dayIndex,
      dateIso,
      cityLabel: 'Madinah → Makkah',
      syuruqSlot: makeSlot(dateIso, 'syuruq', 'madinah', true),
      slots: [
        makeSlot(dateIso, 'fajr', 'madinah', true),
        makeSlot(dateIso, 'dhuhr', 'madinah', true),
        makeSlot(dateIso, 'asr', 'madinah', true),
        makeSlot(dateIso, 'maghrib', 'makkah', true),
        makeSlot(dateIso, 'isha', 'makkah', true)
      ]
    };
  }

  if (dayIndex === 5 || dayIndex === 6 || dayIndex === 7) {
    const isFriday = dayIndex === 6;
    return {
      dayIndex,
      dateIso,
      cityLabel: 'Makkah',
      syuruqSlot: makeSlot(dateIso, 'syuruq', 'makkah', true),
      slots: [
        makeSlot(dateIso, 'fajr', 'makkah', true),
        makeSlot(dateIso, 'dhuhr', 'makkah', true, isFriday ? "Shalat Jum'at" : 'Dzuhur'),
        makeSlot(dateIso, 'asr', 'makkah', true),
        makeSlot(dateIso, 'maghrib', 'makkah', true),
        makeSlot(dateIso, 'isha', 'makkah', true)
      ]
    };
  }

  // D8-9 (Dec 27): Makkah Subuh + Syuruq, Jeddah (JED) Dzuhur before 13:05 flight
  return {
    dayIndex,
    dateIso,
    cityLabel: 'Makkah → Jeddah (JED)',
    syuruqSlot: makeSlot(dateIso, 'syuruq', 'makkah', true),
    slots: [
      makeSlot(dateIso, 'fajr', 'makkah', true),
      makeSlot(dateIso, 'dhuhr', 'jeddah', true),
      makeSlot(dateIso, 'asr', 'jeddah', false),
      makeSlot(dateIso, 'maghrib', 'jeddah', false),
      makeSlot(dateIso, 'isha', 'jeddah', false)
    ]
  };
}

function parseScheduleSortMinutesAst(item: ScheduleItem): number {
  const match = item.timeLabel.match(/(\d{1,2}):(\d{2})/);
  if (!match) return 0;
  const rawMinutes = Number(match[1]) * 60 + Number(match[2]);
  if (/Mon\s+Dec\s+28/i.test(item.timeLabel)) {
    // Next-day landing stays chronologically after Dec 27 takeoff
    return rawMinutes + 1440;
  }
  if (item.tz === 'WIB') {
    return rawMinutes - 240; // WIB (UTC+7) -> AST (UTC+3)
  }
  return rawMinutes;
}

export function buildMergedTimeline(day: DaySchedule): MergedTimelineEntry[] {
  const entries: MergedTimelineEntry[] = day.items.map((item, idx) => ({
    kind: 'itinerary',
    id: item.id,
    sortMinutesAst: parseScheduleSortMinutesAst(item),
    sortPriority: 3,
    originalIndex: idx,
    item
  }));

  const plan = getDayPrayerPlan(day.dayIndex, day.dateIso);
  if (!plan) {
    return entries;
  }

  let syntheticIdx = 0;

  for (const slot of plan.slots) {
    if (!slot.active || !slot.isFardhu) continue;
    const fardhuKey = slot.key as FardhuPrayerKey;
    const leaveMinutes = subtractMinutes(slot.minutesAst, 30);

    entries.push({
      kind: 'go-to-mosque',
      id: `d${day.dayIndex}-go-${fardhuKey}`,
      sortMinutesAst: leaveMinutes,
      sortPriority: 0,
      originalIndex: syntheticIdx++,
      timeLabel: formatHHMM(leaveMinutes),
      prayerKey: fardhuKey,
      prayerLabel: slot.label,
      prayerTimeLabel: slot.timeLabel,
      cityName: slot.cityName,
      mosqueName: slot.mosqueName
    });

    entries.push({
      kind: 'prayer',
      id: `d${day.dayIndex}-adzan-${fardhuKey}`,
      sortMinutesAst: slot.minutesAst,
      sortPriority: 1,
      originalIndex: syntheticIdx++,
      timeLabel: slot.timeLabel,
      prayerKey: fardhuKey,
      prayerLabel: slot.label,
      cityName: slot.cityName,
      mosqueName: slot.mosqueName
    });
  }

  if (plan.syuruqSlot?.active) {
    entries.push({
      kind: 'syuruq',
      id: `d${day.dayIndex}-syuruq`,
      sortMinutesAst: plan.syuruqSlot.minutesAst,
      sortPriority: 2,
      originalIndex: syntheticIdx++,
      timeLabel: plan.syuruqSlot.timeLabel,
      cityName: plan.syuruqSlot.cityName
    });
  }

  return entries.sort((a, b) => {
    if (a.sortMinutesAst !== b.sortMinutesAst) return a.sortMinutesAst - b.sortMinutesAst;
    if (a.sortPriority !== b.sortPriority) return a.sortPriority - b.sortPriority;
    return a.originalIndex - b.originalIndex;
  });
}

function formatCountdownMinutes(diffMinutes: number): string {
  if (diffMinutes < 60) return `in ${diffMinutes}m`;
  const h = Math.floor(diffMinutes / 60);
  const m = diffMinutes % 60;
  return m === 0 ? `in ${h}h` : `in ${h}h ${m}m`;
}

export function getNextPrayerInfo(
  plan: DayPrayerPlan | null,
  nowMs: number,
  dayDateIso: string
): NextPrayerInfo | null {
  if (!plan) return null;
  if (getAstDateIso(nowMs) !== dayDateIso) return null;

  const shifted = new Date(nowMs + 3 * 3600_000);
  const nowAstMinutes = shifted.getUTCHours() * 60 + shifted.getUTCMinutes();

  for (const slot of plan.slots) {
    if (!slot.active || !slot.isFardhu) continue;
    if (slot.minutesAst > nowAstMinutes) {
      const diff = slot.minutesAst - nowAstMinutes;
      return {
        key: slot.key as FardhuPrayerKey,
        label: slot.label,
        timeLabel: slot.timeLabel,
        cityName: slot.cityName,
        inLabel: formatCountdownMinutes(diff)
      };
    }
  }
  return null;
}
