import { useMemo, useState } from 'react';
import {
  ArrowRight,
  BellSimpleRinging,
  CaretDown,
  CaretUp,
  Check,
  Clock,
  CoatHanger,
  Footprints,
  SunHorizon,
  WarningCircle
} from '@phosphor-icons/react';
import { BARAKAH_TIPS, TRIP_DAYS } from '../data/itinerary';
import {
  buildMergedTimeline,
  getDayPrayerPlan,
  getNextPrayerInfo
} from '../utils/prayerTimes';

type TimelineFilter = 'all' | 'schedule' | 'prayers';

interface ItineraryTabProps {
  travelerName: string;
  selectedDayIndex: number;
  nowMs: number;
  onSelectDay: (dayIndex: number) => void;
  checkedPrepIds: string[];
  onTogglePrep: (id: string) => void;
  onOpenDua: (duaId: string) => void;
}

export function ItineraryTab({
  travelerName,
  selectedDayIndex,
  nowMs,
  onSelectDay,
  checkedPrepIds,
  onTogglePrep,
  onOpenDua
}: ItineraryTabProps) {
  const [barakahOpen, setBarakahOpen] = useState(false);
  const [timelineFilter, setTimelineFilter] = useState<TimelineFilter>('all');

  const day = TRIP_DAYS[selectedDayIndex] ?? TRIP_DAYS[0];
  const prepTasks = day.items.filter((i) => i.isPrepTask);
  const prepsDone = prepTasks.filter((i) => checkedPrepIds.includes(i.id)).length;
  const firstLinkedItem = day.items.find((i) => i.linkedDuaId);

  const prayerPlan = useMemo(
    () => getDayPrayerPlan(day.dayIndex, day.dateIso),
    [day.dayIndex, day.dateIso]
  );

  const nextPrayer = useMemo(
    () => getNextPrayerInfo(prayerPlan, nowMs, day.dateIso),
    [prayerPlan, nowMs, day.dateIso]
  );

  const mergedTimeline = useMemo(() => buildMergedTimeline(day), [day]);

  const activeFilter: TimelineFilter = prayerPlan ? timelineFilter : 'all';
  const visibleTimeline = mergedTimeline.filter((entry) => {
    if (activeFilter === 'schedule') return entry.kind === 'itinerary';
    if (activeFilter === 'prayers') return entry.kind !== 'itinerary';
    return true;
  });

  const prayerEventCount = mergedTimeline.filter((e) => e.kind !== 'itinerary').length;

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

      {/* Compact 5-Prayer Summary Strip (Saudi days only) */}
      {prayerPlan && (
        <section
          aria-label="Daily prayer times"
          style={{ boxShadow: 'var(--elevation-level-1)' }}
          className="rounded-[24px] border border-[var(--color-border)] bg-[var(--color-surface-card)] p-3.5"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--color-primary)]">
                {prayerPlan.cityLabel}
              </span>
              {prayerPlan.syuruqSlot && (
                <span className="inline-flex items-center gap-1 rounded-full bg-[var(--color-surface-muted)] px-2 py-0.5 text-[10px] font-bold tabular-nums text-[var(--color-foreground-muted)]">
                  <SunHorizon size={11} weight="bold" aria-hidden="true" />
                  Syuruq {prayerPlan.syuruqSlot.timeLabel}
                </span>
              )}
            </div>

            {nextPrayer && (
              <span className="inline-flex items-center gap-1 rounded-full bg-[var(--color-warning-subtle)] px-2.5 py-0.5 text-[10px] font-bold tabular-nums text-[var(--color-warning)]">
                Next: {nextPrayer.label} {nextPrayer.inLabel}
              </span>
            )}
          </div>

          <div className="mt-2.5 grid grid-cols-5 gap-1.5">
            {prayerPlan.slots.map((slot) => {
              const isNext = nextPrayer?.key === slot.key;
              return (
                <div
                  key={slot.key}
                  className="flex flex-col items-center rounded-[12px] border px-1 py-2 text-center"
                  style={{
                    backgroundColor: isNext
                      ? 'var(--color-primary-subtle)'
                      : slot.active
                        ? 'var(--color-surface-muted)'
                        : 'transparent',
                    borderColor: isNext ? 'var(--color-primary)' : 'var(--color-border)',
                    opacity: slot.active ? 1 : 0.45
                  }}
                >
                  <span className="text-[9px] font-bold uppercase tracking-wide text-[var(--color-foreground-muted)]">
                    {slot.label === "Shalat Jum'at" ? "Jum'at" : slot.label}
                  </span>
                  <span className="mt-0.5 text-[12px] font-extrabold tabular-nums text-[var(--color-foreground)]">
                    {slot.timeLabel}
                  </span>
                </div>
              );
            })}
          </div>

          <p className="mt-2 text-[10px] font-semibold text-[var(--color-foreground-muted)]">
            Umm al-Qura (AST) · Offline (±1 min) · Includes 30m mosque reminders below
          </p>
        </section>
      )}

      {/* Timeline Filter Pills (when prayers are present) */}
      {prayerPlan && (
        <div
          role="group"
          aria-label="Filter timeline entries"
          className="no-scrollbar flex gap-2 overflow-x-auto py-0.5"
        >
          {(
            [
              { id: 'all', label: `All (${mergedTimeline.length})` },
              { id: 'schedule', label: `Schedule (${day.items.length})` },
              { id: 'prayers', label: `Prayers (${prayerEventCount})` }
            ] as { id: TimelineFilter; label: string }[]
          ).map((chip) => {
            const active = activeFilter === chip.id;
            return (
              <button
                key={chip.id}
                type="button"
                onClick={() => setTimelineFilter(chip.id)}
                aria-pressed={active}
                className="flex min-h-[40px] shrink-0 cursor-pointer items-center rounded-full border px-3.5 text-[12px] font-bold transition-colors"
                style={{
                  backgroundColor: active ? 'var(--color-secondary)' : 'var(--color-surface-card)',
                  borderColor: active ? 'var(--color-primary)' : 'var(--color-border)',
                  color: 'var(--color-foreground)'
                }}
              >
                {chip.label}
              </button>
            );
          })}
        </div>
      )}

      {/* Day Timeline Feed (existing schedule + prayer + -30m reminders interleaved) */}
      <section className="space-y-2.5" aria-label="Timeline items">
        <h2 className="px-1 text-[13px] font-bold uppercase tracking-wider text-[var(--color-foreground-muted)]">
          Timeline ({visibleTimeline.length} blocks)
        </h2>

        {visibleTimeline.map((entry) => {
          if (entry.kind === 'go-to-mosque') {
            return (
              <article
                key={entry.id}
                className="rounded-[14px] border border-[var(--color-border)] bg-[var(--color-secondary)] px-3.5 py-2.5"
              >
                <div className="flex items-center gap-3">
                  <div className="flex w-[76px] shrink-0 flex-col items-start">
                    <span className="inline-flex items-center gap-1 text-[12px] font-bold tabular-nums text-[var(--color-foreground)]">
                      <Footprints size={12} weight="bold" aria-hidden="true" className="text-[var(--color-primary)]" />
                      {entry.timeLabel}
                    </span>
                    <span className="mt-0.5 rounded-full bg-[var(--color-surface-card)] px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-[var(--color-primary)]">
                      -30m · AST
                    </span>
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="text-[12px] font-bold leading-snug text-[var(--color-foreground)]">
                      Go to {entry.mosqueName} ({entry.prayerLabel})
                    </h3>
                    <p className="mt-0.5 text-[11px] font-medium text-[var(--color-foreground-muted)]">
                      30 min before {entry.prayerLabel} Adzan ({entry.prayerTimeLabel} AST) · {entry.cityName}
                    </p>
                  </div>
                </div>
              </article>
            );
          }

          if (entry.kind === 'prayer') {
            return (
              <article
                key={entry.id}
                className="rounded-[16px] border px-3.5 py-3"
                style={{
                  backgroundColor: 'var(--color-primary-subtle)',
                  borderColor: 'color-mix(in srgb, var(--color-primary) 28%, var(--color-border))'
                }}
              >
                <div className="flex items-center gap-3">
                  <div className="flex w-[76px] shrink-0 flex-col items-start">
                    <span className="inline-flex items-center gap-1 text-[12px] font-extrabold tabular-nums text-[var(--color-primary)]">
                      <BellSimpleRinging size={12} weight="bold" aria-hidden="true" />
                      {entry.timeLabel}
                    </span>
                    <span className="mt-0.5 rounded-full bg-[var(--color-surface-card)] px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-[var(--color-foreground-muted)]">
                      AST
                    </span>
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <h3 className="text-[13px] font-bold leading-snug text-[var(--color-foreground)]">
                        {entry.prayerLabel === "Shalat Jum'at"
                          ? "Shalat Jum'at Adzan"
                          : `${entry.prayerLabel} Adzan`}
                      </h3>
                      <span className="rounded-full bg-[var(--color-primary)] px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-[var(--color-on-primary)]">
                        {entry.cityName}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[11px] font-medium text-[var(--color-foreground-muted)]">
                      {entry.mosqueName} · Umm al-Qura time
                    </p>
                  </div>
                </div>
              </article>
            );
          }

          if (entry.kind === 'syuruq') {
            return (
              <article
                key={entry.id}
                className="rounded-[14px] border border-dashed border-[var(--color-border)] bg-[var(--color-surface-card)] px-3.5 py-2.5"
              >
                <div className="flex items-center gap-3">
                  <div className="flex w-[76px] shrink-0 flex-col items-start">
                    <span className="inline-flex items-center gap-1 text-[12px] font-bold tabular-nums text-[var(--color-foreground-muted)]">
                      <SunHorizon size={12} weight="bold" aria-hidden="true" />
                      {entry.timeLabel}
                    </span>
                    <span className="mt-0.5 rounded-full bg-[var(--color-surface-muted)] px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-[var(--color-foreground-muted)]">
                      AST
                    </span>
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="text-[12px] font-bold leading-snug text-[var(--color-foreground)]">
                      Syuruq (Sunrise) · {entry.cityName}
                    </h3>
                    <p className="mt-0.5 text-[11px] font-medium text-[var(--color-foreground-muted)]">
                      Isyraq &amp; Dhuha window opens ~15-20 min after sunrise
                    </p>
                  </div>
                </div>
              </article>
            );
          }

          const item = entry.item;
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
