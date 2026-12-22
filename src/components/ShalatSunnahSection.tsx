import { useState } from 'react';
import { BookOpen, CaretDown, Clock, MapPin } from '@phosphor-icons/react';
import { TRIP_DAYS } from '../data/itinerary';
import { SHALAT_SUNNAH_GUIDES } from '../data/shalatSunnah';
import type { ShalatDoaScript, ShalatSunnahGuide } from '../types';

type ScopeFilter = 'all' | 'trip' | 'daily-mosque' | 'occasional';

interface ShalatSunnahSectionProps {
  activeDayIndex: number;
  arabicPx: number;
}

function DoaScriptBlock({ doa, arabicPx }: { doa: ShalatDoaScript; arabicPx: number }) {
  return (
    <div>
      <span className="block text-[10px] font-bold uppercase tracking-wider text-[var(--color-foreground-muted)]">
        {doa.title}
      </span>
      <div className="mt-1.5 rounded-[14px] bg-[var(--color-surface-muted)] p-3.5">
        <p
          lang="ar"
          dir="rtl"
          style={{ fontSize: `${arabicPx}px` }}
          className="arabic-text text-[var(--color-foreground)]"
        >
          {doa.arabic}
        </p>
      </div>
      <p className="mt-2 text-[12px] font-semibold italic leading-relaxed text-[var(--color-foreground)]">
        {doa.latin}
      </p>
      <p className="mt-0.5 text-[12px] font-medium leading-relaxed text-[var(--color-foreground-muted)]">
        {doa.translation}
      </p>
      <p className="mt-1 text-[11px] font-semibold text-[var(--color-primary)]">
        Basis: {doa.basis}
      </p>
    </div>
  );
}

