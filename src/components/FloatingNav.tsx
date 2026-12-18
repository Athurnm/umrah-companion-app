import {
  Backpack,
  BookOpenText,
  CalendarCheck,
  Gift
} from '@phosphor-icons/react';
import type { TabId } from '../types';

interface FloatingNavProps {
  activeTab: TabId;
  onSelect: (tab: TabId) => void;
}

const NAV_ITEMS: { id: TabId; label: string; Icon: typeof CalendarCheck }[] = [
  { id: 'itinerary', label: 'Itinerary', Icon: CalendarCheck },
  { id: 'pack', label: 'Pack', Icon: Backpack },
  { id: 'titipan', label: 'Titipan', Icon: Gift },
  { id: 'dua', label: 'Du\'a', Icon: BookOpenText }
];

export function FloatingNav({ activeTab, onSelect }: FloatingNavProps) {
  return (
    <nav
      aria-label="Primary sections"
      style={{
        bottom: 'calc(20px + env(safe-area-inset-bottom))',
        boxShadow: 'var(--elevation-level-3)'
      }}
      className="fixed left-1/2 z-40 flex w-[85%] max-w-[332px] -translate-x-1/2 items-center justify-between rounded-[30px] border border-[var(--color-border)] bg-[var(--color-surface-card)]/95 px-5 py-2 backdrop-blur-md"
    >
      {NAV_ITEMS.map(({ id, label, Icon }) => {
        const isActive = activeTab === id;
        return (
          <button
            key={id}
            type="button"
            onClick={() => onSelect(id)}
            aria-label={label}
            aria-current={isActive ? 'page' : undefined}
            className="flex h-12 w-12 cursor-pointer flex-col items-center justify-center gap-1 rounded-[16px] transition-transform active:scale-95"
          >
            <Icon
              size={22}
              weight={isActive ? 'duotone' : 'regular'}
              aria-hidden="true"
              style={{
                color: isActive ? 'var(--color-warning)' : 'var(--color-foreground-muted)'
              }}
            />
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full"
              style={{
                backgroundColor: isActive ? 'var(--color-warning)' : 'transparent'
              }}
            />
          </button>
        );
      })}
    </nav>
  );
}
