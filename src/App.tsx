import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  DeviceMobile,
  DownloadSimple,
  FloppyDisk,
  Moon,
  Sun,
  WifiSlash,
  X
} from '@phosphor-icons/react';
import { BackupModal } from './components/BackupModal';
import { BulkImportModal } from './components/BulkImportModal';
import { DuaTab } from './components/DuaTab';
import { FloatingNav } from './components/FloatingNav';
import { InstallGuideContent } from './components/InstallGuideContent';
import { ItineraryTab } from './components/ItineraryTab';
import { ModalDialog } from './components/ModalDialog';
import { OnboardingModal } from './components/OnboardingModal';
import { PackingTab } from './components/PackingTab';
import { TitipanTab } from './components/TitipanTab';
import { useAppState } from './hooks/useAppState';
import type { BulkParseTarget, TabId } from './types';
import { formatDualClock, getAstPeriod, getDefaultTripDayIndex } from './utils/clock';
import {
  detectInstallPlatform,
  isStandaloneMode,
  type BeforeInstallPromptEvent
} from './utils/pwa';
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

export function App() {
  const {
    state,
    togglePrepTask,
    togglePackingItem,
    addCustomPackingItem,
    addBulkCustomPacking,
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
  } = useAppState();

  const [activeTab, setActiveTab] = useState<TabId>(() => parseTabFromHash());
  const [selectedDayIndex, setSelectedDayIndex] = useState<number>(() =>
    getDefaultTripDayIndex()
  );
  const [highlightDuaId, setHighlightDuaId] = useState<string | null>(null);
  const [backupOpen, setBackupOpen] = useState(false);
  const [bulkImportTarget, setBulkImportTarget] = useState<BulkParseTarget | null>(null);
  const [installGuideOpen, setInstallGuideOpen] = useState(false);
  const [scheme, setScheme] = useState<ColorScheme>(() => getResolvedScheme());
  const [nowMs, setNowMs] = useState(() => Date.now());
  const [isOnline, setIsOnline] = useState(() =>
    typeof navigator === 'undefined' ? true : navigator.onLine
  );
  const [standalone, setStandalone] = useState(() => isStandaloneMode());
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [installState, setInstallState] = useState<'idle' | 'accepted' | 'dismissed'>('idle');
  const [showInstallBanner, setShowInstallBanner] = useState(() => {
    if (isStandaloneMode()) return false;
    try {
      return localStorage.getItem(A2HS_DISMISSED_KEY) !== '1';
    } catch {
      return true;
    }
  });

  const clock = formatDualClock(nowMs);
  const astPeriod = getAstPeriod(nowMs);
  const platform = detectInstallPlatform();

  const modifiedDefaultPackingCount = useMemo(
    () => ({
      deleted: state.deletedSeedPackingIds.length,
      edited: Object.keys(state.packingItemOverrides).length
    }),
    [state.deletedSeedPackingIds, state.packingItemOverrides]
  );

  useEffect(() => {
    const id = setInterval(() => {
      setNowMs(Date.now());
    }, 15_000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  useEffect(() => {
    const handleBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };
    const handleAppInstalled = () => {
      setDeferredPrompt(null);
      setInstallState('accepted');
      setStandalone(true);
      setShowInstallBanner(false);
    };
    window.addEventListener('beforeinstallprompt', handleBeforeInstall);
    window.addEventListener('appinstalled', handleAppInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, []);

  const handleTriggerNativeInstall = useCallback(async () => {
    if (!deferredPrompt) return;
    await deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    setInstallState(outcome);
    if (outcome === 'accepted') {
      setDeferredPrompt(null);
      setShowInstallBanner(false);
    }
  }, [deferredPrompt]);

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
          <div className="flex min-w-0 items-center gap-1.5">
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

            {!isOnline && (
              <span
                role="status"
                aria-label="Offline mode active"
                className="inline-flex min-h-[32px] shrink-0 items-center gap-1 rounded-full bg-[var(--color-warning-subtle)] px-2.5 text-[10px] font-bold uppercase tracking-wider text-[var(--color-warning)]"
              >
                <WifiSlash size={12} weight="bold" aria-hidden="true" />
                Offline
              </span>
            )}
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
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
              aria-label="Profile, backup, and restore local data"
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-[12px] border border-[var(--color-border)] bg-[var(--color-surface-card)] text-[var(--color-foreground)] active:opacity-80"
            >
              <FloppyDisk size={20} weight="duotone" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Guided Add to Home Screen Banner */}
        {!standalone && state.onboardingCompleted && showInstallBanner && (
          <aside className="mb-3 rounded-[16px] border border-[var(--color-border)] bg-[var(--color-secondary)] p-3.5">
            <div className="flex items-start gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[12px] bg-[var(--color-primary-subtle)] text-[var(--color-primary)]">
                <DeviceMobile size={20} weight="duotone" aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-[12px] font-bold text-[var(--color-foreground)]">
                  Install as an app for offline Umrah access
                </p>
                <p className="mt-0.5 text-[11px] font-medium leading-snug text-[var(--color-foreground-muted)]">
                  Add to Home Screen so your data stays safe and opens without internet inside the Haram.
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
            </div>
            <div className="mt-2.5 flex gap-2">
              {deferredPrompt ? (
                <button
                  type="button"
                  onClick={() => void handleTriggerNativeInstall()}
                  className="inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-[12px] bg-[var(--color-primary)] px-3 text-[12px] font-bold text-[var(--color-on-primary)] active:opacity-85"
                >
                  <DownloadSimple size={15} weight="bold" aria-hidden="true" />
                  Install App
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setInstallGuideOpen(true)}
                  className="inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-[12px] bg-[var(--color-primary)] px-3 text-[12px] font-bold text-[var(--color-on-primary)] active:opacity-85"
                >
                  See Install Steps
                </button>
              )}
            </div>
          </aside>
        )}

        {/* Active Tab View */}
        <main>
          {activeTab === 'itinerary' && (
            <ItineraryTab
              travelerName={state.travelerName}
              selectedDayIndex={selectedDayIndex}
              nowMs={nowMs}
              onSelectDay={setSelectedDayIndex}
              checkedPrepIds={state.checkedPrepIds}
              onTogglePrep={togglePrepTask}
              onOpenDua={handleOpenDuaFromItinerary}
            />
          )}

          {activeTab === 'pack' && (
            <PackingTab
              travelerName={state.travelerName}
              checkedIds={state.checkedPackingIds}
              customItems={state.customPackingItems}
              deletedSeedIds={state.deletedSeedPackingIds}
              itemOverrides={state.packingItemOverrides}
              itemOrder={state.packingOrder}
              onToggleItem={togglePackingItem}
              onAddCustomItem={addCustomPackingItem}
              onEditItem={editPackingItem}
              onDeleteItem={deletePackingItem}
              onReorderItems={reorderPackingItems}
              onOpenBulkImport={() => setBulkImportTarget('packing')}
            />
          )}

          {activeTab === 'titipan' && (
            <TitipanTab
              travelerName={state.travelerName}
              items={state.titipanItems}
              onAdd={addTitipanItem}
              onEdit={editTitipanItem}
              onToggleBought={toggleTitipanBought}
              onTogglePacked={toggleTitipanPacked}
              onDelete={deleteTitipanItem}
              onReorder={reorderTitipanItems}
              duaItems={state.duaTitipanItems}
              onAddDua={addDuaTitipanItem}
              onEditDua={editDuaTitipanItem}
              onToggleDuaPrayed={toggleDuaTitipanPrayed}
              onResetAllDuaChecks={resetAllDuaTitipanChecks}
              onDeleteDua={deleteDuaTitipanItem}
              onReorderDua={reorderDuaTitipanItems}
              onOpenBulkImportOlehOleh={() => setBulkImportTarget('oleh-oleh')}
              onOpenBulkImportDuaTitipan={() => setBulkImportTarget('dua-titipan')}
            />
          )}

          {activeTab === 'dua' && (
            <DuaTab
              travelerName={state.travelerName}
              activeDayIndex={selectedDayIndex}
              astPeriod={astPeriod}
              astTimeLabel={clock.ast}
              arabicFontScale={state.arabicFontScale}
              onStepFont={stepArabicFont}
              tawafLapCount={state.tawafLapCount}
              saiLapCount={state.saiLapCount}
              onIncrementTawaf={incrementTawaf}
              onResetTawaf={resetTawaf}
              onIncrementSai={incrementSai}
              onResetSai={resetSai}
              dzikrCounts={state.dzikrCounts}
              onIncrementDzikr={incrementDzikr}
              onResetDzikr={resetDzikr}
              onResetDzikrGroup={resetDzikrGroup}
              duaTitipanItems={state.duaTitipanItems}
              onAddDuaTitipan={addDuaTitipanItem}
              onEditDuaTitipan={editDuaTitipanItem}
              onToggleDuaTitipanPrayed={toggleDuaTitipanPrayed}
              onResetAllDuaTitipanChecks={resetAllDuaTitipanChecks}
              onDeleteDuaTitipan={deleteDuaTitipanItem}
              onReorderDuaTitipan={reorderDuaTitipanItems}
              onOpenBulkImportDuaTitipan={() => setBulkImportTarget('dua-titipan')}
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
        travelerName={state.travelerName}
        onUpdateName={setTravelerName}
        isStandalone={standalone}
        onOpenInstallGuide={() => setInstallGuideOpen(true)}
        modifiedDefaultPackingCount={modifiedDefaultPackingCount}
        onRestoreDefaultPacking={restoreDefaultPackingItems}
        exportJson={exportJson}
        importJson={importJson}
      />

      <BulkImportModal
        open={bulkImportTarget !== null}
        initialTarget={bulkImportTarget ?? 'auto'}
        travelerName={state.travelerName}
        onClose={() => setBulkImportTarget(null)}
        onSaveDuaTitipan={addBulkDuaTitipan}
        onSaveTitipan={addBulkTitipan}
        onSavePacking={addBulkCustomPacking}
      />

      <ModalDialog
        open={installGuideOpen}
        title="Install on Your Home Screen"
        onClose={() => setInstallGuideOpen(false)}
      >
        <InstallGuideContent
          canNativeInstall={deferredPrompt !== null}
          onTriggerNativeInstall={handleTriggerNativeInstall}
          installState={installState}
          platform={platform}
        />
      </ModalDialog>

      <OnboardingModal
        open={!state.onboardingCompleted}
        initialName={state.travelerName}
        isStandalone={standalone}
        canNativeInstall={deferredPrompt !== null}
        installState={installState}
        onTriggerNativeInstall={handleTriggerNativeInstall}
        onComplete={completeOnboarding}
      />
    </div>
  );
}
