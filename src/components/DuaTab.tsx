import { useEffect, useState } from 'react';
import {
  ArrowCounterClockwise,
  Check,
  Copy,
  Minus,
  MoonStars,
  Plus,
  SunHorizon
} from '@phosphor-icons/react';
import { DUA_CARDS, FIQH_RULINGS, RUKUN_UMRAH, WAJIB_UMRAH_SUMMARY } from '../data/dua';
import { ALMATSURAT_ITEMS, MORNING_EVENING_ITEMS, SHALAWAT_ITEMS } from '../data/dzikr';
import type { ArabicFontScale, DuaTitipanItem } from '../types';
import { copyTextWithFallback } from '../utils/clipboard';
import type { AstPeriod } from '../utils/clock';
import { DuaTitipanSection } from './DuaTitipanSection';
import { DzikrCounterCard } from './DzikrCounterCard';
import { ModalDialog } from './ModalDialog';
import { ShalatSunnahSection } from './ShalatSunnahSection';

type DuaSection = 'dua' | 'shalat' | 'rulings' | 'rukun';
type DuaSubFilter = 'umrah' | 'almatsurat' | 'morning-evening' | 'shalawat' | 'titipan';

const FONT_PX_MAP: Record<ArabicFontScale, number> = {
  sm: 22,
  md: 26,
  lg: 31,
  xl: 36
};

interface DuaTabProps {
  travelerName: string;
  activeDayIndex: number;
  astPeriod: AstPeriod;
  astTimeLabel: string;
  arabicFontScale: ArabicFontScale;
  onStepFont: (delta: -1 | 1) => void;
  tawafLapCount: number;
  saiLapCount: number;
  onIncrementTawaf: () => void;
  onResetTawaf: () => void;
  onIncrementSai: () => void;
  onResetSai: () => void;
  dzikrCounts: Record<string, number>;
  onIncrementDzikr: (id: string, targetCount: number | null) => void;
  onResetDzikr: (id: string) => void;
  onResetDzikrGroup: (ids: string[]) => void;
  duaTitipanItems: DuaTitipanItem[];
  onAddDuaTitipan: (input: {
    requester: string;
    duaText: string;
    notes?: string;
    isSelf?: boolean;
  }) => void;
  onEditDuaTitipan: (
    id: string,
    input: { requester: string; duaText: string; notes?: string; isSelf?: boolean }
  ) => void;
  onToggleDuaTitipanPrayed: (id: string) => void;
  onResetAllDuaTitipanChecks: () => void;
  onDeleteDuaTitipan: (id: string) => void;
  onReorderDuaTitipan: (sourceId: string, targetId: string) => void;
  onOpenBulkImportDuaTitipan: () => void;
  highlightId: string | null;
  onClearHighlight: () => void;
}

