import { useState } from 'react';
import {
  ArrowRight,
  CaretDown,
  CaretUp,
  Check,
  Clock,
  CoatHanger,
  SunHorizon,
  WarningCircle
} from '@phosphor-icons/react';
import { BARAKAH_TIPS, TRIP_DAYS } from '../data/itinerary';

interface ItineraryTabProps {
  travelerName: string;
  selectedDayIndex: number;
  onSelectDay: (dayIndex: number) => void;
  checkedPrepIds: string[];
  onTogglePrep: (id: string) => void;
  onOpenDua: (duaId: string) => void;
}

export function ItineraryTab({
  travelerName,
  selectedDayIndex,
  onSelectDay,
  checkedPrepIds,
  onTogglePrep,
  onOpenDua
}: ItineraryTabProps) {
  const [barakahOpen, setBarakahOpen] = useState(false);

  const day = TRIP_DAYS[selectedDayIndex] ?? TRIP_DAYS[0];
  const prepTasks = day.items.filter((i) => i.isPrepTask);
  const prepsDone = prepTasks.filter((i) => checkedPrepIds.includes(i.id)).length;
  const firstLinkedItem = day.items.find((i) => i.linkedDuaId);

  return (
    <div className="space-y-3">
      {/* Screen Header */}
      <header className="pt-1">
        <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--color-foreground-muted)]">
          {travelerName ? `Assalamu'alaikum, ${travelerName} · ` : ''}
          {day.dateLabel} · {day.location}
        </p>
        <h1 className="mt-0.5 text-[28px] font-bold leading-tight tracking-tight">
          Day Schedule
        </h1>
      </header>

      {/* Saturated Lead Hero Card (1 per screen) */}
      <section className="rounded-[28px] bg-[var(--color-primary)] p-5 text-[var(--color-on-primary)]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-[11px] font-bold uppercase tracking-wider opacity-85">
            {day.shortLabel} FOCUS
          </span>
          {day.primaryDressCode && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold text-white">
              <CoatHanger size={14} weight="bold" aria-hidden="true" />
              {day.primaryDressCode}
            </span>
          )}
        </div>

        <h2 className="mt-2 text-[22px] font-bold leading-snug tracking-tight">
          {day.title}
        </h2>
        <p className="mt-1.5 text-[13px] font-medium leading-relaxed opacity-90">
          {day.heroSummary}
        </p>

        {firstLinkedItem?.linkedDuaId && (
          <button
            type="button"
            onClick={() => onOpenDua(firstLinkedItem.linkedDuaId!)}
            className="mt-4 inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-[12px] bg-white px-4 py-2 text-[13px] font-bold text-[#164E3F] transition-opacity active:opacity-85"
          >
            Open Matching Du&apos;a / Ruling
            <ArrowRight size={16} weight="bold" aria-hidden="true" />
          </button>
        )}
      </section>

      {/* 2-Column Bento Stat & Alert Row */}
      <section className="grid grid-cols-2 gap-3">
        <div className="flex flex-col justify-between rounded-[28px] bg-[var(--color-secondary)] p-4">
          <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-foreground-muted)]">
            PREPS DONE
          </span>
          <div className="mt-3 flex items-baseline gap-1 tabular-nums">
            <span className="text-[36px] font-black leading-none text-[var(--color-foreground)]">
              {prepsDone}
            </span>
            <span className="text-[14px] font-bold text-[var(--color-foreground-muted)]">
              / {prepTasks.length}
            </span>
          </div>
          <p className="mt-2 text-[11px] font-semibold text-[var(--color-foreground-muted)]">
            {prepTasks.length === 0 ? 'No prep checkboxes today' : 'Daily checkpoints'}
          </p>
        </div>

        <div
          style={{ boxShadow: 'var(--elevation-level-1)' }}
          className="flex flex-col justify-between rounded-[28px] border border-[var(--color-border)] bg-[var(--color-surface-card)] p-4"
        >
          <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-warning)]">
            KEY ALERT
          </span>
          <p className="mt-2 text-[12px] font-semibold leading-snug text-[var(--color-foreground)]">
            {day.keyAlert ?? 'Keep water & small SAR notes in sling bag.'}
          </p>
        </div>
      </section>

      {/* 9-Day Horizontal Selector */}
      <section aria-label="Select trip day">
        <div className="no-scrollbar flex gap-2 overflow-x-auto py-1">
          {TRIP_DAYS.map((d) => {
            const active = d.dayIndex === day.dayIndex;
            return (
              <button
                key={d.dayIndex}
                type="button"
                onClick={() => onSelectDay(d.dayIndex)}
                aria-pressed={active}
                className="flex min-h-[44px] shrink-0 cursor-pointer items-center gap-1.5 rounded-full border px-3.5 text-[12px] font-bold transition-colors active:opacity-85"
                style={{
                  backgroundColor: active ? 'var(--color-primary)' : 'var(--color-surface-card)',
                  borderColor: active ? 'var(--color-primary)' : 'var(--color-border)',
                  color: active ? 'var(--color-on-primary)' : 'var(--color-foreground)'
                }}
              >
                <span>{d.shortLabel}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Day Timeline Feed (16px tinted rows, 10px gap) */}
      <section className="space-y-2.5" aria-label="Timeline items">
        <h2 className="px-1 text-[13px] font-bold uppercase tracking-wider text-[var(--color-foreground-muted)]">
          Timeline ({day.items.length} blocks)
        </h2>

        {day.items.map((item) => {
          const isChecked = item.isPrepTask ? checkedPrepIds.includes(item.id) : false;
          const isWarning = item.alertLevel === 'warning';

          return (
            <article
              key={item.id}
              className="rounded-[16px] p-3.5 transition-opacity"
              style={{
                backgroundColor: isWarning
                  ? 'var(--color-warning-subtle)'
                  : 'var(--color-surface-muted)',
                opacity: isChecked ? 0.72 : 1
              }}
            >
              <div className="flex items-start gap-3">
                {/* Time + TZ Badge */}
                <div className="flex w-[76px] shrink-0 flex-col items-start pt-0.5">
                  <span className="inline-flex items-center gap-1 text-[12px] font-bold tabular-nums text-[var(--color-foreground)]">
                    <Clock size={12} weight="bold" aria-hidden="true" />
                    {item.timeLabel}
                  </span>
                  <span className="mt-1 rounded-full bg-[var(--color-surface-card)] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[var(--color-foreground-muted)]">
                    {item.tz}
                  </span>
                </div>

                {/* Activity Body */}
                <div className="min-w-0 flex-1">
                  <h3
                    className="text-[13px] font-bold leading-snug text-[var(--color-foreground)]"
                    style={{ textDecoration: isChecked ? 'line-through' : 'none' }}
                  >
                    {item.title}
                  </h3>

                  {item.details && (
                    <p className="mt-1 text-[12px] font-medium leading-relaxed text-[var(--color-foreground-muted)]">
                      {isWarning && (
                        <WarningCircle
                          size={14}
                          weight="bold"
                          aria-hidden="true"
                          className="mr-1 inline-block text-[var(--color-warning)]"
                        />
                      )}
                      {item.details}
                    </p>
                  )}

                  <div className="mt-2 flex flex-wrap items-center gap-2">
                    {item.dressCode && (
                      <span className="rounded-full border border-[var(--color-border)] bg-[var(--color-surface-card)] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[var(--color-foreground)]">
                        {item.dressCode}
                      </span>
                    )}
                    {item.linkedDuaId && (
                      <button
                        type="button"
                        onClick={() => onOpenDua(item.linkedDuaId!)}
                        className="inline-flex min-h-[34px] cursor-pointer items-center gap-1 rounded-full bg-[var(--color-primary-subtle)] px-3 py-1 text-[11px] font-bold text-[var(--color-foreground)] active:opacity-80"
                      >
                        Open Du&apos;a / Ruling
                        <ArrowRight size={12} weight="bold" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </div>

                {/* Prep Checkbox (44x44px hit target) */}
                {item.isPrepTask && (
                  <button
                    type="button"
                    onClick={() => onTogglePrep(item.id)}
                    aria-label={isChecked ? `Unmark ${item.title}` : `Mark ${item.title} done`}
                    aria-pressed={isChecked}
                    className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-[12px]"
                  >
                    <span
                      className="flex h-9 w-9 items-center justify-center rounded-[12px] border transition-colors"
                      style={{
                        backgroundColor: isChecked
                          ? 'var(--color-primary)'
                          : 'var(--color-surface-card)',
                        borderColor: isChecked ? 'var(--color-primary)' : 'var(--color-border)',
                        color: isChecked ? 'var(--color-on-primary)' : 'transparent'
                      }}
                    >
                      <Check size={18} weight="bold" aria-hidden="true" />
                    </span>
                  </button>
                )}
              </div>
            </article>
          );
        })}
      </section>

      {/* Collapsible Barakah & Energy Optimization Card */}
      <section
        style={{ boxShadow: 'var(--elevation-level-1)' }}
        className="rounded-[28px] border border-[var(--color-border)] bg-[var(--color-surface-card)] p-4"
      >
        <button
          type="button"
          onClick={() => setBarakahOpen((o) => !o)}
          aria-expanded={barakahOpen}
          className="flex min-h-[44px] w-full cursor-pointer items-center justify-between gap-3 text-left"
        >
          <span className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-[12px] bg-[var(--color-primary-subtle)] text-[var(--color-primary)]">
              <SunHorizon size={18} weight="duotone" aria-hidden="true" />
            </span>
            <span>
              <span className="block text-[13px] font-bold text-[var(--color-foreground)]">
                Barakah &amp; Energy Reminders
              </span>
              <span className="block text-[11px] font-semibold text-[var(--color-foreground-muted)]">
                5 pacing principles for the 9-day trip
              </span>
            </span>
          </span>
          {barakahOpen ? (
            <CaretUp size={18} weight="bold" aria-hidden="true" />
          ) : (
            <CaretDown size={18} weight="bold" aria-hidden="true" />
          )}
        </button>

        {barakahOpen && (
          <ul className="mt-3 space-y-2 border-t border-[var(--color-border)] pt-3">
            {BARAKAH_TIPS.map((tip) => (
              <li key={tip.title} className="rounded-[12px] bg-[var(--color-surface-muted)] p-3">
                <p className="text-[12px] font-bold text-[var(--color-foreground)]">{tip.title}</p>
                <p className="mt-0.5 text-[12px] font-medium leading-relaxed text-[var(--color-foreground-muted)]">
                  {tip.detail}
                </p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
