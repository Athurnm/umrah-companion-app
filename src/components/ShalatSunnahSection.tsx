import { useState } from 'react';
import { CaretDown, Clock, MapPin } from '@phosphor-icons/react';
import { TRIP_DAYS } from '../data/itinerary';
import { SHALAT_SUNNAH_GUIDES } from '../data/shalatSunnah';
import type { ShalatSunnahGuide } from '../types';

interface ShalatSunnahSectionProps {
  activeDayIndex: number;
  arabicPx: number;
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
  return (
    <details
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

      <div className="space-y-3 border-t border-[var(--color-border)] px-4 pb-4 pt-3">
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

        {/* Post-Prayer Do'a */}
        <div>
          <span className="block text-[10px] font-bold uppercase tracking-wider text-[var(--color-foreground-muted)]">
            {guide.doa.title}
          </span>
          <div className="mt-1.5 rounded-[14px] bg-[var(--color-surface-muted)] p-3.5">
            <p
              lang="ar"
              dir="rtl"
              style={{ fontSize: `${arabicPx}px` }}
              className="arabic-text text-[var(--color-foreground)]"
            >
              {guide.doa.arabic}
            </p>
          </div>
          <p className="mt-2 text-[12px] font-semibold italic leading-relaxed text-[var(--color-foreground)]">
            {guide.doa.latin}
          </p>
          <p className="mt-0.5 text-[12px] font-medium leading-relaxed text-[var(--color-foreground-muted)]">
            {guide.doa.translation}
          </p>
          <p className="mt-1 text-[11px] font-semibold text-[var(--color-primary)]">
            Basis: {guide.doa.basis}
          </p>
        </div>
      </div>
    </details>
  );
}

export function ShalatSunnahSection({ activeDayIndex, arabicPx }: ShalatSunnahSectionProps) {
  const [filterMode, setFilterMode] = useState<'today' | 'all'>('today');
  const activeDay = TRIP_DAYS[activeDayIndex] ?? TRIP_DAYS[0];

  const locationGuides =
    filterMode === 'today'
      ? SHALAT_SUNNAH_GUIDES.filter(
          (g) => g.scope === 'location' && g.days.includes(activeDayIndex)
        )
      : SHALAT_SUNNAH_GUIDES.filter((g) => g.scope === 'location');

  const generalGuides = SHALAT_SUNNAH_GUIDES.filter((g) => g.scope === 'general');

  return (
    <div className="space-y-4">
      <div className="flex gap-2" role="group" aria-label="Filter shalat sunnah">
        {(
          [
            { id: 'today', label: 'Selected Day' },
            { id: 'all', label: 'All Prayers' }
          ] as const
        ).map((opt) => {
          const active = filterMode === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => setFilterMode(opt.id)}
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

      {/* Location / Trip-Specific Sunnah Prayers */}
      <section className="space-y-2.5" aria-labelledby="shalat-location-heading">
        <div className="px-1">
          <h2
            id="shalat-location-heading"
            className="text-[12px] font-bold uppercase tracking-wider text-[var(--color-foreground-muted)]"
          >
            {filterMode === 'today'
              ? `Recommended for ${activeDay.shortLabel} (${activeDay.location})`
              : 'Location & Trip Sunnah Prayers'}
          </h2>
        </div>

        {locationGuides.length === 0 ? (
          <div className="rounded-[24px] border border-[var(--color-border)] bg-[var(--color-surface-card)] p-4 text-center">
            <p className="text-[13px] font-semibold text-[var(--color-foreground)]">
              No location-specific prayer mapped to this day.
            </p>
            <button
              type="button"
              onClick={() => setFilterMode('all')}
              className="mt-2.5 inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-[12px] bg-[var(--color-secondary)] px-4 text-[12px] font-bold text-[var(--color-foreground)]"
            >
              Show all location prayers
            </button>
          </div>
        ) : (
          locationGuides.map((guide, index) => (
            <ShalatGuideCard
              key={guide.id}
              guide={guide}
              arabicPx={arabicPx}
              defaultOpen={filterMode === 'today' && index === 0}
            />
          ))
        )}
      </section>

      {/* General Daily Sunnah Prayers */}
      <section className="space-y-2.5" aria-labelledby="shalat-general-heading">
        <div className="px-1">
          <h2
            id="shalat-general-heading"
            className="text-[12px] font-bold uppercase tracking-wider text-[var(--color-foreground-muted)]"
          >
            Daily General Sunnah
          </h2>
        </div>

        {generalGuides.map((guide) => (
          <ShalatGuideCard key={guide.id} guide={guide} arabicPx={arabicPx} />
        ))}
      </section>
    </div>
  );
}