function ShalatGuideCard({
  guide,
  arabicPx,
  defaultOpen
}: {
  guide: ShalatSunnahGuide;
  arabicPx: number;
  defaultOpen?: boolean;
}) {
  const isFardhuKifayah = guide.cadenceBadge?.includes('Fardhu Kifayah') ?? false;

  return (
    <details
      id={guide.id}
      open={defaultOpen}
      style={{ boxShadow: 'var(--elevation-level-1)' }}
      className="shalat-details rounded-[24px] border border-[var(--color-border)] bg-[var(--color-surface-card)]"
    >
      <summary className="flex min-h-[56px] w-full cursor-pointer items-center gap-3 px-4 py-3.5 text-left">
        <CaretDown
          size={18}
          weight="bold"
          aria-hidden="true"
          className="shalat-chevron shrink-0 text-[var(--color-primary)]"
        />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[14px] font-bold leading-snug text-[var(--color-foreground)]">
              {guide.name}
            </span>
            {guide.cadenceBadge && (
              <span
                className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider"
                style={{
                  backgroundColor: isFardhuKifayah
                    ? 'var(--color-warning-subtle)'
                    : 'var(--color-secondary)',
                  color: isFardhuKifayah
                    ? 'var(--color-warning)'
                    : 'var(--color-foreground-muted)'
                }}
              >
                {guide.cadenceBadge}
              </span>
            )}
            {guide.locationBadge && (
              <span className="inline-flex items-center gap-1 rounded-full bg-[var(--color-primary-subtle)] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[var(--color-primary)]">
                <MapPin size={10} weight="bold" aria-hidden="true" />
                {guide.locationBadge}
              </span>
            )}
          </div>
          <p className="mt-0.5 flex items-center gap-1.5 text-[11px] font-semibold text-[var(--color-foreground-muted)]">
            <Clock size={12} weight="bold" aria-hidden="true" />
            <span>{guide.rakaat}</span>
          </p>
        </div>
      </summary>

      <div className="space-y-3.5 border-t border-[var(--color-border)] px-4 pb-4 pt-3">
        <div className="rounded-[14px] bg-[var(--color-secondary)] p-3">
          <span className="block text-[10px] font-bold uppercase tracking-wider text-[var(--color-primary)]">
            BEST TIME &amp; VIRTUE
          </span>
          <p className="mt-1 text-[12px] font-semibold leading-relaxed text-[var(--color-foreground)]">
            {guide.bestTime}
          </p>
          <p className="mt-1 text-[12px] font-medium leading-relaxed text-[var(--color-foreground-muted)]">
            {guide.virtue}
          </p>
        </div>

        {guide.fiqhNote && (
          <div className="rounded-[14px] border border-[var(--color-border)] bg-[var(--color-warning-subtle)] p-3">
            <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-[var(--color-warning)]">
              <BookOpen size={12} weight="bold" aria-hidden="true" />
              FIQH &amp; HADITH NOTE
            </span>
            <p className="mt-1 text-[12px] font-medium leading-relaxed text-[var(--color-foreground)]">
              {guide.fiqhNote}
            </p>
          </div>
        )}

        {/* Niat */}
        <div>
          <span className="block text-[10px] font-bold uppercase tracking-wider text-[var(--color-foreground-muted)]">
            NIAT (INTENTION)
          </span>
          <div className="mt-1.5 rounded-[14px] bg-[var(--color-surface-muted)] p-3.5">
            <p
              lang="ar"
              dir="rtl"
              style={{ fontSize: `${arabicPx}px` }}
              className="arabic-text text-[var(--color-foreground)]"
            >
              {guide.niat.arabic}
            </p>
          </div>
          <p className="mt-2 text-[12px] font-semibold italic leading-relaxed text-[var(--color-foreground)]">
            {guide.niat.latin}
          </p>
          <p className="mt-0.5 text-[12px] font-medium leading-relaxed text-[var(--color-foreground-muted)]">
            {guide.niat.translation}
          </p>
        </div>

        {/* How-To Steps */}
        <div>
          <span className="block text-[10px] font-bold uppercase tracking-wider text-[var(--color-foreground-muted)]">
            HOW TO PERFORM
          </span>
          <ol className="mt-1.5 list-decimal space-y-1.5 pl-5 text-[12px] font-medium leading-relaxed text-[var(--color-foreground)]">
            {guide.howToSteps.map((step, idx) => (
              <li key={idx}>{step}</li>
            ))}
          </ol>
        </div>

        {/* Primary Du'a Script */}
        <DoaScriptBlock doa={guide.doa} arabicPx={arabicPx} />

        {/* Additional Du'a Scripts (e.g. Shalat Jenazah Takbir add-ons & closing du'a) */}
        {guide.extraDoas && guide.extraDoas.length > 0 && (
          <div className="space-y-3.5 border-t border-[var(--color-border)] pt-3">
            {guide.extraDoas.map((extra, idx) => (
              <DoaScriptBlock key={idx} doa={extra} arabicPx={arabicPx} />
            ))}
          </div>
        )}
      </div>
    </details>
  );
}

