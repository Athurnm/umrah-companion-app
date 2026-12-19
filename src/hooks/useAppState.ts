import { useCallback, useEffect, useState } from 'react';
import { SEED_PACKING_ITEMS } from '../data/packing';
import type {
  ArabicFontScale,
  DuaTitipanItem,
  PackingCategory,
  PersistedState,
  TitipanItem
} from '../types';
import { getAstDateIso } from '../utils/clock';

export const STORAGE_KEY = 'umrah_pwa_v1';

const DEFAULT_CHECKED_PACKING_IDS = SEED_PACKING_ITEMS.filter((item) => item.defaultChecked).map(
  (item) => item.id
);

const FONT_SCALES: ArabicFontScale[] = ['sm', 'md', 'lg', 'xl'];

function normalizeDzikrCounts(raw: unknown): Record<string, number> {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {};
  const result: Record<string, number> = {};
  for (const [k, v] of Object.entries(raw as Record<string, unknown>)) {
    if (typeof v === 'number' && Number.isFinite(v) && v >= 0) {
      result[k] = Math.floor(v);
    }
  }
  return result;
}

function normalizeDuaTitipanItems(raw: unknown): DuaTitipanItem[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter((entry): entry is Record<string, unknown> => Boolean(entry) && typeof entry === 'object')
    .map((entry) => ({
      id: typeof entry.id === 'string' ? entry.id : `dua-titipan-${Date.now()}`,
      requester: typeof entry.requester === 'string' ? entry.requester : '',
      duaText: typeof entry.duaText === 'string' ? entry.duaText : '',
      notes: typeof entry.notes === 'string' && entry.notes.trim() ? entry.notes : undefined,
      prayed: entry.prayed === true,
      prayedCount:
        typeof entry.prayedCount === 'number' && Number.isFinite(entry.prayedCount) && entry.prayedCount >= 0
          ? Math.floor(entry.prayedCount)
          : entry.prayed === true
            ? 1
            : 0,
      createdAt:
        typeof entry.createdAt === 'string' ? entry.createdAt : new Date().toISOString()
    }))
    .filter((entry) => entry.requester.length > 0 && entry.duaText.length > 0);
}

function createDefaultState(): PersistedState {
  return {
    version: 1,
    travelerName: '',
    onboardingCompleted: false,
    checkedPackingIds: [...DEFAULT_CHECKED_PACKING_IDS],
    customPackingItems: [],
    deletedSeedPackingIds: [],
    checkedPrepIds: [],
    titipanItems: [],
    duaTitipanItems: [],
    arabicFontScale: 'md',
    tawafLapCount: 0,
    saiLapCount: 0,
    dzikrCounts: {},
    dzikrDateIso: getAstDateIso(),
    lastUpdated: new Date().toISOString()
  };
}

function normalizePersistedState(parsed: PersistedState): PersistedState {
  const todayAst = getAstDateIso();
  const savedDate = typeof parsed.dzikrDateIso === 'string' ? parsed.dzikrDateIso : todayAst;
  const isSameDay = savedDate === todayAst;
  return {
    ...createDefaultState(),
    ...parsed,
    travelerName: typeof parsed.travelerName === 'string' ? parsed.travelerName : '',
    onboardingCompleted:
      typeof parsed.onboardingCompleted === 'boolean' ? parsed.onboardingCompleted : false,
    deletedSeedPackingIds: Array.isArray(parsed.deletedSeedPackingIds)
      ? parsed.deletedSeedPackingIds
      : [],
    tawafLapCount: typeof parsed.tawafLapCount === 'number' ? parsed.tawafLapCount : 0,
    saiLapCount: typeof parsed.saiLapCount === 'number' ? parsed.saiLapCount : 0,
    arabicFontScale: FONT_SCALES.includes(parsed.arabicFontScale)
      ? parsed.arabicFontScale
      : 'md',
    duaTitipanItems: normalizeDuaTitipanItems(parsed.duaTitipanItems),
    dzikrCounts: isSameDay ? normalizeDzikrCounts(parsed.dzikrCounts) : {},
    dzikrDateIso: todayAst
  };
}

function isValidPersistedState(raw: unknown): raw is PersistedState {
  if (!raw || typeof raw !== 'object') return false;
  const obj = raw as Record<string, unknown>;
  if (obj.version !== 1) return false;
  if (!Array.isArray(obj.checkedPackingIds)) return false;
  if (!Array.isArray(obj.customPackingItems)) return false;
  if (!Array.isArray(obj.checkedPrepIds)) return false;
  if (!Array.isArray(obj.titipanItems)) return false;
  return true;
}

