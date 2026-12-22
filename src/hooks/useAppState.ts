import { useCallback, useEffect, useState } from 'react';
import { SEED_PACKING_ITEMS } from '../data/packing';
import type {
  ArabicFontScale,
  DuaTitipanItem,
  PackingCategory,
  PackingItem,
  PackingItemOverride,
  PersistedState,
  TitipanItem
} from '../types';
import { getAstDateIso } from '../utils/clock';

export const STORAGE_KEY = 'umrah_pwa_v1';

const DEFAULT_CHECKED_PACKING_IDS = SEED_PACKING_ITEMS.filter((item) => item.defaultChecked).map(
  (item) => item.id
);

const FONT_SCALES: ArabicFontScale[] = ['sm', 'md', 'lg', 'xl'];

const VALID_PACKING_CATEGORIES = new Set<PackingCategory>([
  'pre-departure',
  'already-bought',
  'uniforms-ihram',
  'sling-bag',
  'cabin-bag',
  'checked-bag'
]);

const PERSONAL_DUA_LABELS = new Set<string>([
  'me',
  'myself',
  'self',
  'my dua',
  "my du'a",
  'personal',
  'personal note',
  'saya',
  'pribadi',
  'diri sendiri',
  'catatan pribadi',
  'doa pribadi',
  'doaku'
]);

export function isPersonalDuaTitipan(entry: DuaTitipanItem, travelerName: string): boolean {
  if (entry.isSelf === true) return true;
  if (entry.isSelf === false) return false;
  const req = entry.requester.trim().toLowerCase();
  if (!req) return false;
  const normalizedTraveler = travelerName.trim().toLowerCase();
  if (normalizedTraveler && req === normalizedTraveler) return true;
  return PERSONAL_DUA_LABELS.has(req);
}

export function reorderIdArray(ids: string[], sourceId: string, targetId: string): string[] {
  if (sourceId === targetId) return ids;
  const sourceIndex = ids.indexOf(sourceId);
  const targetIndex = ids.indexOf(targetId);
  if (sourceIndex === -1 || targetIndex === -1) return ids;
  const next = [...ids];
  const [moved] = next.splice(sourceIndex, 1);
  next.splice(targetIndex, 0, moved);
  return next;
}

export function reorderByIds<T extends { id: string }>(
  items: T[],
  sourceId: string,
  targetId: string
): T[] {
  if (sourceId === targetId) return items;
  const sourceIndex = items.findIndex((item) => item.id === sourceId);
  const targetIndex = items.findIndex((item) => item.id === targetId);
  if (sourceIndex === -1 || targetIndex === -1) return items;
  const next = [...items];
  const [moved] = next.splice(sourceIndex, 1);
  next.splice(targetIndex, 0, moved);
  return next;
}

export function resolveOrderedPackingItems(
  seedItems: PackingItem[],
  customItems: PackingItem[],
  deletedSeedIds: string[],
  overrides: Record<string, PackingItemOverride>,
  order: string[]
): PackingItem[] {
  const deletedSet = new Set(deletedSeedIds);
  const activeSeeds = seedItems
    .filter((item) => !deletedSet.has(item.id))
    .map((item) => {
      const override = overrides[item.id];
      if (!override) return item;
      return {
        ...item,
        label: override.label,
        category: override.category,
        note: override.note,
        isCustom: false
      };
    });

  const combined = [...activeSeeds, ...customItems];
  if (order.length === 0) return combined;

  const byId = new Map<string, PackingItem>();
  for (const item of combined) {
    byId.set(item.id, item);
  }

  const ordered: PackingItem[] = [];
  const seen = new Set<string>();
  for (const id of order) {
    const item = byId.get(id);
    if (item && !seen.has(id)) {
      ordered.push(item);
      seen.add(id);
    }
  }
  for (const item of combined) {
    if (!seen.has(item.id)) {
      ordered.push(item);
    }
  }
  return ordered;
}

function normalizePackingItemOverrides(raw: unknown): Record<string, PackingItemOverride> {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {};
  const result: Record<string, PackingItemOverride> = {};
  for (const [id, entry] of Object.entries(raw as Record<string, unknown>)) {
    if (!id || !entry || typeof entry !== 'object' || Array.isArray(entry)) continue;
    const obj = entry as Record<string, unknown>;
    const label = typeof obj.label === 'string' ? obj.label.trim() : '';
    const category =
      typeof obj.category === 'string' && VALID_PACKING_CATEGORIES.has(obj.category as PackingCategory)
        ? (obj.category as PackingCategory)
        : null;
    if (!label || !category) continue;
    const note = typeof obj.note === 'string' && obj.note.trim() ? obj.note.trim() : undefined;
    result[id] = note ? { label, category, note } : { label, category };
  }
  return result;
}

