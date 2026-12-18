import { useCallback, useEffect, useState } from 'react';
import { DeviceMobile, FloppyDisk, Moon, Sun, X } from '@phosphor-icons/react';
import { BackupModal } from './components/BackupModal';
import { DuaTab } from './components/DuaTab';
import { FloatingNav } from './components/FloatingNav';
import { ItineraryTab } from './components/ItineraryTab';
import { PackingTab } from './components/PackingTab';
import { TitipanTab } from './components/TitipanTab';
import { useAppState } from './hooks/useAppState';
import type { TabId } from './types';
import { formatDualClock, getDefaultTripDayIndex } from './utils/clock';
import {
  applyMetaColorScheme,
  getResolvedScheme,
  getStoredScheme,
  toggleColorScheme,
  type ColorScheme
} from './utils/theme';

const VALID_TABS: TabId[] = ['itinerary', 'pack', 'titipan', 'dua'];
const A2HS_DISMISSED_KEY = 'umrah_a2hs_dismissed';

function parseTabFromHash(): TabId {
  if (typeof window === 'undefined') return 'itinerary';
  const raw = window.location.hash.replace('#', '') as TabId;
  return VALID_TABS.includes(raw) ? raw : 'itinerary';
}

function isStandaloneMode(): boolean {
  if (typeof window === 'undefined') return false;
  const nav = window.navigator as Navigator & { standalone?: boolean };
  return (
    window.matchMedia?.('(display-mode: standalone)').matches === true ||
    nav.standalone === true
  );
}