function loadInitialState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const fresh = createDefaultState();
      localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
      return fresh;
    }
    const parsed: unknown = JSON.parse(raw);
    if (isValidPersistedState(parsed)) {
      return normalizePersistedState(parsed);
    }
  } catch {
    // Corrupted storage falls back safely without crashing app
  }
  return createDefaultState();
}

function persistSync(next: PersistedState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Storage quota or private mode guard
  }
}

export function useAppState() {
  const [state, setState] = useState<PersistedState>(() => loadInitialState());

  useEffect(() => {
    if (typeof navigator !== 'undefined' && navigator.storage && typeof navigator.storage.persist === 'function') {
      navigator.storage.persist().catch(() => {});
    }
  }, []);

  const updateState = useCallback((updater: (prev: PersistedState) => PersistedState) => {
    setState((prev) => {
      const updated = updater(prev);
      const stamped: PersistedState = {
        ...updated,
        lastUpdated: new Date().toISOString()
      };
      persistSync(stamped);
      return stamped;
    });
  }, []);

  const togglePrepTask = useCallback(
    (id: string) => {
      updateState((prev) => {
        const exists = prev.checkedPrepIds.includes(id);
        return {
          ...prev,
          checkedPrepIds: exists
            ? prev.checkedPrepIds.filter((x) => x !== id)
            : [...prev.checkedPrepIds, id]
        };
      });
    },
    [updateState]
  );

  const togglePackingItem = useCallback(
    (id: string) => {
      updateState((prev) => {
        const exists = prev.checkedPackingIds.includes(id);
        return {
          ...prev,
          checkedPackingIds: exists
            ? prev.checkedPackingIds.filter((x) => x !== id)
            : [...prev.checkedPackingIds, id]
        };
      });
    },
    [updateState]
  );

  const addCustomPackingItem = useCallback(
    (category: PackingCategory, label: string, note?: string) => {
      const trimmed = label.trim();
      if (!trimmed) return;
      const id = `custom-pack-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      updateState((prev) => ({
        ...prev,
        customPackingItems: [
          ...prev.customPackingItems,
          { id, category, label: trimmed, note: note?.trim() || undefined, isCustom: true }
        ]
      }));
    },
    [updateState]
  );

  const addBulkCustomPacking = useCallback(
    (entries: Array<{ category: PackingCategory; label: string; note?: string }>) => {
      const valid = entries
        .map((entry) => ({
          category: entry.category,
          label: entry.label.trim(),
          note: entry.note?.trim() || undefined
        }))
        .filter((entry) => entry.label.length > 0);
      if (valid.length === 0) return;
      const now = Date.now();
      const newItems = valid.map((entry, idx) => ({
        id: `custom-pack-${now}-${idx}-${Math.random().toString(36).slice(2, 6)}`,
        category: entry.category,
        label: entry.label,
        note: entry.note,
        isCustom: true
      }));
      updateState((prev) => ({
        ...prev,
        customPackingItems: [...prev.customPackingItems, ...newItems]
      }));
    },
    [updateState]
  );

  const removeCustomPackingItem = useCallback(
    (id: string) => {
      updateState((prev) => ({
        ...prev,
        customPackingItems: prev.customPackingItems.filter((item) => item.id !== id),
        checkedPackingIds: prev.checkedPackingIds.filter((x) => x !== id)
      }));
    },
    [updateState]
  );

  const addTitipanItem = useCallback(
    (input: { requester: string; item: string; qty: string; notes?: string }) => {
      const req = input.requester.trim();
      const itm = input.item.trim();
      if (!req || !itm) return;
      const newEntry: TitipanItem = {
        id: `titipan-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        requester: req,
        item: itm,
        qty: input.qty.trim() || '1',
        notes: input.notes?.trim() || undefined,
        bought: false,
        packed: false,
        createdAt: new Date().toISOString()
      };
      updateState((prev) => ({
        ...prev,
        titipanItems: [newEntry, ...prev.titipanItems]
      }));
    },
    [updateState]
  );

  const addBulkTitipan = useCallback(
    (entries: Array<{ requester: string; item: string; qty: string; notes?: string }>) => {
      const valid = entries
        .map((entry) => ({
          requester: entry.requester.trim(),
          item: entry.item.trim(),
          qty: entry.qty.trim() || '1',
          notes: entry.notes?.trim() || undefined
        }))
        .filter((entry) => entry.requester.length > 0 && entry.item.length > 0);
      if (valid.length === 0) return;
      const now = Date.now();
      const createdAt = new Date(now).toISOString();
      const newEntries: TitipanItem[] = valid.map((entry, idx) => ({
        id: `titipan-${now}-${idx}-${Math.random().toString(36).slice(2, 6)}`,
        requester: entry.requester,
        item: entry.item,
        qty: entry.qty,
        notes: entry.notes,
        bought: false,
        packed: false,
        createdAt
      }));
      updateState((prev) => ({
        ...prev,
        titipanItems: [...newEntries, ...prev.titipanItems]
      }));
    },
    [updateState]
  );

  const editTitipanItem = useCallback(
    (id: string, input: { requester: string; item: string; qty: string; notes?: string }) => {
      const req = input.requester.trim();
      const itm = input.item.trim();
      if (!req || !itm) return;
      updateState((prev) => ({
        ...prev,
        titipanItems: prev.titipanItems.map((entry) =>
          entry.id === id
            ? {
                ...entry,
                requester: req,
                item: itm,
                qty: input.qty.trim() || '1',
                notes: input.notes?.trim() || undefined
              }
            : entry
        )
      }));
    },
    [updateState]
  );

  const toggleTitipanBought = useCallback(
    (id: string) => {
      updateState((prev) => ({
        ...prev,
        titipanItems: prev.titipanItems.map((entry) =>
          entry.id === id ? { ...entry, bought: !entry.bought } : entry
        )
      }));
    },
    [updateState]
  );

  const toggleTitipanPacked = useCallback(
    (id: string) => {
      updateState((prev) => ({
        ...prev,
        titipanItems: prev.titipanItems.map((entry) =>
          entry.id === id ? { ...entry, packed: !entry.packed } : entry
        )
      }));
    },
    [updateState]
  );

  const deleteTitipanItem = useCallback(
    (id: string) => {
      updateState((prev) => ({
        ...prev,
        titipanItems: prev.titipanItems.filter((entry) => entry.id !== id)
      }));
    },
    [updateState]
  );

  const addDuaTitipanItem = useCallback(
    (input: { requester: string; duaText: string; notes?: string }) => {
      const req = input.requester.trim();
      const text = input.duaText.trim();
      if (!req || !text) return;
      const newEntry: DuaTitipanItem = {
        id: `dua-titipan-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        requester: req,
        duaText: text,
        notes: input.notes?.trim() || undefined,
        prayed: false,
        prayedCount: 0,
        createdAt: new Date().toISOString()
      };
      updateState((prev) => ({
        ...prev,
        duaTitipanItems: [newEntry, ...prev.duaTitipanItems]
      }));
    },
    [updateState]
  );

  const addBulkDuaTitipan = useCallback(
    (entries: Array<{ requester: string; duaText: string; notes?: string }>) => {
      const valid = entries
        .map((entry) => ({
          requester: entry.requester.trim(),
          duaText: entry.duaText.trim(),
          notes: entry.notes?.trim() || undefined
        }))
        .filter((entry) => entry.requester.length > 0 && entry.duaText.length > 0);
      if (valid.length === 0) return;
      const now = Date.now();
      const createdAt = new Date(now).toISOString();
      const newEntries: DuaTitipanItem[] = valid.map((entry, idx) => ({
        id: `dua-titipan-${now}-${idx}-${Math.random().toString(36).slice(2, 6)}`,
        requester: entry.requester,
        duaText: entry.duaText,
        notes: entry.notes,
        prayed: false,
        prayedCount: 0,
        createdAt
      }));
      updateState((prev) => ({
        ...prev,
        duaTitipanItems: [...newEntries, ...prev.duaTitipanItems]
      }));
    },
    [updateState]
  );

  const editDuaTitipanItem = useCallback(
    (id: string, input: { requester: string; duaText: string; notes?: string }) => {
      const req = input.requester.trim();
      const text = input.duaText.trim();
      if (!req || !text) return;
      updateState((prev) => ({
        ...prev,
        duaTitipanItems: prev.duaTitipanItems.map((entry) =>
          entry.id === id
            ? {
                ...entry,
                requester: req,
                duaText: text,
                notes: input.notes?.trim() || undefined
              }
            : entry
        )
      }));
    },
    [updateState]
  );

  const toggleDuaTitipanPrayed = useCallback(
    (id: string) => {
      updateState((prev) => ({
        ...prev,
        duaTitipanItems: prev.duaTitipanItems.map((entry) => {
          if (entry.id !== id) return entry;
          const nextPrayed = !entry.prayed;
          return {
            ...entry,
            prayed: nextPrayed,
            prayedCount: nextPrayed
              ? entry.prayedCount + 1
              : Math.max(0, entry.prayedCount - 1)
          };
        })
      }));
    },
    [updateState]
  );

  const resetAllDuaTitipanChecks = useCallback(() => {
    updateState((prev) => ({
      ...prev,
      duaTitipanItems: prev.duaTitipanItems.map((entry) => ({
        ...entry,
        prayed: false
      }))
    }));
  }, [updateState]);

  const deleteDuaTitipanItem = useCallback(
    (id: string) => {
      updateState((prev) => ({
        ...prev,
        duaTitipanItems: prev.duaTitipanItems.filter((entry) => entry.id !== id)
      }));
    },
    [updateState]
  );

  const stepArabicFont = useCallback(
    (delta: -1 | 1) => {
      updateState((prev) => {
        const idx = FONT_SCALES.indexOf(prev.arabicFontScale);
        const nextIdx = Math.min(FONT_SCALES.length - 1, Math.max(0, idx + delta));
        return { ...prev, arabicFontScale: FONT_SCALES[nextIdx] };
      });
    },
    [updateState]
  );

  const incrementTawaf = useCallback(() => {
    updateState((prev) => ({
      ...prev,
      tawafLapCount: prev.tawafLapCount >= 7 ? 0 : prev.tawafLapCount + 1
    }));
  }, [updateState]);

  const resetTawaf = useCallback(() => {
    updateState((prev) => ({ ...prev, tawafLapCount: 0 }));
  }, [updateState]);

  const incrementSai = useCallback(() => {
    updateState((prev) => ({
      ...prev,
      saiLapCount: prev.saiLapCount >= 7 ? 0 : prev.saiLapCount + 1
    }));
  }, [updateState]);

  const resetSai = useCallback(() => {
    updateState((prev) => ({ ...prev, saiLapCount: 0 }));
  }, [updateState]);

  const setTravelerName = useCallback(
    (name: string) => {
      updateState((prev) => ({ ...prev, travelerName: name.trim() }));
    },
    [updateState]
  );

  const completeOnboarding = useCallback(
    (name: string) => {
      updateState((prev) => ({
        ...prev,
        travelerName: name.trim(),
        onboardingCompleted: true
      }));
    },
    [updateState]
  );

  const incrementDzikr = useCallback(
    (id: string, targetCount: number | null) => {
      updateState((prev) => {
        const todayAst = getAstDateIso();
        const baseCounts = prev.dzikrDateIso === todayAst ? prev.dzikrCounts : {};
        const current = baseCounts[id] ?? 0;
        if (targetCount !== null && current >= targetCount) {
          return prev;
        }
        return {
          ...prev,
          dzikrDateIso: todayAst,
          dzikrCounts: { ...baseCounts, [id]: current + 1 }
        };
      });
    },
    [updateState]
  );

  const resetDzikr = useCallback(
    (id: string) => {
      updateState((prev) => ({
        ...prev,
        dzikrCounts: { ...prev.dzikrCounts, [id]: 0 }
      }));
    },
    [updateState]
  );

  const resetDzikrGroup = useCallback(
    (ids: string[]) => {
      updateState((prev) => {
        const nextCounts = { ...prev.dzikrCounts };
        for (const id of ids) {
          nextCounts[id] = 0;
        }
        return { ...prev, dzikrCounts: nextCounts };
      });
    },
    [updateState]
  );

  const exportJson = useCallback(() => JSON.stringify(state, null, 2), [state]);

  const importJson = useCallback(
    (raw: string): { ok: true } | { ok: false; error: string } => {
      try {
        const parsed: unknown = JSON.parse(raw);
        if (!isValidPersistedState(parsed)) {
          return { ok: false, error: 'Invalid backup schema. Expected version 1 JSON exported from this app.' };
        }
        const normalized: PersistedState = {
          ...normalizePersistedState(parsed),
          lastUpdated: new Date().toISOString()
        };
        persistSync(normalized);
        setState(normalized);
        return { ok: true };
      } catch {
        return { ok: false, error: 'Could not parse JSON. Paste the exact exported backup text.' };
      }
    },
    []
  );

  return {
    state,
    togglePrepTask,
    togglePackingItem,
    addCustomPackingItem,
    addBulkCustomPacking,
    removeCustomPackingItem,
    addTitipanItem,
    addBulkTitipan,
    editTitipanItem,
    toggleTitipanBought,
    toggleTitipanPacked,
    deleteTitipanItem,
    addDuaTitipanItem,
    addBulkDuaTitipan,
    editDuaTitipanItem,
    toggleDuaTitipanPrayed,
    resetAllDuaTitipanChecks,
    deleteDuaTitipanItem,
    stepArabicFont,
    incrementTawaf,
    resetTawaf,
    incrementSai,
    resetSai,
    setTravelerName,
    completeOnboarding,
    incrementDzikr,
    resetDzikr,
    resetDzikrGroup,
    exportJson,
    importJson
  };
}