function normalizePackingOrder(raw: unknown): string[] {
  if (!Array.isArray(raw)) return [];
  const seen = new Set<string>();
  const result: string[] = [];
  for (const item of raw) {
    if (typeof item === 'string' && item.trim() && !seen.has(item)) {
      seen.add(item);
      result.push(item);
    }
  }
  return result;
}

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
    .map((entry) => {
      const isSelf = typeof entry.isSelf === 'boolean' ? entry.isSelf : undefined;
      const rawRequester = typeof entry.requester === 'string' ? entry.requester : '';
      const requester = rawRequester.trim() || (isSelf === true ? "My Du'a" : '');
      return {
        id: typeof entry.id === 'string' ? entry.id : `dua-titipan-${Date.now()}`,
        requester,
        duaText: typeof entry.duaText === 'string' ? entry.duaText : '',
        notes: typeof entry.notes === 'string' && entry.notes.trim() ? entry.notes : undefined,
        ...(isSelf !== undefined ? { isSelf } : {}),
        prayed: entry.prayed === true,
        prayedCount:
          typeof entry.prayedCount === 'number' && Number.isFinite(entry.prayedCount) && entry.prayedCount >= 0
            ? Math.floor(entry.prayedCount)
            : entry.prayed === true
              ? 1
              : 0,
        createdAt:
          typeof entry.createdAt === 'string' ? entry.createdAt : new Date().toISOString()
      };
    })
    .filter((entry) => entry.requester.length > 0 && entry.duaText.length > 0);
}

