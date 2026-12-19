function pad2(n: number): string {
  return n < 10 ? `0${n}` : `${n}`;
}

export function formatUtcOffsetClock(nowMs: number, offsetHours: number): string {
  const shifted = new Date(nowMs + offsetHours * 3600_000);
  return `${pad2(shifted.getUTCHours())}:${pad2(shifted.getUTCMinutes())}`;
}

export function formatDualClock(nowMs: number): { wib: string; ast: string } {
  return {
    wib: formatUtcOffsetClock(nowMs, 7),
    ast: formatUtcOffsetClock(nowMs, 3)
  };
}

export type AstPeriod = 'morning' | 'evening';

export function getAstHour(nowMs: number = Date.now()): number {
  return new Date(nowMs + 3 * 3600_000).getUTCHours();
}

export function getAstPeriod(nowMs: number = Date.now()): AstPeriod {
  const astHour = getAstHour(nowMs);
  return astHour >= 4 && astHour < 15 ? 'morning' : 'evening';
}

export function getAstDateIso(nowMs: number = Date.now()): string {
  return formatOffsetDateIso(nowMs, 3);
}

function formatOffsetDateIso(nowMs: number, offsetHours: number): string {
  const shifted = new Date(nowMs + offsetHours * 3600_000);
  const y = shifted.getUTCFullYear();
  const m = pad2(shifted.getUTCMonth() + 1);
  const d = pad2(shifted.getUTCDate());
  return `${y}-${m}-${d}`;
}

const DATE_TO_DAY_INDEX: Record<string, number> = {
  '2026-12-19': 0,
  '2026-12-20': 1,
  '2026-12-21': 2,
  '2026-12-22': 3,
  '2026-12-23': 4,
  '2026-12-24': 5,
  '2026-12-25': 6,
  '2026-12-26': 7,
  '2026-12-27': 8,
  '2026-12-28': 8
};

// Dec 20, 2026 14:45 AST = Dec 20, 2026 11:45:00Z
const SAUDI_ARRIVAL_UTC_MS = Date.UTC(2026, 11, 20, 11, 45, 0);

export function getDefaultTripDayIndex(nowMs: number = Date.now()): number {
  const offset = nowMs >= SAUDI_ARRIVAL_UTC_MS ? 3 : 7;
  const iso = formatOffsetDateIso(nowMs, offset);
  if (iso in DATE_TO_DAY_INDEX) {
    return DATE_TO_DAY_INDEX[iso];
  }
  if (iso < '2026-12-19') return 0;
  return 8;
}
