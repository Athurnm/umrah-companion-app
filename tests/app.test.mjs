import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { describe, it } from 'node:test';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const OUT_DIR = path.join(ROOT, 'node_modules', '.cache', 'umrah-test-out');

// Compile only pure TS modules needed for unit tests via project TypeScript compiler
fs.rmSync(OUT_DIR, { recursive: true, force: true });
execFileSync(
  path.join(ROOT, 'node_modules', '.bin', 'tsc'),
  [
    '--outDir',
    OUT_DIR,
    '--module',
    'commonjs',
    '--moduleResolution',
    'node',
    '--target',
    'ES2022',
    '--esModuleInterop',
    '--skipLibCheck',
    '--strict',
    'src/types.ts',
    'src/utils/clock.ts',
    'src/utils/prayerTimes.ts',
    'src/utils/offlineNoteParser.ts',
    'src/data/itinerary.ts',
    'src/data/packing.ts',
    'src/data/shalatSunnah.ts',
    'src/data/dua.ts',
    'src/hooks/useAppState.ts'
  ],
  { cwd: ROOT, stdio: 'pipe' }
);

const importCjs = async (relPath) => {
  const mod = await import(pathToFileURL(path.join(OUT_DIR, relPath)).href);
  return mod.default ?? mod;
};

const { calculateUmmAlQuraMinutes, formatHHMM, getDayPrayerPlan, buildMergedTimeline, getNextPrayerInfo } =
  await importCjs('utils/prayerTimes.js');
const { parseNotesOffline } = await importCjs('utils/offlineNoteParser.js');
const { TRIP_DAYS } = await importCjs('data/itinerary.js');
const { SEED_PACKING_ITEMS } = await importCjs('data/packing.js');
const { SHALAT_SUNNAH_GUIDES } = await importCjs('data/shalatSunnah.js');
const { DUA_CARDS, FIQH_RULINGS } = await importCjs('data/dua.js');
const {
  isValidPersistedState,
  normalizePersistedState,
  isPersonalDuaTitipan,
  resolveOrderedPackingItems,
  reorderByIds,
  reorderIdArray
} = await importCjs('hooks/useAppState.js');

function diffMinutes(a, b) {
  return Math.abs(a - b);
}