export function ShalatSunnahSection({ activeDayIndex, arabicPx }: ShalatSunnahSectionProps) {
  const [scopeFilter, setScopeFilter] = useState<ScopeFilter>('all');
  const [tripDayFilter, setTripDayFilter] = useState<'today' | 'all'>('today');
  const activeDay = TRIP_DAYS[activeDayIndex] ?? TRIP_DAYS[0];

  const tripAll = SHALAT_SUNNAH_GUIDES.filter((g) => g.scope === 'trip');
  const tripVisible =
    tripDayFilter === 'today' ? tripAll.filter((g) => g.days.includes(activeDayIndex)) : tripAll;
  const dailyMosqueGuides = SHALAT_SUNNAH_GUIDES.filter((g) => g.scope === 'daily-mosque');
  const occasionalGuides = SHALAT_SUNNAH_GUIDES.filter((g) => g.scope === 'occasional');

  const showTrip = scopeFilter === 'all' || scopeFilter === 'trip';
  const showDaily = scopeFilter === 'all' || scopeFilter === 'daily-mosque';
  const showOccasional = scopeFilter === 'all' || scopeFilter === 'occasional';

  return (
    <div className="space-y-4">
      {/* Section Filter Pills */}
      <div
        className="no-scrollbar flex gap-2 overflow-x-auto py-0.5"
        role="group"
        aria-label="Shalat section filter"
      >
        {(
          [
            { id: 'all', label: `All (${SHALAT_SUNNAH_GUIDES.length})` },
            { id: 'trip', label: `Trip & Location (${tripAll.length})` },
            { id: 'daily-mosque', label: `Daily & Mosque (${dailyMosqueGuides.length})` },
            { id: 'occasional', label: `Occasional (${occasionalGuides.length})` }
          ] as const
        ).map((opt) => {
          const active = scopeFilter === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => setScopeFilter(opt.id)}
              aria-pressed={active}
              className="flex min-h-[44px] shrink-0 cursor-pointer items-center rounded-full border px-3.5 text-[12px] font-bold transition-colors"
              style={{
                backgroundColor: active ? 'var(--color-primary)' : 'var(--color-surface-card)',
                borderColor: active ? 'var(--color-primary)' : 'var(--color-border)',
                color: active ? 'var(--color-on-primary)' : 'var(--color-foreground)'
              }}
            >
              {opt.label}
            </button>
          );
        })}
      </div>

      {/* Group 1: Trip & Location Prayers */}
      {showTrip && (
        <section className="space-y-2.5" aria-labelledby="shalat-trip-heading">
          <div className="flex flex-wrap items-center justify-between gap-2 px-1">
            <h2
              id="shalat-trip-heading"
              className="text-[12px] font-bold uppercase tracking-wider text-[var(--color-foreground-muted)]"
            >
              {tripDayFilter === 'today'
                ? `Trip & Location · ${activeDay.shortLabel} (${tripVisible.length})`
                : `Trip & Location (${tripAll.length})`}
            </h2>

            <div className="flex gap-1.5" role="group" aria-label="Filter trip prayers by day">
              {(
                [
                  { id: 'today', label: 'Selected Day' },
                  { id: 'all', label: 'All Days' }
                ] as const
              ).map((opt) => {
                const active = tripDayFilter === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setTripDayFilter(opt.id)}
                    aria-pressed={active}
                    className="min-h-[34px] cursor-pointer rounded-full border px-3 text-[11px] font-bold transition-colors"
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
          </div>

          {tripVisible.length === 0 ? (
            <div className="rounded-[24px] border border-[var(--color-border)] bg-[var(--color-surface-card)] p-4 text-center">
              <p className="text-[13px] font-semibold text-[var(--color-foreground)]">
                No location-specific prayer mapped to {activeDay.shortLabel}.
              </p>
              <button
                type="button"
                onClick={() => setTripDayFilter('all')}
                className="mt-2.5 inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-[12px] bg-[var(--color-secondary)] px-4 text-[12px] font-bold text-[var(--color-foreground)]"
              >
                Show all trip prayers
              </button>
            </div>
          ) : (
            tripVisible.map((guide, index) => (
              <ShalatGuideCard
                key={guide.id}
                guide={guide}
                arabicPx={arabicPx}
                defaultOpen={scopeFilter !== 'all' && index === 0}
              />
            ))
          )}
        </section>
      )}

      {/* Group 2: Daily & Mosque Routine */}
      {showDaily && (
        <section className="space-y-2.5" aria-labelledby="shalat-daily-heading">
          <div className="px-1">
            <h2
              id="shalat-daily-heading"
              className="text-[12px] font-bold uppercase tracking-wider text-[var(--color-foreground-muted)]"
            >
              Daily &amp; Mosque Routine ({dailyMosqueGuides.length})
            </h2>
          </div>

          {dailyMosqueGuides.map((guide) => (
            <ShalatGuideCard key={guide.id} guide={guide} arabicPx={arabicPx} />
          ))}
        </section>
      )}

      {/* Group 3: Occasional & Situational */}
      {showOccasional && (
        <section className="space-y-2.5" aria-labelledby="shalat-occasional-heading">
          <div className="px-1">
            <h2
              id="shalat-occasional-heading"
              className="text-[12px] font-bold uppercase tracking-wider text-[var(--color-foreground-muted)]"
            >
              Occasional &amp; Situational ({occasionalGuides.length})
            </h2>
          </div>

          {occasionalGuides.map((guide) => (
            <ShalatGuideCard key={guide.id} guide={guide} arabicPx={arabicPx} />
          ))}
        </section>
      )}
    </div>
  );
}
