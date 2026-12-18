import { useEffect, useState } from 'react';
import { ArrowCounterClockwise, Check, Copy, Minus, Plus } from '@phosphor-icons/react';
import { DUA_CARDS, FIQH_RULINGS, RUKUN_UMRAH, WAJIB_UMRAH_SUMMARY } from '../data/dua';
import type { ArabicFontScale } from '../types';
import { copyTextWithFallback } from '../utils/clipboard';
import { ModalDialog } from './ModalDialog';

type DuaSection = 'dua' | 'rulings' | 'rukun';

const FONT_PX_MAP: Record<ArabicFontScale, number> = {
  sm: 20,
  md: 24,
  lg: 28,
  xl: 32
};

interface DuaTabProps {
  activeDayIndex: number;
  arabicFontScale: ArabicFontScale;
  onStepFont: (delta: -1 | 1) => void;
  tawafLapCount: number;
  saiLapCount: number;
  onIncrementTawaf: () => void;
  onResetTawaf: () => void;
  onIncrementSai: () => void;
  onResetSai: () => void;
  highlightId: string | null;
  onClearHighlight: () => void;
}

export function DuaTab({
  activeDayIndex,
  arabicFontScale,
  onStepFont,
  tawafLapCount,
  saiLapCount,
  onIncrementTawaf,
  onResetTawaf,
  onIncrementSai,
  onResetSai,
  highlightId,
  onClearHighlight
}: DuaTabProps) {
  const [section, setSection] = useState<DuaSection>('dua');
  const [dayFilter, setDayFilter] = useState<'all' | 'today'>('all');
  const [copiedCardId, setCopiedCardId] = useState<string | null>(null);
  const [fallbackPrompt, setFallbackPrompt] = useState<string | null>(null);

  useEffect(() => {
    if (!highlightId) return;
    const isRuling = FIQH_RULINGS.some((r) => r.id === highlightId);
    setSection(isRuling ? 'rulings' : 'dua');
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

  const arabicPx = FONT_PX_MAP[arabicFontScale];

  return (
    <div className="space-y-3">
      <header className="pt-1">
        <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--color-foreground-muted)]">
          MAZHAB SYAFI&apos;I · OFFLINE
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
          className="grid grid-cols-3 gap-1.5 rounded-[16px] border border-[var(--color-border)] bg-[var(--color-surface-card)] p-1"
        >
          {(
            [
              { id: 'dua', label: 'Du\'a' },
              { id: 'rulings', label: 'Fiqh Rulings' },
              { id: 'rukun', label: 'Rukun & Wajib' }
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
                className="min-h-[44px] cursor-pointer rounded-[12px] px-2 text-[12px] font-bold transition-colors"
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

        {section !== 'rukun' && (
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
      {section === 'dua' && (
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
                Show all 10 du&apos;a cards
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

                  <div className="mt-3 rounded-[16px] bg-[var(--color-surface-muted)] p-4">
                    <p
                      lang="ar"
                      dir="rtl"
                      style={{ fontSize: `${arabicPx}px` }}
                      className="arabic-text font-semibold text-[var(--color-foreground)]"
                    >
                      {card.arabic}
                    </p>
                  </div>

                  <p className="mt-3 text-[13px] font-semibold italic leading-relaxed text-[var(--color-foreground)]">
                    {card.latin}
                  </p>
                  <p className="mt-1.5 text-[12px] font-medium leading-relaxed text-[var(--color-foreground-muted)]">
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

      {section === 'rulings' && (
        <section className="space-y-3" aria-label="Practical Mazhab Syafi'i rulings">
          {visibleRulings.map((ruling) => {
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
                <h2 className="text-[15px] font-bold text-[var(--color-foreground)]">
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
          })}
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