describe('Umm al-Qura Offline Prayer Times & Timeline', () => {
  it('computes Madinah Dec 21 2026 times within ±2 min of official Umm al-Qura timetable', () => {
    const t = calculateUmmAlQuraMinutes('2026-12-21', 'madinah');
    assert.ok(diffMinutes(t.fajr, 5 * 60 + 38) <= 2, `Fajr ${formatHHMM(t.fajr)}`);
    assert.ok(diffMinutes(t.syuruq, 7 * 60 + 1) <= 2, `Syuruq ${formatHHMM(t.syuruq)}`);
    assert.ok(diffMinutes(t.dhuhr, 12 * 60 + 20) <= 2, `Dhuhr ${formatHHMM(t.dhuhr)}`);
    assert.ok(diffMinutes(t.asr, 15 * 60 + 19) <= 2, `Asr ${formatHHMM(t.asr)}`);
    assert.ok(diffMinutes(t.maghrib, 17 * 60 + 39) <= 2, `Maghrib ${formatHHMM(t.maghrib)}`);
    assert.ok(diffMinutes(t.isha, 19 * 60 + 9) <= 2, `Isha ${formatHHMM(t.isha)}`);
  });

  it('computes Makkah Dec 24 2026 times within ±2 min of official Umm al-Qura timetable', () => {
    const t = calculateUmmAlQuraMinutes('2026-12-24', 'makkah');
    assert.ok(diffMinutes(t.fajr, 5 * 60 + 34) <= 2, `Fajr ${formatHHMM(t.fajr)}`);
    assert.ok(diffMinutes(t.syuruq, 6 * 60 + 55) <= 2, `Syuruq ${formatHHMM(t.syuruq)}`);
    assert.ok(diffMinutes(t.dhuhr, 12 * 60 + 20) <= 2, `Dhuhr ${formatHHMM(t.dhuhr)}`);
    assert.ok(diffMinutes(t.asr, 15 * 60 + 24) <= 2, `Asr ${formatHHMM(t.asr)}`);
    assert.ok(diffMinutes(t.maghrib, 17 * 60 + 45) <= 2, `Maghrib ${formatHHMM(t.maghrib)}`);
    assert.ok(diffMinutes(t.isha, 19 * 60 + 15) <= 2, `Isha ${formatHHMM(t.isha)}`);
  });

  it('returns null on Jakarta Prep (D0) and maps location-aware splits cleanly across D1-D8', () => {
    assert.equal(getDayPrayerPlan(0, '2026-12-19'), null);

    const d1 = getDayPrayerPlan(1, '2026-12-20');
    assert.equal(d1.cityLabel, 'Madinah');
    assert.deepEqual(
      d1.slots.filter((s) => s.active).map((s) => s.key),
      ['maghrib', 'isha']
    );

    const d4 = getDayPrayerPlan(4, '2026-12-23');
    assert.equal(d4.cityLabel, 'Madinah → Makkah');
    assert.equal(d4.slots.find((s) => s.key === 'asr').city, 'madinah');
    assert.equal(d4.slots.find((s) => s.key === 'maghrib').city, 'makkah');

    const d6 = getDayPrayerPlan(6, '2026-12-25');
    assert.equal(d6.slots.find((s) => s.key === 'dhuhr').label, "Shalat Jum'at");

    const d8 = getDayPrayerPlan(8, '2026-12-27');
    assert.equal(d8.cityLabel, 'Makkah → Jeddah (JED)');
    assert.deepEqual(
      d8.slots.filter((s) => s.active).map((s) => `${s.key}:${s.city}`),
      ['fajr:makkah', 'dhuhr:jeddah']
    );
  });

  it('preserves 100% of existing schedule items and inserts -30m Go-to-Mosque reminders', () => {
    for (const day of TRIP_DAYS) {
      const merged = buildMergedTimeline(day);
      const originalIds = merged.filter((e) => e.kind === 'itinerary').map((e) => e.id);
      assert.deepEqual(
        originalIds.sort(),
        day.items.map((i) => i.id).sort(),
        `Day ${day.dayIndex} lost itinerary items`
      );

      if (day.dayIndex >= 1) {
        const prayers = merged.filter((e) => e.kind === 'prayer');
        const reminders = merged.filter((e) => e.kind === 'go-to-mosque');
        assert.equal(reminders.length, prayers.length);
        for (const p of prayers) {
          const r = reminders.find((x) => x.prayerKey === p.prayerKey);
          assert.ok(r, `Missing -30m reminder for ${p.prayerKey} on day ${day.dayIndex}`);
          assert.equal(p.sortMinutesAst - r.sortMinutesAst, 30);
        }
      }

      // Check chronological ordering across entire day
      for (let i = 1; i < merged.length; i++) {
        assert.ok(
          merged[i].sortMinutesAst >= merged[i - 1].sortMinutesAst,
          `Day ${day.dayIndex} out of order at ${merged[i - 1].id} -> ${merged[i].id}`
        );
      }
    }

    // D1 WIB flights must come BEFORE Jeddah landing (14:45 AST)
    const d1Merged = buildMergedTimeline(TRIP_DAYS[1]);
    const takeoffIdx = d1Merged.findIndex((e) => e.id === 'd1-takeoff');
    const landIdx = d1Merged.findIndex((e) => e.id === 'd1-land');
    assert.ok(takeoffIdx < landIdx);

    // D8-9 next-day CGK landing must stay last
    const d8Merged = buildMergedTimeline(TRIP_DAYS[8]);
    assert.equal(d8Merged[d8Merged.length - 1].id, 'd9-land');
  });

  it('computes live next prayer countdown on current AST day', () => {
    const plan = getDayPrayerPlan(2, '2026-12-21');
    // 2026-12-21 10:00 AST = 07:00 UTC
    const nowMs = Date.UTC(2026, 11, 21, 7, 0, 0);
    const next = getNextPrayerInfo(plan, nowMs, '2026-12-21');
    assert.ok(next);
    assert.equal(next.key, 'dhuhr');
    assert.match(next.inLabel, /^in 2h /);
  });
});

