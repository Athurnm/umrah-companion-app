import { useCallback, useEffect, useState } from 'react';
import { SEED_PACKING_ITEMS } from '../data/packing';
import type { ArabicFontScale, PackingCategory, PersistedState, TitipanItem } from '../types';

export const STORAGE_KEY = 'umrah_pwa_v1';

const DEFAULT_CHECKED_PACKING_IDS = SEED_PACKING_ITEMS.filter((item) => item.defaultChecked).map(
  (item) => item.id
);

const FONT_SCALES: ArabicFontScale[] = ['sm', 'md', 'lg', 'xl'];

function createDefaultState(): PersistedState {
  return {
    version: 1,
    checkedPackingIds: [...DEFAULT_CHECKED_PACKING_IDS],
    customPackingItems: [],
    deletedSeedPackingIds: [],
    checkedPrepIds: [],
    titipanItems: [],
    arabicFontScale: 'md',
    tawafLapCount: 0,
    saiLapCount: 0,
    lastUpdated: new Date().toISOString()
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
      return {
        ...createDefaultState(),
        ...parsed,
        deletedSeedPackingIds: Array.isArray(parsed.deletedSeedPackingIds)
          ? parsed.deletedSeedPackingIds
          : [],
        tawafLapCount: typeof parsed.tawafLapCount === 'number' ? parsed.tawafLapCount : 0,
        saiLapCount: typeof parsed.saiLapCount === 'number' ? parsed.saiLapCount : 0,
        arabicFontScale: FONT_SCALES.includes(parsed.arabicFontScale)
          ? parsed.arabicFontScale
          : 'md'
      };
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

  const exportJson = useCallback(() => JSON.stringify(state, null, 2), [state]);

  const importJson = useCallback(
    (raw: string): { ok: true } | { ok: false; error: string } => {
      try {
        const parsed: unknown = JSON.parse(raw);
        if (!isValidPersistedState(parsed)) {
          return { ok: false, error: 'Invalid backup schema. Expected version 1 JSON exported from this app.' };
        }
        const normalized: PersistedState = {
          ...createDefaultState(),
          ...parsed,
          deletedSeedPackingIds: Array.isArray(parsed.deletedSeedPackingIds)
            ? parsed.deletedSeedPackingIds
            : [],
          tawafLapCount: typeof parsed.tawafLapCount === 'number' ? parsed.tawafLapCount : 0,
          saiLapCount: typeof parsed.saiLapCount === 'number' ? parsed.saiLapCount : 0,
          arabicFontScale: FONT_SCALES.includes(parsed.arabicFontScale)
            ? parsed.arabicFontScale
            : 'md',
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
    removeCustomPackingItem,
    addTitipanItem,
    editTitipanItem,
    toggleTitipanBought,
    toggleTitipanPacked,
    deleteTitipanItem,
    stepArabicFont,
    incrementTawaf,
    resetTawaf,
    incrementSai,
    resetSai,
    exportJson,
    importJson
  };
}