export function DuaTab({
  travelerName,
  activeDayIndex,
  astPeriod,
  astTimeLabel,
  arabicFontScale,
  onStepFont,
  tawafLapCount,
  saiLapCount,
  onIncrementTawaf,
  onResetTawaf,
  onIncrementSai,
  onResetSai,
  dzikrCounts,
  onIncrementDzikr,
  onResetDzikr,
  onResetDzikrGroup,
  duaTitipanItems,
  onAddDuaTitipan,
  onEditDuaTitipan,
  onToggleDuaTitipanPrayed,
  onResetAllDuaTitipanChecks,
  onDeleteDuaTitipan,
  onReorderDuaTitipan,
  onOpenBulkImportDuaTitipan,
  highlightId,
  onClearHighlight
}: DuaTabProps) {
  const [section, setSection] = useState<DuaSection>('dua');
  const [duaSubFilter, setDuaSubFilter] = useState<DuaSubFilter>('umrah');
  const [dayFilter, setDayFilter] = useState<'all' | 'today'>('all');
  const [copiedCardId, setCopiedCardId] = useState<string | null>(null);
  const [fallbackPrompt, setFallbackPrompt] = useState<string | null>(null);

  useEffect(() => {
    if (!highlightId) return;
    const isRuling = FIQH_RULINGS.some((r) => r.id === highlightId);
    setSection(isRuling ? 'rulings' : 'dua');
    if (!isRuling) {
      setDuaSubFilter('umrah');
    }
    setDayFilter('all');

    const timer = setTimeout(() => {
      const target = document.getElementById(highlightId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 60);

    const clearTimer = setTimeout(() => {
      onClearHighlight();
    }, 3200);

    return () => {
      clearTimeout(timer);
      clearTimeout(clearTimer);
    };
  }, [highlightId, onClearHighlight]);

  const handleCopyPrompt = (cardId: string, promptText: string) => {
    void copyTextWithFallback(promptText).then((result) => {
      if (result === 'fallback') {
        setFallbackPrompt(promptText);
      } else {
        setCopiedCardId(cardId);
        setTimeout(() => {
          setCopiedCardId((cur) => (cur === cardId ? null : cur));
        }, 2500);
      }
    });
  };

  const visibleDuas =
    dayFilter === 'today'
      ? DUA_CARDS.filter((d) => d.days.includes(activeDayIndex))
      : DUA_CARDS;

  const visibleRulings =
    dayFilter === 'today'
      ? FIQH_RULINGS.filter((r) => r.days.includes(activeDayIndex))
      : FIQH_RULINGS;

  const activeMorningEveningItems = MORNING_EVENING_ITEMS.filter(
    (item) => item.period === astPeriod
  );

  const almatsuratDoneCount = ALMATSURAT_ITEMS.filter(
    (item) => item.targetCount !== null && (dzikrCounts[item.id] ?? 0) >= item.targetCount
  ).length;

  const morningEveningDoneCount = activeMorningEveningItems.filter(
    (item) => item.targetCount !== null && (dzikrCounts[item.id] ?? 0) >= item.targetCount
  ).length;

  const arabicPx = FONT_PX_MAP[arabicFontScale];

  return (
    <div className="space-y-3">
      <header className="pt-1">
        <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--color-foreground-muted)]">
          {travelerName ? `${travelerName} · ` : ''}MAZHAB SYAFI&apos;I · OFFLINE
        </p>
        <div className="mt-0.5 flex items-center justify-between gap-3">
          <h1 className="text-[28px] font-bold leading-tight tracking-tight">
            Sunnah &amp; Du&apos;a
          </h1>

          {/* A- / A+ Arabic Text Scaler */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => onStepFont(-1)}
              disabled={arabicFontScale === 'sm'}
              aria-label="Decrease Arabic font size"
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-[12px] border border-[var(--color-border)] bg-[var(--color-surface-card)] text-[13px] font-extrabold text-[var(--color-foreground)] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Minus size={14} weight="bold" aria-hidden="true" />
              <span className="ml-0.5">A</span>
            </button>
            <button
              type="button"
              onClick={() => onStepFont(1)}
              disabled={arabicFontScale === 'xl'}
              aria-label="Increase Arabic font size"
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-[12px] border border-[var(--color-border)] bg-[var(--color-surface-card)] text-[13px] font-extrabold text-[var(--color-foreground)] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Plus size={14} weight="bold" aria-hidden="true" />
              <span className="ml-0.5">A</span>
            </button>
          </div>
        </div>
      </header>

      {/* Saturated Emerald Hero Card: 7-Lap Tawaf & Sa'i Counter (REQ-7) */}
      <section className="rounded-[28px] bg-[var(--color-primary)] p-4 text-[var(--color-on-primary)]">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-bold uppercase tracking-wider opacity-85">
            7-LAP RITUAL COUNTER
          </span>
          <span className="text-[11px] font-semibold opacity-80">Saved offline</span>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-2.5">
          {/* Tawaf Counter */}
          <div className="rounded-[18px] bg-white/12 p-3">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider opacity-90">
                Tawaf
              </span>
              <button
                type="button"
                onClick={onResetTawaf}
                aria-label="Reset Tawaf lap counter"
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-[10px] bg-white/10 text-white active:opacity-75"
              >
                <ArrowCounterClockwise size={14} weight="bold" aria-hidden="true" />
              </button>
            </div>
            <div className="mt-1 flex items-baseline gap-1 tabular-nums">
              <span className="text-[34px] font-black leading-none">{tawafLapCount}</span>
              <span className="text-[13px] font-bold opacity-80">/ 7</span>
            </div>
            <button
              type="button"
              onClick={onIncrementTawaf}
              className="mt-2.5 flex min-h-[44px] w-full cursor-pointer items-center justify-center rounded-[12px] bg-white text-[13px] font-bold text-[#164E3F] active:opacity-85"
            >
              +1 Lap
            </button>
          </div>

          {/* Sa'i Counter */}
          <div className="rounded-[18px] bg-white/12 p-3">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider opacity-90">
                Sa&apos;i
              </span>
              <button
                type="button"
                onClick={onResetSai}
                aria-label="Reset Sa'i lap counter"
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-[10px] bg-white/10 text-white active:opacity-75"
              >
                <ArrowCounterClockwise size={14} weight="bold" aria-hidden="true" />
              </button>
            </div>
            <div className="mt-1 flex items-baseline gap-1 tabular-nums">
              <span className="text-[34px] font-black leading-none">{saiLapCount}</span>
              <span className="text-[13px] font-bold opacity-80">/ 7</span>
            </div>
            <button
              type="button"
              onClick={onIncrementSai}
              className="mt-2.5 flex min-h-[44px] w-full cursor-pointer items-center justify-center rounded-[12px] bg-white text-[13px] font-bold text-[#164E3F] active:opacity-85"
            >
              +1 Leg
            </button>
          </div>
        </div>
      </section>

      {/* Segmented Control + Day Filter */}
      <div className="space-y-2">
        <div
          role="tablist"
          aria-label="Guide sections"
          className="grid grid-cols-4 gap-1 rounded-[16px] border border-[var(--color-border)] bg-[var(--color-surface-card)] p-1"
        >
          {(
            [
              { id: 'dua', label: 'Du\'a' },
              { id: 'shalat', label: 'Shalat' },
              { id: 'rulings', label: 'Fiqh' },
              { id: 'rukun', label: 'Rukun' }
            ] as { id: DuaSection; label: string }[]
          ).map((tab) => {
            const active = section === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSection(tab.id)}
                className="min-h-[44px] cursor-pointer rounded-[12px] px-1.5 text-[12px] font-bold transition-colors"
                style={{
                  backgroundColor: active ? 'var(--color-primary)' : 'transparent',
                  color: active ? 'var(--color-on-primary)' : 'var(--color-foreground)'
                }}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {section === 'dua' && (
          <div className="space-y-2">
            <div
              role="group"
              aria-label="Du'a categories"
              className="no-scrollbar flex gap-2 overflow-x-auto py-0.5"
            >
              {(
                [
                  { id: 'umrah', label: "Umrah Du'a" },
                  { id: 'almatsurat', label: "Al-Ma'tsurat" },
                  {
                    id: 'morning-evening',
                    label: astPeriod === 'morning' ? "Morning Du'a" : "Evening Du'a"
                  },
                  { id: 'shalawat', label: 'Shalawat' },
                  { id: 'titipan', label: "Du'a Titipan" }
                ] as { id: DuaSubFilter; label: string }[]
              ).map((opt) => {
                const active = duaSubFilter === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setDuaSubFilter(opt.id)}
                    aria-pressed={active}
                    className="flex min-h-[44px] shrink-0 cursor-pointer items-center rounded-full border px-3.5 text-[12px] font-bold transition-colors"
                    style={{
                      backgroundColor: active
                        ? 'var(--color-primary)'
                        : 'var(--color-surface-card)',
                      borderColor: active ? 'var(--color-primary)' : 'var(--color-border)',
                      color: active ? 'var(--color-on-primary)' : 'var(--color-foreground)'
                    }}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>

            {duaSubFilter === 'umrah' && (
              <div className="flex gap-2">
                {(
                  [
                    { id: 'all', label: 'All Days' },
                    { id: 'today', label: 'Selected Day' }
                  ] as const
                ).map((opt) => {
                  const active = dayFilter === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setDayFilter(opt.id)}
                      aria-pressed={active}
                      className="min-h-[40px] cursor-pointer rounded-full border px-3.5 text-[12px] font-bold transition-colors"
                      style={{
                        backgroundColor: active
                          ? 'var(--color-secondary)'
                          : 'var(--color-surface-card)',
                        borderColor: active ? 'var(--color-primary)' : 'var(--color-border)',
                        color: 'var(--color-foreground)'
                      }}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {section === 'rulings' && (
          <div className="flex gap-2">
            {(
              [
                { id: 'all', label: 'All Days' },
                { id: 'today', label: 'Selected Day' }
              ] as const
            ).map((opt) => {
              const active = dayFilter === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setDayFilter(opt.id)}
                  aria-pressed={active}
                  className="min-h-[40px] cursor-pointer rounded-full border px-3.5 text-[12px] font-bold transition-colors"
                  style={{
                    backgroundColor: active
                      ? 'var(--color-secondary)'
                      : 'var(--color-surface-card)',
                    borderColor: active ? 'var(--color-primary)' : 'var(--color-border)',
                    color: 'var(--color-foreground)'
                  }}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Section Content */}
      {section === 'dua' && duaSubFilter === 'umrah' && (
        <section className="space-y-3" aria-label="Essential Du'a cards">
          {visibleDuas.length === 0 ? (
            <div
              style={{ boxShadow: 'var(--elevation-level-1)' }}
              className="rounded-[28px] border border-[var(--color-border)] bg-[var(--color-surface-card)] p-5 text-center"
            >
              <p className="text-[13px] font-semibold text-[var(--color-foreground)]">
                No specific ritual du&apos;a mapped to this transit/prep day.
              </p>
              <button
                type="button"
                onClick={() => setDayFilter('all')}
                className="mt-3 inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-[12px] bg-[var(--color-secondary)] px-4 text-[13px] font-bold text-[var(--color-foreground)]"
              >
                Show all {DUA_CARDS.length} du&apos;a cards
              </button>
            </div>
          ) : (
            visibleDuas.map((card) => {
              const isHighlighted = highlightId === card.id;
              const isCopied = copiedCardId === card.id;

              return (
                <article
                  key={card.id}
                  id={card.id}
                  style={{
                    boxShadow: 'var(--elevation-level-1)',
                    borderColor: isHighlighted ? 'var(--color-warning)' : 'var(--color-border)'
                  }}
                  className="rounded-[28px] border bg-[var(--color-surface-card)] p-4 transition-colors"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2 className="text-[14px] font-bold text-[var(--color-foreground)]">
                      {card.moment}
                    </h2>
                    <div className="flex flex-wrap gap-1">
                      {card.days.map((d) => (
                        <span
                          key={d}
                          className="rounded-full bg-[var(--color-secondary)] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[var(--color-foreground-muted)]"
                        >
                          D{d === 8 ? '8-9' : d}
                        </span>
                      ))}
                    </div>
                  </div>

                  {card.variants && card.variants.length > 0 ? (
                    <div className="mt-3 space-y-3">
                      {card.variants.map((variant, vIdx) => (
                        <div
                          key={variant.label}
                          className={
                            vIdx > 0 ? 'border-t border-[var(--color-border)] pt-3' : ''
                          }
                        >
                          <span className="block text-[10px] font-bold uppercase tracking-wider text-[var(--color-primary)]">
                            {variant.label}
                          </span>
                          <div className="mt-1.5 rounded-[16px] bg-[var(--color-surface-muted)] p-4">
                            <p
                              lang="ar"
                              dir="rtl"
                              style={{ fontSize: `${arabicPx}px` }}
                              className="arabic-text text-[var(--color-foreground)]"
                            >
                              {variant.arabic}
                            </p>
                          </div>
                          <p className="mt-2.5 text-[13px] font-semibold italic leading-relaxed text-[var(--color-foreground)]">
                            {variant.latin}
                          </p>
                          <p className="mt-1 text-[12px] font-medium leading-relaxed text-[var(--color-foreground-muted)]">
                            {variant.translation}
                          </p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <>
                      <div className="mt-3 rounded-[16px] bg-[var(--color-surface-muted)] p-4">
                        <p
                          lang="ar"
                          dir="rtl"
                          style={{ fontSize: `${arabicPx}px` }}
                          className="arabic-text text-[var(--color-foreground)]"
                        >
                          {card.arabic}
                        </p>
                      </div>

                      <p className="mt-3 text-[13px] font-semibold italic leading-relaxed text-[var(--color-foreground)]">
                        {card.latin}
                      </p>
                    </>
                  )}

                  <p className="mt-2 text-[12px] font-medium leading-relaxed text-[var(--color-foreground-muted)]">
                    {card.basis}
                  </p>

                  <button
                    type="button"
                    onClick={() => handleCopyPrompt(card.id, card.geminiPrompt)}
                    className="mt-3.5 flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-[12px] border border-[var(--color-border)] bg-[var(--color-secondary)] px-4 text-[13px] font-bold text-[var(--color-foreground)] transition-opacity active:opacity-80"
                  >
                    {isCopied ? (
                      <>
                        <Check size={17} weight="bold" aria-hidden="true" />
                        Prompt copied - paste in Gemini
                      </>
                    ) : (
                      <>
                        <Copy size={17} weight="bold" aria-hidden="true" />
                        Copy Prompt for Gemini
                      </>
                    )}
                  </button>
                </article>
              );
            })
          )}
        </section>
      )}

      {section === 'dua' && duaSubFilter === 'almatsurat' && (
        <section className="space-y-3" aria-label="Al-Ma'tsurat daily remembrance">
          <div className="flex items-center justify-between gap-3 rounded-[20px] border border-[var(--color-border)] bg-[var(--color-secondary)] px-4 py-3">
            <div className="min-w-0">
              <p className="text-[12px] font-bold text-[var(--color-foreground)]">
                Al-Ma&apos;tsurat · {astPeriod === 'morning' ? 'Morning' : 'Evening'} (AST)
              </p>
              <p className="mt-0.5 text-[11px] font-semibold tabular-nums text-[var(--color-foreground-muted)]">
                {almatsuratDoneCount} / {ALMATSURAT_ITEMS.length} completed today ({astTimeLabel} AST)
              </p>
            </div>
            <button
              type="button"
              onClick={() => onResetDzikrGroup(ALMATSURAT_ITEMS.map((i) => i.id))}
              className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center gap-1.5 rounded-[12px] border border-[var(--color-border)] bg-[var(--color-surface-card)] px-3 text-[12px] font-bold text-[var(--color-foreground)] active:opacity-80"
            >
              <ArrowCounterClockwise size={14} weight="bold" aria-hidden="true" />
              Reset All
            </button>
          </div>

          {ALMATSURAT_ITEMS.map((item) => (
            <DzikrCounterCard
              key={item.id}
              item={item}
              astPeriod={astPeriod}
              count={dzikrCounts[item.id] ?? 0}
              arabicPx={arabicPx}
              onIncrement={() => onIncrementDzikr(item.id, item.targetCount)}
              onReset={() => onResetDzikr(item.id)}
            />
          ))}
        </section>
      )}

      {section === 'dua' && duaSubFilter === 'morning-evening' && (
        <section
          className="space-y-3"
          aria-label={astPeriod === 'morning' ? "Morning Du'a" : "Evening Du'a"}
        >
          <div className="flex items-center justify-between gap-3 rounded-[20px] border border-[var(--color-border)] bg-[var(--color-secondary)] px-4 py-3">
            <div className="flex min-w-0 items-center gap-2.5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[12px] bg-[var(--color-primary-subtle)] text-[var(--color-primary)]">
                {astPeriod === 'morning' ? (
                  <SunHorizon size={18} weight="duotone" aria-hidden="true" />
                ) : (
                  <MoonStars size={18} weight="duotone" aria-hidden="true" />
                )}
              </span>
              <div className="min-w-0">
                <p className="text-[12px] font-bold text-[var(--color-foreground)]">
                  {astPeriod === 'morning'
                    ? 'Morning Window (04:00 - 15:00 AST)'
                    : 'Evening Window (15:00 - 04:00 AST)'}
                </p>
                <p className="mt-0.5 text-[11px] font-semibold tabular-nums text-[var(--color-foreground-muted)]">
                  AST {astTimeLabel} · {morningEveningDoneCount} / {activeMorningEveningItems.length} completed
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onResetDzikrGroup(activeMorningEveningItems.map((i) => i.id))}
              className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center gap-1.5 rounded-[12px] border border-[var(--color-border)] bg-[var(--color-surface-card)] px-3 text-[12px] font-bold text-[var(--color-foreground)] active:opacity-80"
            >
              <ArrowCounterClockwise size={14} weight="bold" aria-hidden="true" />
              Reset All
            </button>
          </div>

          {activeMorningEveningItems.map((item) => (
            <DzikrCounterCard
              key={item.id}
              item={item}
              astPeriod={astPeriod}
              count={dzikrCounts[item.id] ?? 0}
              arabicPx={arabicPx}
              onIncrement={() => onIncrementDzikr(item.id, item.targetCount)}
              onReset={() => onResetDzikr(item.id)}
            />
          ))}
        </section>
      )}

      {section === 'dua' && duaSubFilter === 'shalawat' && (
        <section className="space-y-3" aria-label="Complete Shalawat collection">
          <div className="flex items-center justify-between gap-3 rounded-[20px] border border-[var(--color-border)] bg-[var(--color-secondary)] px-4 py-3">
            <div className="min-w-0">
              <p className="text-[12px] font-bold text-[var(--color-foreground)]">
                Complete Shalawat Collection
              </p>
              <p className="mt-0.5 text-[11px] font-semibold text-[var(--color-foreground-muted)]">
                {SHALAWAT_ITEMS.length} authentic &amp; classical forms, tap freely anytime
              </p>
            </div>
            <button
              type="button"
              onClick={() => onResetDzikrGroup(SHALAWAT_ITEMS.map((i) => i.id))}
              className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center gap-1.5 rounded-[12px] border border-[var(--color-border)] bg-[var(--color-surface-card)] px-3 text-[12px] font-bold text-[var(--color-foreground)] active:opacity-80"
            >
              <ArrowCounterClockwise size={14} weight="bold" aria-hidden="true" />
              Reset All
            </button>
          </div>

          {SHALAWAT_ITEMS.map((item) => (
            <DzikrCounterCard
              key={item.id}
              item={item}
              astPeriod={astPeriod}
              count={dzikrCounts[item.id] ?? 0}
              arabicPx={arabicPx}
              onIncrement={() => onIncrementDzikr(item.id, item.targetCount)}
              onReset={() => onResetDzikr(item.id)}
            />
          ))}
        </section>
      )}

      {section === 'dua' && duaSubFilter === 'titipan' && (
        <section aria-label="Du'a titipan from home">
          <DuaTitipanSection
            travelerName={travelerName}
            items={duaTitipanItems}
            onAdd={onAddDuaTitipan}
            onEdit={onEditDuaTitipan}
            onTogglePrayed={onToggleDuaTitipanPrayed}
            onResetAllChecks={onResetAllDuaTitipanChecks}
            onDelete={onDeleteDuaTitipan}
            onReorder={onReorderDuaTitipan}
            onOpenBulkImport={onOpenBulkImportDuaTitipan}
          />
        </section>
      )}

      {section === 'shalat' && (
        <section aria-label="Personalized Shalat Sunnah guides">
          <ShalatSunnahSection activeDayIndex={activeDayIndex} arabicPx={arabicPx} />
        </section>
      )}

      {section === 'rulings' && (
        <section className="space-y-3" aria-label="Practical Mazhab Syafi'i rulings">
          {visibleRulings.length === 0 ? (
            <div
              style={{ boxShadow: 'var(--elevation-level-1)' }}
              className="rounded-[28px] border border-[var(--color-border)] bg-[var(--color-surface-card)] p-5 text-center"
            >
              <p className="text-[13px] font-semibold text-[var(--color-foreground)]">
                No specific mosque or travel ruling mapped to this prep day.
              </p>
              <button
                type="button"
                onClick={() => setDayFilter('all')}
                className="mt-3 inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-[12px] bg-[var(--color-secondary)] px-4 text-[13px] font-bold text-[var(--color-foreground)]"
              >
                Show all {FIQH_RULINGS.length} fiqh rulings
              </button>
            </div>
          ) : (
            visibleRulings.map((ruling) => {
              const isHighlighted = highlightId === ruling.id;
              const isCopied = copiedCardId === ruling.id;

              return (
                <article
                  key={ruling.id}
                  id={ruling.id}
                  style={{
                    boxShadow: 'var(--elevation-level-1)',
                    borderColor: isHighlighted ? 'var(--color-warning)' : 'var(--color-border)'
                  }}
                  className="rounded-[28px] border bg-[var(--color-surface-card)] p-4"
                >
                  <div className="flex flex-wrap items-center gap-1.5">
                    {ruling.mosqueTag && (
                      <span className="rounded-full bg-[var(--color-primary-subtle)] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[var(--color-primary)]">
                        {ruling.mosqueTag}
                      </span>
                    )}
                    <div className="flex flex-wrap gap-1">
                      {ruling.days.map((d) => (
                        <span
                          key={d}
                          className="rounded-full bg-[var(--color-secondary)] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[var(--color-foreground-muted)]"
                        >
                          D{d === 8 ? '8-9' : d}
                        </span>
                      ))}
                    </div>
                  </div>

                  <h2 className="mt-2 text-[15px] font-bold text-[var(--color-foreground)]">
                    {ruling.title}
                  </h2>
                  <p className="mt-2 text-[13px] font-medium leading-relaxed text-[var(--color-foreground)]">
                    {ruling.summary}
                  </p>
                  <div className="mt-2.5 rounded-[16px] bg-[var(--color-primary-subtle)] p-3">
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-[var(--color-primary)]">
                      PRACTICAL FIX
                    </span>
                    <p className="mt-1 text-[12px] font-semibold leading-relaxed text-[var(--color-foreground)]">
                      {ruling.practicalFix}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleCopyPrompt(ruling.id, ruling.geminiPrompt)}
                    className="mt-3 flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-[12px] border border-[var(--color-border)] bg-[var(--color-secondary)] px-4 text-[13px] font-bold text-[var(--color-foreground)] active:opacity-80"
                  >
                    {isCopied ? (
                      <>
                        <Check size={17} weight="bold" aria-hidden="true" />
                        Prompt copied - paste in Gemini
                      </>
                    ) : (
                      <>
                        <Copy size={17} weight="bold" aria-hidden="true" />
                        Copy Prompt for Gemini
                      </>
                    )}
                  </button>
                </article>
              );
            })
          )}
        </section>
      )}

      {section === 'rukun' && (
        <section className="space-y-3" aria-label="Rukun and Wajib Umrah">
          <article
            style={{ boxShadow: 'var(--elevation-level-1)' }}
            className="rounded-[28px] border border-[var(--color-border)] bg-[var(--color-surface-card)] p-4"
          >
            <h2 className="text-[15px] font-bold text-[var(--color-foreground)]">
              5 Rukun Umrah (Mandatory Pillars)
            </h2>
            <ul className="mt-3 space-y-2">
              {RUKUN_UMRAH.map((line) => (
                <li
                  key={line}
                  className="rounded-[12px] bg-[var(--color-surface-muted)] px-3.5 py-2.5 text-[13px] font-semibold text-[var(--color-foreground)]"
                >
                  {line}
                </li>
              ))}
            </ul>
          </article>

          <article
            style={{ boxShadow: 'var(--elevation-level-1)' }}
            className="rounded-[28px] border border-[var(--color-border)] bg-[var(--color-surface-card)] p-4"
          >
            <h2 className="text-[15px] font-bold text-[var(--color-foreground)]">
              Wajib Umrah &amp; Larangan Ihram
            </h2>
            <p className="mt-2 text-[13px] font-medium leading-relaxed text-[var(--color-foreground-muted)]">
              {WAJIB_UMRAH_SUMMARY}
            </p>
          </article>
        </section>
      )}

      <ModalDialog
        open={fallbackPrompt !== null}
        title="Copy Gemini Prompt"
        onClose={() => setFallbackPrompt(null)}
      >
        <div className="space-y-3">
          <p className="text-[13px] text-[var(--color-foreground-muted)]">
            Automatic clipboard access was blocked by this browser view. Tap inside the box and use your phone&apos;s Copy button, then paste into Gemini.
          </p>
          <textarea
            readOnly
            rows={6}
            value={fallbackPrompt ?? ''}
            onFocus={(e) => e.currentTarget.select()}
            className="w-full rounded-[12px] border border-[var(--color-border)] bg-[var(--color-surface-muted)] p-3 text-[12px] font-medium text-[var(--color-foreground)]"
          />
        </div>
      </ModalDialog>
    </div>
  );
}
