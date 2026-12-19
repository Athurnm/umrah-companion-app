import { useEffect, useRef, useState } from 'react';
import { ArrowCounterClockwise, Check, Sparkle } from '@phosphor-icons/react';
import type { DzikrItem } from '../types';
import type { AstPeriod } from '../utils/clock';

interface DzikrCounterCardProps {
  item: DzikrItem;
  astPeriod: AstPeriod;
  count: number;
  arabicPx: number;
  onIncrement: () => void;
  onReset: () => void;
}

export function DzikrCounterCard({
  item,
  astPeriod,
  count,
  arabicPx,
  onIncrement,
  onReset
}: DzikrCounterCardProps) {
  const [tapBurstKey, setTapBurstKey] = useState(0);
  const [justCompleted, setJustCompleted] = useState(false);
  const completeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const isEvening = astPeriod === 'evening';
  const displayArabic = isEvening && item.eveningArabic ? item.eveningArabic : item.arabic;
  const displayLatin = isEvening && item.eveningLatin ? item.eveningLatin : item.latin;

  const isComplete = item.targetCount !== null && count >= item.targetCount;
  const progressPct =
    item.targetCount !== null ? Math.min(100, Math.round((count / item.targetCount) * 100)) : 0;

  useEffect(() => {
    return () => {
      if (completeTimerRef.current) {
        clearTimeout(completeTimerRef.current);
      }
    };
  }, []);

  const handleTap = () => {
    if (isComplete) return;
    const willComplete = item.targetCount !== null && count + 1 >= item.targetCount;
    setTapBurstKey((k) => k + 1);
    onIncrement();

    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      navigator.vibrate(willComplete ? [18, 45, 24] : 10);
    }

    if (willComplete) {
      setJustCompleted(true);
      if (completeTimerRef.current) clearTimeout(completeTimerRef.current);
      completeTimerRef.current = setTimeout(() => setJustCompleted(false), 720);
    }
  };

  const handleReset = () => {
    setJustCompleted(false);
    onReset();
  };

  const badgeLabel =
    item.targetCount !== null ? `${item.targetCount}x Sunnah` : 'Unlimited';

  return (
    <article
      style={{
        boxShadow: 'var(--elevation-level-1)',
        borderColor: isComplete ? 'var(--color-primary)' : 'var(--color-border)'
      }}
      className={`relative rounded-[28px] border bg-[var(--color-surface-card)] p-4 transition-colors ${
        justCompleted ? 'dzikr-card-complete' : ''
      }`}
    >
      {/* Header Row */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-[14px] font-bold text-[var(--color-foreground)]">{item.title}</h2>
        <span
          className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider"
          style={{
            backgroundColor: isComplete
              ? 'var(--color-success-subtle)'
              : 'var(--color-secondary)',
            color: isComplete ? 'var(--color-primary)' : 'var(--color-foreground-muted)'
          }}
        >
          {isComplete && <Check size={11} weight="bold" aria-hidden="true" />}
          {isComplete ? 'Completed' : badgeLabel}
        </span>
      </div>

      {/* Arabic Panel */}
      <div className="mt-3 rounded-[16px] bg-[var(--color-surface-muted)] p-4">
        <p
          lang="ar"
          dir="rtl"
          style={{ fontSize: `${arabicPx}px` }}
          className="arabic-text text-[var(--color-foreground)]"
        >
          {displayArabic}
        </p>
      </div>

      {/* Latin, Translation & Basis */}
      <p className="mt-3 text-[13px] font-semibold italic leading-relaxed text-[var(--color-foreground)]">
        {displayLatin}
      </p>
      <p className="mt-1.5 text-[12px] font-medium leading-relaxed text-[var(--color-foreground)]">
        {item.translation}
      </p>
      <p className="mt-1 text-[11px] font-medium leading-relaxed text-[var(--color-foreground-muted)]">
        {item.basis}
      </p>

      {/* Primary Counter CTA + Reset Button */}
      <div className="relative mt-3.5 flex items-center gap-2">
        <button
          type="button"
          onClick={handleTap}
          disabled={isComplete}
          aria-live="polite"
          aria-label={
            isComplete
              ? `${item.title} completed (${item.targetCount} of ${item.targetCount})`
              : item.targetCount !== null
                ? `Count ${item.title}: ${count} of ${item.targetCount}`
                : `Count ${item.title}: ${count}`
          }
          className="relative flex min-h-[48px] flex-1 items-center justify-center gap-2 overflow-hidden rounded-[12px] px-4 text-[13px] font-bold transition-colors active:opacity-90 disabled:cursor-not-allowed"
          style={{
            backgroundColor: isComplete
              ? 'var(--color-success-subtle)'
              : 'var(--color-primary)',
            color: isComplete ? 'var(--color-primary)' : 'var(--color-on-primary)',
            border: isComplete ? '1px solid var(--color-primary)' : '1px solid transparent'
          }}
        >
          {/* Expanding Blessing Ripple */}
          {tapBurstKey > 0 && !isComplete && (
            <span
              key={`ripple-${tapBurstKey}`}
              aria-hidden="true"
              className="dzikr-ripple-ring pointer-events-none"
            />
          )}

          {/* Subtle bottom progress track for finite targets */}
          {item.targetCount !== null && !isComplete && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] bg-white/25"
            >
              <span
                className="block h-full bg-white/85 transition-transform duration-200 origin-left"
                style={{ transform: `scaleX(${progressPct / 100})` }}
              />
            </span>
          )}

          {isComplete ? (
            <>
              <Check size={17} weight="bold" aria-hidden="true" />
              <span className="tabular-nums">
                Completed ({item.targetCount} / {item.targetCount})
              </span>
            </>
          ) : (
            <span className="relative z-10 inline-flex items-center gap-2 tabular-nums">
              {item.targetCount !== null
                ? `Tap Dzikr · ${count} / ${item.targetCount}`
                : `Tap Shalawat · ${count}`}
            </span>
          )}
        </button>

        {/* Floating Blessing Mote above CTA on tap */}
        {tapBurstKey > 0 && (
          <span
            key={`mote-${tapBurstKey}`}
            aria-hidden="true"
            className="dzikr-mote pointer-events-none absolute left-1/2 -top-2 z-20 inline-flex -translate-x-1/2 items-center gap-1 rounded-full bg-[var(--color-warning)] px-2.5 py-0.5 text-[11px] font-bold text-[var(--color-on-warning)]"
          >
            <Sparkle size={11} weight="fill" aria-hidden="true" />
            {isComplete ? 'Alhamdulillah' : '+1'}
          </span>
        )}

        <button
          type="button"
          onClick={handleReset}
          disabled={count === 0}
          aria-label={`Reset ${item.title} counter`}
          className="flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center rounded-[12px] border border-[var(--color-border)] bg-[var(--color-secondary)] text-[var(--color-foreground)] transition-opacity active:opacity-75 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ArrowCounterClockwise size={18} weight="bold" aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}