export function createDefaultState(): PersistedState {
  return {
    version: 1,
    travelerName: '',
    onboardingCompleted: false,
    checkedPackingIds: [...DEFAULT_CHECKED_PACKING_IDS],
    customPackingItems: [],
    deletedSeedPackingIds: [],
    packingItemOverrides: {},
    packingOrder: [],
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

export function normalizePersistedState(parsed: Partial<PersistedState> & { version: 1 }): PersistedState {
  const todayAst = getAstDateIso();
  const savedDate = typeof parsed.dzikrDateIso === 'string' ? parsed.dzikrDateIso : todayAst;
  const isSameDay = savedDate === todayAst;
  return {
    ...createDefaultState(),
    ...parsed,
    travelerName: typeof parsed.travelerName === 'string' ? parsed.travelerName : '',
    onboardingCompleted:
      typeof parsed.onboardingCompleted === 'boolean' ? parsed.onboardingCompleted : false,
    checkedPackingIds: Array.isArray(parsed.checkedPackingIds)
      ? parsed.checkedPackingIds.filter((id): id is string => typeof id === 'string')
      : [],
    customPackingItems: Array.isArray(parsed.customPackingItems) ? parsed.customPackingItems : [],
    deletedSeedPackingIds: Array.isArray(parsed.deletedSeedPackingIds)
      ? parsed.deletedSeedPackingIds.filter((id): id is string => typeof id === 'string')
      : [],
    packingItemOverrides: normalizePackingItemOverrides(parsed.packingItemOverrides),
    packingOrder: normalizePackingOrder(parsed.packingOrder),
    checkedPrepIds: Array.isArray(parsed.checkedPrepIds)
      ? parsed.checkedPrepIds.filter((id): id is string => typeof id === 'string')
      : [],
    titipanItems: Array.isArray(parsed.titipanItems) ? parsed.titipanItems : [],
    tawafLapCount: typeof parsed.tawafLapCount === 'number' ? parsed.tawafLapCount : 0,
    saiLapCount: typeof parsed.saiLapCount === 'number' ? parsed.saiLapCount : 0,
    arabicFontScale: FONT_SCALES.includes(parsed.arabicFontScale as ArabicFontScale)
      ? (parsed.arabicFontScale as ArabicFontScale)
      : 'md',
    duaTitipanItems: normalizeDuaTitipanItems(parsed.duaTitipanItems),
    dzikrCounts: isSameDay ? normalizeDzikrCounts(parsed.dzikrCounts) : {},
    dzikrDateIso: todayAst
  };
}

export function isValidPersistedState(raw: unknown): raw is PersistedState {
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
    // Never overwrite existing unrecognized storage data automatically
  } catch {
    // Corrupted storage falls back safely in memory without overwriting localStorage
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
        checkedPackingIds: prev.checkedPackingIds.filter((x) => x !== id),
        packingOrder: prev.packingOrder.filter((x) => x !== id)
      }));
    },
    [updateState]
  );

  const editPackingItem = useCallback(
    (id: string, input: { label: string; category: PackingCategory; note?: string }) => {
      const label = input.label.trim();
      if (!label) return;
      const note = input.note?.trim() || undefined;
      updateState((prev) => {
        const isCustom = prev.customPackingItems.some((item) => item.id === id);
        if (isCustom) {
          return {
            ...prev,
            customPackingItems: prev.customPackingItems.map((item) =>
              item.id === id ? { ...item, label, category: input.category, note } : item
            )
          };
        }
        return {
          ...prev,
          packingItemOverrides: {
            ...prev.packingItemOverrides,
            [id]: note ? { label, category: input.category, note } : { label, category: input.category }
          }
        };
      });
    },
    [updateState]
  );

  const deletePackingItem = useCallback(
    (id: string) => {
      updateState((prev) => {
        const isCustom = prev.customPackingItems.some((item) => item.id === id);
        if (isCustom) {
          return {
            ...prev,
            customPackingItems: prev.customPackingItems.filter((item) => item.id !== id),
            checkedPackingIds: prev.checkedPackingIds.filter((x) => x !== id),
            packingOrder: prev.packingOrder.filter((x) => x !== id)
          };
        }
        const nextOverrides = { ...prev.packingItemOverrides };
        delete nextOverrides[id];
        const nextDeleted = prev.deletedSeedPackingIds.includes(id)
          ? prev.deletedSeedPackingIds
          : [...prev.deletedSeedPackingIds, id];
        return {
          ...prev,
          deletedSeedPackingIds: nextDeleted,
          packingItemOverrides: nextOverrides,
          checkedPackingIds: prev.checkedPackingIds.filter((x) => x !== id),
          packingOrder: prev.packingOrder.filter((x) => x !== id)
        };
      });
    },
    [updateState]
  );

  const restoreDefaultPackingItems = useCallback(() => {
    updateState((prev) => ({
      ...prev,
      deletedSeedPackingIds: [],
      packingItemOverrides: {}
    }));
  }, [updateState]);

  const reorderPackingItems = useCallback(
    (sourceId: string, targetId: string) => {
      if (sourceId === targetId) return;
      updateState((prev) => {
        const currentOrderedIds = resolveOrderedPackingItems(
          SEED_PACKING_ITEMS,
          prev.customPackingItems,
          prev.deletedSeedPackingIds,
          prev.packingItemOverrides,
          prev.packingOrder
        ).map((item) => item.id);
        const nextOrder = reorderIdArray(currentOrderedIds, sourceId, targetId);
        return {
          ...prev,
          packingOrder: nextOrder
        };
      });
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

  const reorderTitipanItems = useCallback(
    (sourceId: string, targetId: string) => {
      if (sourceId === targetId) return;
      updateState((prev) => ({
        ...prev,
        titipanItems: reorderByIds(prev.titipanItems, sourceId, targetId)
      }));
    },
    [updateState]
  );

  const addDuaTitipanItem = useCallback(
    (input: { requester: string; duaText: string; notes?: string; isSelf?: boolean }) => {
      const isSelf = input.isSelf === true;
      const req = input.requester.trim() || (isSelf ? "My Du'a" : '');
      const text = input.duaText.trim();
      if (!req || !text) return;
      const newEntry: DuaTitipanItem = {
        id: `dua-titipan-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        requester: req,
        duaText: text,
        notes: input.notes?.trim() || undefined,
        ...(input.isSelf !== undefined ? { isSelf: input.isSelf } : {}),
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
    (entries: Array<{ requester: string; duaText: string; notes?: string; isSelf?: boolean }>) => {
      const valid = entries
        .map((entry) => {
          const isSelf = entry.isSelf === true;
          return {
            requester: entry.requester.trim() || (isSelf ? "My Du'a" : ''),
            duaText: entry.duaText.trim(),
            notes: entry.notes?.trim() || undefined,
            isSelf: entry.isSelf
          };
        })
        .filter((entry) => entry.requester.length > 0 && entry.duaText.length > 0);
      if (valid.length === 0) return;
      const now = Date.now();
      const createdAt = new Date(now).toISOString();
      const newEntries: DuaTitipanItem[] = valid.map((entry, idx) => ({
        id: `dua-titipan-${now}-${idx}-${Math.random().toString(36).slice(2, 6)}`,
        requester: entry.requester,
        duaText: entry.duaText,
        notes: entry.notes,
        ...(entry.isSelf !== undefined ? { isSelf: entry.isSelf } : {}),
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
    (
      id: string,
      input: { requester: string; duaText: string; notes?: string; isSelf?: boolean }
    ) => {
      const isSelf = input.isSelf === true;
      const req = input.requester.trim() || (isSelf ? "My Du'a" : '');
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
                notes: input.notes?.trim() || undefined,
                ...(input.isSelf !== undefined ? { isSelf: input.isSelf } : {})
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

  const reorderDuaTitipanItems = useCallback(
    (sourceId: string, targetId: string) => {
      if (sourceId === targetId) return;
      updateState((prev) => ({
        ...prev,
        duaTitipanItems: reorderByIds(prev.duaTitipanItems, sourceId, targetId)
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
    editPackingItem,
    deletePackingItem,
    restoreDefaultPackingItems,
    reorderPackingItems,
    addTitipanItem,
    addBulkTitipan,
    editTitipanItem,
    toggleTitipanBought,
    toggleTitipanPacked,
    deleteTitipanItem,
    reorderTitipanItems,
    addDuaTitipanItem,
    addBulkDuaTitipan,
    editDuaTitipanItem,
    toggleDuaTitipanPrayed,
    resetAllDuaTitipanChecks,
    deleteDuaTitipanItem,
    reorderDuaTitipanItems,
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