export function App() {
  const {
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
  } = useAppState();

  const [activeTab, setActiveTab] = useState<TabId>(() => parseTabFromHash());
  const [selectedDayIndex, setSelectedDayIndex] = useState<number>(() =>
    getDefaultTripDayIndex()
  );
  const [highlightDuaId, setHighlightDuaId] = useState<string | null>(null);
  const [backupOpen, setBackupOpen] = useState(false);
  const [scheme, setScheme] = useState<ColorScheme>(() => getResolvedScheme());
  const [clock, setClock] = useState(() => formatDualClock(Date.now()));
  const [showInstallBanner, setShowInstallBanner] = useState(() => {
    if (isStandaloneMode()) return false;
    try {
      return localStorage.getItem(A2HS_DISMISSED_KEY) !== '1';
    } catch {
      return true;
    }
  });

  useEffect(() => {
    const id = setInterval(() => {
      setClock(formatDualClock(Date.now()));
    }, 15_000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const handleHashChange = () => {
      setActiveTab(parseTabFromHash());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    const mql = window.matchMedia?.('(prefers-color-scheme: dark)');
    const syncTheme = () => {
      applyMetaColorScheme(getStoredScheme());
      setScheme(getResolvedScheme());
    };
    const handleStorage = (e: StorageEvent) => {
      if (e.key === 'color-scheme') syncTheme();
    };
    mql?.addEventListener('change', syncTheme);
    window.addEventListener('storage', handleStorage);
    return () => {
      mql?.removeEventListener('change', syncTheme);
      window.removeEventListener('storage', handleStorage);
    };
  }, []);

  const handleSelectTab = useCallback((tab: TabId) => {
    setActiveTab(tab);
    if (window.location.hash !== `#${tab}`) {
      window.history.replaceState(null, '', `#${tab}`);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleOpenDuaFromItinerary = useCallback(
    (duaId: string) => {
      setHighlightDuaId(duaId);
      handleSelectTab('dua');
    },
    [handleSelectTab]
  );

  const handleClearHighlight = useCallback(() => {
    setHighlightDuaId(null);
  }, []);

  const handleToggleScheme = () => {
    const next = toggleColorScheme();
    setScheme(next);
  };

  const dismissInstallBanner = () => {
    setShowInstallBanner(false);
    try {
      localStorage.setItem(A2HS_DISMISSED_KEY, '1');
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <div className="min-h-dvh bg-[var(--color-background)] text-[var(--color-foreground)]">
      <div
        className="mx-auto w-full max-w-[480px] px-5"
        style={{
          paddingTop: 'calc(14px + env(safe-area-inset-top))',
          paddingBottom: 'calc(112px + env(safe-area-inset-bottom))'
        }}
      >
        {/* Compact Top Utility Strip */}
        <div className="mb-3 flex items-center justify-between gap-2">
          <div
            aria-label="Dual timezone clock"
            className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--color-surface-card)] px-3.5 text-[11px] font-bold tabular-nums"
          >
            <span className="text-[var(--color-foreground-muted)]">WIB</span>
            <span className="text-[var(--color-foreground)]">{clock.wib}</span>
            <span aria-hidden="true" className="text-[var(--color-border)]">
              |
            </span>
            <span className="text-[var(--color-primary)]">AST</span>
            <span className="text-[var(--color-foreground)]">{clock.ast}</span>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={handleToggleScheme}
              aria-label={scheme === 'dark' ? 'Switch to daylight theme' : 'Switch to Fajr dark theme'}
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-[12px] border border-[var(--color-border)] bg-[var(--color-surface-card)] text-[var(--color-foreground)] active:opacity-80"
            >
              {scheme === 'dark' ? (
                <Sun size={20} weight="duotone" aria-hidden="true" />
              ) : (
                <Moon size={20} weight="duotone" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setBackupOpen(true)}
              aria-label="Backup and restore local data"
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-[12px] border border-[var(--color-border)] bg-[var(--color-surface-card)] text-[var(--color-foreground)] active:opacity-80"
            >
              <FloppyDisk size={20} weight="duotone" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* One-time Add to Home Screen Banner */}
        {showInstallBanner && (
          <aside className="mb-3 flex items-start gap-3 rounded-[16px] border border-[var(--color-border)] bg-[var(--color-secondary)] p-3.5">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[12px] bg-[var(--color-primary-subtle)] text-[var(--color-primary)]">
              <DeviceMobile size={20} weight="duotone" aria-hidden="true" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[12px] font-bold text-[var(--color-foreground)]">
                Add to Home Screen for 9-day storage
              </p>
              <p className="mt-0.5 text-[11px] font-medium leading-snug text-[var(--color-foreground-muted)]">
                Tap Share / Menu then Add to Home Screen so offline storage persists across the entire trip.
              </p>
            </div>
            <button
              type="button"
              onClick={dismissInstallBanner}
              aria-label="Dismiss install reminder"
              className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-[10px] text-[var(--color-foreground-muted)]"
            >
              <X size={16} weight="bold" aria-hidden="true" />
            </button>
          </aside>
        )}

        {/* Active Tab View */}
        <main>
          {activeTab === 'itinerary' && (
            <ItineraryTab
              selectedDayIndex={selectedDayIndex}
              onSelectDay={setSelectedDayIndex}
              checkedPrepIds={state.checkedPrepIds}
              onTogglePrep={togglePrepTask}
              onOpenDua={handleOpenDuaFromItinerary}
            />
          )}

          {activeTab === 'pack' && (
            <PackingTab
              checkedIds={state.checkedPackingIds}
              customItems={state.customPackingItems}
              onToggleItem={togglePackingItem}
              onAddCustomItem={addCustomPackingItem}
              onRemoveCustomItem={removeCustomPackingItem}
            />
          )}

          {activeTab === 'titipan' && (
            <TitipanTab
              items={state.titipanItems}
              onAdd={addTitipanItem}
              onEdit={editTitipanItem}
              onToggleBought={toggleTitipanBought}
              onTogglePacked={toggleTitipanPacked}
              onDelete={deleteTitipanItem}
            />
          )}

          {activeTab === 'dua' && (
            <DuaTab
              activeDayIndex={selectedDayIndex}
              arabicFontScale={state.arabicFontScale}
              onStepFont={stepArabicFont}
              tawafLapCount={state.tawafLapCount}
              saiLapCount={state.saiLapCount}
              onIncrementTawaf={incrementTawaf}
              onResetTawaf={resetTawaf}
              onIncrementSai={incrementSai}
              onResetSai={resetSai}
              highlightId={highlightDuaId}
              onClearHighlight={handleClearHighlight}
            />
          )}
        </main>
      </div>

      <FloatingNav activeTab={activeTab} onSelect={handleSelectTab} />

      <BackupModal
        open={backupOpen}
        onClose={() => setBackupOpen(false)}
        exportJson={exportJson}
        importJson={importJson}
      />
    </div>
  );
}