describe('Backward-Compatible Storage & Helpers', () => {
  it('loads legacy umrah_pwa_v1 payloads missing new fields with zero data loss', () => {
    const legacy = {
      version: 1,
      travelerName: 'Athur',
      onboardingCompleted: true,
      checkedPackingIds: ['pre-print-backups', 'custom-1'],
      customPackingItems: [
        { id: 'custom-1', category: 'cabin-bag', label: 'Extra glasses', isCustom: true }
      ],
      deletedSeedPackingIds: [],
      checkedPrepIds: ['d0-checkin'],
      titipanItems: [
        {
          id: 't1',
          requester: 'Mama',
          item: 'Kurma Ajwa',
          qty: '2 kg',
          bought: true,
          packed: false,
          createdAt: '2026-12-19T00:00:00.000Z'
        }
      ],
      duaTitipanItems: [
        {
          id: 'd-self-legacy',
          requester: 'Catatan Pribadi',
          duaText: 'Istiqamah dalam ibadah',
          prayed: false,
          prayedCount: 0,
          createdAt: '2026-12-19T00:00:00.000Z'
        },
        {
          id: 'd-other',
          requester: 'Ibu',
          duaText: 'Sehat selalu',
          prayed: true,
          prayedCount: 2,
          createdAt: '2026-12-19T00:00:00.000Z'
        }
      ]
    };

    assert.equal(isValidPersistedState(legacy), true);
    const normalized = normalizePersistedState(legacy);
    assert.equal(normalized.version, 1);
    assert.deepEqual(normalized.checkedPackingIds, ['pre-print-backups', 'custom-1']);
    assert.equal(normalized.customPackingItems.length, 1);
    assert.equal(normalized.titipanItems.length, 1);
    assert.equal(normalized.duaTitipanItems.length, 2);
    assert.deepEqual(normalized.packingItemOverrides, {});
    assert.deepEqual(normalized.packingOrder, []);

    // Legacy personal du'a auto-detection
    assert.equal(isPersonalDuaTitipan(normalized.duaTitipanItems[0], 'Athur'), true);
    assert.equal(isPersonalDuaTitipan(normalized.duaTitipanItems[1], 'Athur'), false);
    // Explicit override always wins
    assert.equal(
      isPersonalDuaTitipan({ ...normalized.duaTitipanItems[0], isSelf: false }, 'Athur'),
      false
    );
    assert.equal(
      isPersonalDuaTitipan({ ...normalized.duaTitipanItems[1], isSelf: true }, 'Athur'),
      true
    );
  });

  it('resolves packing overrides, deletions, custom ordering, and reordering safely', () => {
    const custom = [{ id: 'custom-x', category: 'sling-bag', label: 'Extra pen', isCustom: true }];
    const overrides = {
      'pre-print-backups': {
        label: 'Print 2 copies of visas & ICV',
        category: 'cabin-bag',
        note: 'Put in clear folder'
      }
    };
    const deleted = ['pre-grooming'];
    const order = ['custom-x', 'pre-print-backups'];

    const resolved = resolveOrderedPackingItems(
      SEED_PACKING_ITEMS,
      custom,
      deleted,
      overrides,
      order
    );
    assert.equal(resolved.length, SEED_PACKING_ITEMS.length + 1 - 1);
    assert.equal(resolved[0].id, 'custom-x');
    assert.equal(resolved[1].id, 'pre-print-backups');
    assert.equal(resolved[1].label, 'Print 2 copies of visas & ICV');
    assert.equal(resolved[1].category, 'cabin-bag');
    assert.equal(resolved.some((i) => i.id === 'pre-grooming'), false);

    // Restoring defaults clears overrides & deletions while keeping custom items
    const restored = resolveOrderedPackingItems(SEED_PACKING_ITEMS, custom, [], {}, []);
    assert.equal(restored.length, SEED_PACKING_ITEMS.length + 1);
    assert.equal(restored.some((i) => i.id === 'pre-grooming'), true);

    assert.deepEqual(reorderIdArray(['a', 'b', 'c'], 'c', 'a'), ['c', 'a', 'b']);
    assert.deepEqual(
      reorderByIds([{ id: '1' }, { id: '2' }, { id: '3' }], '1', '3').map((x) => x.id),
      ['2', '3', '1']
    );
  });
});

describe('Shalat Sunnah & Shalat Jenazah Data Integrity', () => {
  it('contains all 22 unique guides across 3 scopes with complete Arabic/Latin/translation/steps', () => {
    assert.equal(SHALAT_SUNNAH_GUIDES.length, 22);
    const ids = new Set(SHALAT_SUNNAH_GUIDES.map((g) => g.id));
    assert.equal(ids.size, 22);

    assert.equal(SHALAT_SUNNAH_GUIDES.filter((g) => g.scope === 'trip').length, 6);
    assert.equal(SHALAT_SUNNAH_GUIDES.filter((g) => g.scope === 'daily-mosque').length, 10);
    assert.equal(SHALAT_SUNNAH_GUIDES.filter((g) => g.scope === 'occasional').length, 6);

    for (const g of SHALAT_SUNNAH_GUIDES) {
      assert.ok(g.name.length > 0);
      assert.ok(g.niat.arabic.length > 0);
      assert.ok(g.niat.latin.length > 0);
      assert.ok(g.niat.translation.length > 0);
      assert.ok(g.howToSteps.length >= 3);
      assert.ok(g.doa.arabic.length > 0);
      assert.ok(g.doa.latin.length > 0);
      assert.ok(g.doa.translation.length > 0);
      assert.ok(g.doa.basis.length > 0);
    }

    const rawatib = SHALAT_SUNNAH_GUIDES.find((g) => g.id === 'shalat-rawatib');
    assert.match(rawatib.rakaat, /10 rakaat/);
    const ghairu = SHALAT_SUNNAH_GUIDES.find((g) => g.id === 'shalat-rawatib-ghairu');
    assert.match(ghairu.rakaat, /12 rakaat/);
    const witir = SHALAT_SUNNAH_GUIDES.find((g) => g.id === 'shalat-witir');
    assert.match(witir.rakaat, /11 rakaat/);
    const dhuha = SHALAT_SUNNAH_GUIDES.find((g) => g.id === 'shalat-dhuha');
    assert.match(dhuha.rakaat, /12 rakaat/);
    const tasbih = SHALAT_SUNNAH_GUIDES.find((g) => g.id === 'shalat-tasbih');
    assert.equal(tasbih.scope, 'occasional');

    const jenazah = SHALAT_SUNNAH_GUIDES.find((g) => g.id === 'shalat-jenazah');
    assert.ok(jenazah);
    assert.equal(jenazah.scope, 'daily-mosque');
    assert.equal(jenazah.howToSteps.length, 5);
    assert.equal(jenazah.extraDoas?.length, 3);
    assert.match(jenazah.doa.basis, /963a/);
    assert.match(jenazah.extraDoas[0].basis, /3201/);
    assert.match(jenazah.extraDoas[1].title, /Children/i);
    assert.match(jenazah.extraDoas[2].title, /4th Takbir/i);
  });
});

describe('Offline Note Parser', () => {
  it('parses mixed Indonesian & English notes locally across all modes', () => {
    const sample = `Doa pribadi:
1. Dimudahkan ibadah 2. Istiqamah

Titip doa Mama: Sehat selalu dan berkah umur

Oleh-oleh: Pak Budi - 2 kotak kurma Ajwa

Packing: bawa peniti cadangan di tas kabin`;

    const auto = parseNotesOffline(sample, 'auto', 'Athur');
    assert.equal(auto.duaTitipan.length, 2);
    assert.equal(auto.duaTitipan[0].isSelf, true);
    assert.equal(auto.duaTitipan[1].requester, 'Mama');
    assert.equal(auto.duaTitipan[1].isSelf, false);
    assert.equal(auto.titipan.length, 1);
    assert.equal(auto.titipan[0].requester, 'Pak Budi');
    assert.equal(auto.titipan[0].qty, '2 kotak');
    assert.equal(auto.packing.length, 1);
    assert.equal(auto.packing[0].category, 'cabin-bag');
  });
});

describe('Day 4 Madinah -> Makkah Logistics, Niat & Fiqh Updates', () => {
  it('preserves legacy prep IDs, uses updated 14:00/16:50 timings, and resolves every linkedDuaId', () => {
    const d4 = TRIP_DAYS[4];
    assert.equal(d4.items.length, 12);

    const legacyIds = [
      'd4-subuh',
      'd4-breakfast',
      'd4-luggage',
      'd4-dzuhur',
      'd4-miqat',
      'd4-train',
      'd4-checkin',
      'd4-umrah1'
    ];
    for (const id of legacyIds) {
      assert.ok(d4.items.some((i) => i.id === id), `Missing legacy ID ${id}`);
    }

    assert.equal(d4.items.find((i) => i.id === 'd4-miqat').timeLabel, '14:00');
    assert.equal(d4.items.find((i) => i.id === 'd4-station').timeLabel, '16:00');
    assert.equal(d4.items.find((i) => i.id === 'd4-train').timeLabel, '16:50');
    assert.equal(d4.items.find((i) => i.id === 'd4-maghrib-takhir').timeLabel, '17:45');
    assert.equal(d4.items.find((i) => i.id === 'd4-checkin').timeLabel, '19:15');

    const validIds = new Set([
      ...DUA_CARDS.map((c) => c.id),
      ...FIQH_RULINGS.map((r) => r.id)
    ]);
    for (const day of TRIP_DAYS) {
      for (const item of day.items) {
        if (item.linkedDuaId) {
          assert.ok(
            validIds.has(item.linkedDuaId),
            `Broken linkedDuaId "${item.linkedDuaId}" on ${item.id}`
          );
        }
      }
    }

    // Check 3 new multi-niat Day 4 cards + updated dua-niat-umrah & rulings
    const mandi = DUA_CARDS.find((c) => c.id === 'dua-mandi-ihram');
    assert.equal(mandi?.variants?.length, 2);
    const taqdim = DUA_CARDS.find((c) => c.id === 'dua-jama-taqdim-dzuhur');
    assert.equal(taqdim?.variants?.length, 2);
    const takhir = DUA_CARDS.find((c) => c.id === 'dua-jama-takhir-maghrib');
    assert.equal(takhir?.variants?.length, 3);
    const umrah = DUA_CARDS.find((c) => c.id === 'dua-niat-umrah');
    assert.equal(umrah?.variants?.length, 2);

    const musafir = FIQH_RULINGS.find((r) => r.id === 'ruling-musafir');
    assert.match(musafir.summary, /688/);
    assert.match(musafir.summary, /4-full-day|4\+ full days/);
    const birAli = FIQH_RULINGS.find((r) => r.id === 'ruling-miqat-bir-ali');
    assert.match(birAli.summary, /14:00/);
    assert.match(birAli.summary, /16:50/);
    assert.match(birAli.practicalFix, /underwear/i);
  });
});
