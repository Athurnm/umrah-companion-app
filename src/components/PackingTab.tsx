import { useState, type FormEvent } from 'react';
import {
  ArrowDown,
  ArrowsDownUp,
  ArrowUp,
  Check,
  ClipboardText,
  DotsSixVertical,
  PencilSimple,
  Plus,
  Trash
} from '@phosphor-icons/react';
import { PACKING_CATEGORIES, SEED_PACKING_ITEMS } from '../data/packing';
import { resolveOrderedPackingItems } from '../hooks/useAppState';
import { stepMoveId, useTouchReorder } from '../hooks/useTouchReorder';
import type { PackingCategory, PackingItem, PackingItemOverride } from '../types';
import { ModalDialog } from './ModalDialog';

interface PackingTabProps {
  travelerName: string;
  checkedIds: string[];
  customItems: PackingItem[];
  deletedSeedIds: string[];
  itemOverrides: Record<string, PackingItemOverride>;
  itemOrder: string[];
  onToggleItem: (id: string) => void;
  onAddCustomItem: (category: PackingCategory, label: string, note?: string) => void;
  onEditItem: (
    id: string,
    input: { label: string; category: PackingCategory; note?: string }
  ) => void;
  onDeleteItem: (id: string) => void;
  onReorderItems: (sourceId: string, targetId: string) => void;
  onOpenBulkImport: () => void;
}

export function PackingTab({
  travelerName,
  checkedIds,
  customItems,
  deletedSeedIds,
  itemOverrides,
  itemOrder,
  onToggleItem,
  onAddCustomItem,
  onEditItem,
  onDeleteItem,
  onReorderItems,
  onOpenBulkImport
}: PackingTabProps) {
  const [selectedCategory, setSelectedCategory] = useState<'all' | PackingCategory>('all');
  const [hideChecked, setHideChecked] = useState(false);
  const [reorderMode, setReorderMode] = useState(false);
  const [newLabel, setNewLabel] = useState('');
  const [newNote, setNewNote] = useState('');
  const [newCategory, setNewCategory] = useState<PackingCategory>('cabin-bag');
  const [formError, setFormError] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  // Edit modal state
  const [editingItem, setEditingItem] = useState<PackingItem | null>(null);
  const [editLabel, setEditLabel] = useState('');
  const [editCategory, setEditCategory] = useState<PackingCategory>('cabin-bag');
  const [editNote, setEditNote] = useState('');
  const [editError, setEditError] = useState('');

  const { containerRef, getHandleProps, getItemProps } = useTouchReorder(onReorderItems);

  const allItems = resolveOrderedPackingItems(
    SEED_PACKING_ITEMS,
    customItems,
    deletedSeedIds,
    itemOverrides,
    itemOrder
  );
  const totalChecked = allItems.filter((item) => checkedIds.includes(item.id)).length;

  const visibleItems = allItems.filter((item) => {
    if (selectedCategory !== 'all' && item.category !== selectedCategory) return false;
    if (hideChecked && checkedIds.includes(item.id)) return false;
    return true;
  });

  const visibleIds = visibleItems.map((item) => item.id);

  const openEditModal = (item: PackingItem) => {
    setEditingItem(item);
    setEditLabel(item.label);
    setEditCategory(item.category);
    setEditNote(item.note ?? '');
    setEditError('');
  };

  const handleEditSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!editingItem) return;
    if (!editLabel.trim()) {
      setEditError('Item name is required.');
      return;
    }
    onEditItem(editingItem.id, {
      label: editLabel,
      category: editCategory,
      note: editNote
    });
    setEditingItem(null);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!newLabel.trim()) {
      setFormError('Enter an item name before adding.');
      return;
    }
    onAddCustomItem(newCategory, newLabel, newNote);
    setNewLabel('');
    setNewNote('');
    setFormError('');
  };

  return (
    <div className="space-y-3">
      <header className="pt-1">
        <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--color-foreground-muted)]">
          {travelerName ? `${travelerName} · ` : ''}6 BAGGAGE &amp; PREP GROUPS
        </p>
        <h1 className="mt-0.5 text-[28px] font-bold leading-tight tracking-tight">
          Packing
        </h1>
      </header>

      {/* Saturated Hero Card with Oversized Numeral + Hide Checked Switch */}
      <section className="rounded-[28px] bg-[var(--color-primary)] p-5 text-[var(--color-on-primary)]">
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider opacity-85">
              READINESS PROGRESS
            </span>
            <div className="mt-2 flex items-baseline gap-1.5 tabular-nums">
              <span className="text-[40px] font-black leading-none">{totalChecked}</span>
              <span className="text-[16px] font-bold opacity-80">/ {allItems.length}</span>
            </div>
          </div>

          <button
            type="button"
            role="switch"
            aria-checked={hideChecked}
            onClick={() => setHideChecked((v) => !v)}
            className="flex min-h-[44px] cursor-pointer items-center gap-2.5 rounded-[16px] bg-white/12 px-3 py-2 text-[12px] font-bold text-white"
          >
            <span>Hide checked</span>
            <span
              aria-hidden="true"
              className="relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors"
              style={{
                backgroundColor: hideChecked ? 'var(--color-warning)' : 'rgba(255,255,255,0.28)'
              }}
            >
              <span
                className="inline-block h-5 w-5 rounded-full bg-white transition-transform"
                style={{
                  transform: hideChecked ? 'translateX(22px)' : 'translateX(2px)'
                }}
              />
            </span>
          </button>
        </div>
      </section>

      {/* Category Chips with Counts */}
      <section aria-label="Filter packing categories">
        <div className="no-scrollbar flex gap-2 overflow-x-auto py-1">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            aria-pressed={selectedCategory === 'all'}
            className="flex min-h-[44px] shrink-0 cursor-pointer items-center gap-1.5 rounded-full border px-3.5 text-[12px] font-bold transition-colors"
            style={{
              backgroundColor:
                selectedCategory === 'all' ? 'var(--color-primary)' : 'var(--color-surface-card)',
              borderColor:
                selectedCategory === 'all' ? 'var(--color-primary)' : 'var(--color-border)',
              color:
                selectedCategory === 'all' ? 'var(--color-on-primary)' : 'var(--color-foreground)'
            }}
          >
            All ({totalChecked}/{allItems.length})
          </button>

          {PACKING_CATEGORIES.map((cat) => {
            const catItems = allItems.filter((i) => i.category === cat.id);
            const catChecked = catItems.filter((i) => checkedIds.includes(i.id)).length;
            const active = selectedCategory === cat.id;

            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                aria-pressed={active}
                className="flex min-h-[44px] shrink-0 cursor-pointer items-center gap-1.5 rounded-full border px-3.5 text-[12px] font-bold transition-colors"
                style={{
                  backgroundColor: active ? 'var(--color-primary)' : 'var(--color-surface-card)',
                  borderColor: active ? 'var(--color-primary)' : 'var(--color-border)',
                  color: active ? 'var(--color-on-primary)' : 'var(--color-foreground)'
                }}
              >
                {cat.label} ({catChecked}/{catItems.length})
              </button>
            );
          })}
        </div>
      </section>

      {/* Checklist Header + Reorder Mode Toggle */}
      <div className="flex items-center justify-between gap-2 px-1">
        <span className="text-[12px] font-bold uppercase tracking-wider text-[var(--color-foreground-muted)]">
          Checklist ({visibleItems.length})
        </span>
        <button
          type="button"
          onClick={() => {
            setReorderMode((v) => !v);
            setConfirmDeleteId(null);
          }}
          disabled={visibleItems.length < 2 && !reorderMode}
          aria-pressed={reorderMode}
          className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-full border px-3.5 text-[12px] font-bold transition-colors disabled:cursor-not-allowed disabled:opacity-40"
          style={{
            backgroundColor: reorderMode ? 'var(--color-primary)' : 'var(--color-surface-card)',
            borderColor: reorderMode ? 'var(--color-primary)' : 'var(--color-border)',
            color: reorderMode ? 'var(--color-on-primary)' : 'var(--color-foreground)'
          }}
        >
          <ArrowsDownUp size={15} weight="bold" aria-hidden="true" />
          {reorderMode ? 'Done Reordering' : 'Reorder'}
        </button>
      </div>

      {/* Checklist Rows */}
      <section ref={containerRef} className="space-y-2.5" aria-label="Packing checklist">
        {visibleItems.length === 0 ? (
          <div
            style={{ boxShadow: 'var(--elevation-level-1)' }}
            className="rounded-[28px] border border-[var(--color-border)] bg-[var(--color-surface-card)] p-5 text-center"
          >
            <p className="text-[13px] font-semibold text-[var(--color-foreground)]">
              All items in this view are checked.
            </p>
            <p className="mt-1 text-[12px] text-[var(--color-foreground-muted)]">
              Turn off Hide checked to review packed items.
            </p>
            {hideChecked && (
              <button
                type="button"
                onClick={() => setHideChecked(false)}
                className="mt-3 inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-[12px] bg-[var(--color-secondary)] px-4 text-[13px] font-bold text-[var(--color-foreground)]"
              >
                Show checked items
              </button>
            )}
          </div>
        ) : (
          visibleItems.map((item, idx) => {
            const isChecked = checkedIds.includes(item.id);
            const categoryLabel =
              PACKING_CATEGORIES.find((c) => c.id === item.category)?.label ?? item.category;
            const confirmingDelete = confirmDeleteId === item.id;
            const isEditedSeed = !item.isCustom && Boolean(itemOverrides[item.id]);
            const itemProps = getItemProps(item.id);

            return (
              <div
                key={item.id}
                data-reorder-item-id={itemProps['data-reorder-item-id']}
                className={`rounded-[16px] bg-[var(--color-surface-muted)] p-3 transition-opacity ${itemProps.className ?? ''}`}
                style={{
                  opacity: isChecked && !reorderMode ? 0.65 : 1,
                  ...itemProps.style
                }}
              >
                <div className="flex items-start gap-2">
                  {reorderMode ? (
                    <button
                      type="button"
                      aria-label={`Drag to reorder ${item.label}`}
                      className="flex h-11 w-10 shrink-0 cursor-grab items-center justify-center rounded-[12px] text-[var(--color-foreground-muted)] active:cursor-grabbing"
                      {...getHandleProps(item.id)}
                    >
                      <DotsSixVertical size={22} weight="bold" aria-hidden="true" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onToggleItem(item.id)}
                      aria-label={isChecked ? `Uncheck ${item.label}` : `Check ${item.label}`}
                      aria-pressed={isChecked}
                      className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center"
                    >
                      <span
                        className="flex h-10 w-10 items-center justify-center rounded-[12px] border transition-colors"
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

                  <button
                    type="button"
                    disabled={reorderMode}
                    onClick={() => {
                      if (!reorderMode) onToggleItem(item.id);
                    }}
                    className="min-w-0 flex-1 py-1 text-left disabled:cursor-default cursor-pointer"
                  >
                    <span
                      className="block text-[13px] font-semibold leading-snug text-[var(--color-foreground)]"
                      style={{ textDecoration: isChecked && !reorderMode ? 'line-through' : 'none' }}
                    >
                      {item.label}
                    </span>
                    <span className="mt-1 flex flex-wrap items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[var(--color-foreground-muted)]">
                      <span>{categoryLabel}</span>
                      {item.isCustom && <span>· Custom</span>}
                      {isEditedSeed && <span>· Edited</span>}
                    </span>
                    {item.note && (
                      <span className="mt-1 block text-[12px] font-medium text-[var(--color-foreground-muted)]">
                        {item.note}
                      </span>
                    )}
                  </button>

                  {reorderMode ? (
                    <div className="flex shrink-0 items-center gap-0.5">
                      <button
                        type="button"
                        onClick={() => stepMoveId(visibleIds, item.id, -1, onReorderItems)}
                        disabled={idx === 0}
                        aria-label={`Move ${item.label} up`}
                        className="flex h-11 w-10 cursor-pointer items-center justify-center rounded-[10px] border border-[var(--color-border)] bg-[var(--color-surface-card)] text-[var(--color-foreground)] disabled:cursor-not-allowed disabled:opacity-35"
                      >
                        <ArrowUp size={16} weight="bold" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => stepMoveId(visibleIds, item.id, 1, onReorderItems)}
                        disabled={idx === visibleItems.length - 1}
                        aria-label={`Move ${item.label} down`}
                        className="flex h-11 w-10 cursor-pointer items-center justify-center rounded-[10px] border border-[var(--color-border)] bg-[var(--color-surface-card)] text-[var(--color-foreground)] disabled:cursor-not-allowed disabled:opacity-35"
                      >
                        <ArrowDown size={16} weight="bold" aria-hidden="true" />
                      </button>
                    </div>
                  ) : (
                    <div className="flex shrink-0 items-center">
                      <button
                        type="button"
                        onClick={() => openEditModal(item)}
                        aria-label={`Edit ${item.label}`}
                        className="flex h-11 w-10 cursor-pointer items-center justify-center rounded-[12px] text-[var(--color-foreground-muted)] hover:text-[var(--color-foreground)]"
                      >
                        <PencilSimple size={18} weight="regular" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setConfirmDeleteId((cur) => (cur === item.id ? null : item.id))
                        }
                        aria-label={`Delete ${item.label}`}
                        className="flex h-11 w-10 cursor-pointer items-center justify-center rounded-[12px] text-[var(--color-foreground-muted)] hover:text-[var(--color-warning)]"
                      >
                        <Trash size={18} weight="regular" aria-hidden="true" />
                      </button>
                    </div>
                  )}
                </div>

                {confirmingDelete && !reorderMode && (
                  <div className="mt-2.5 flex items-center justify-between gap-2 rounded-[12px] bg-[var(--color-warning-subtle)] px-3 py-2">
                    <span className="text-[12px] font-bold text-[var(--color-foreground)]">
                      Delete this item?
                    </span>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(null)}
                        className="min-h-[36px] cursor-pointer rounded-[10px] bg-[var(--color-surface-card)] px-3 text-[12px] font-bold text-[var(--color-foreground)]"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          onDeleteItem(item.id);
                          setConfirmDeleteId(null);
                        }}
                        className="min-h-[36px] cursor-pointer rounded-[10px] bg-[var(--color-warning)] px-3 text-[12px] font-bold text-[var(--color-on-warning)]"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
      </section>

      {/* Inline Add Custom Item Card */}
      <section
        style={{ boxShadow: 'var(--elevation-level-1)' }}
        className="rounded-[28px] border border-[var(--color-border)] bg-[var(--color-surface-card)] p-4"
      >
        <h2 className="text-[13px] font-bold uppercase tracking-wider text-[var(--color-foreground-muted)]">
          Add Custom Item
        </h2>
        <form onSubmit={handleSubmit} className="mt-3 space-y-2.5" noValidate>
          <div>
            <label htmlFor="custom-pack-label" className="sr-only">
              Item name
            </label>
            <input
              id="custom-pack-label"
              type="text"
              value={newLabel}
              onChange={(e) => {
                setNewLabel(e.target.value);
                setFormError('');
              }}
              placeholder="Item name (e.g. Extra safety pins)"
              className="min-h-[44px] w-full rounded-[12px] border border-[var(--color-border)] bg-[var(--color-surface-muted)] px-3.5 text-[13px] font-semibold text-[var(--color-foreground)]"
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label htmlFor="custom-pack-category" className="sr-only">
                Bag category
              </label>
              <select
                id="custom-pack-category"
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value as PackingCategory)}
                className="min-h-[44px] w-full rounded-[12px] border border-[var(--color-border)] bg-[var(--color-surface-muted)] px-3 text-[12px] font-bold text-[var(--color-foreground)]"
              >
                {PACKING_CATEGORIES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="custom-pack-note" className="sr-only">
                Optional note
              </label>
              <input
                id="custom-pack-note"
                type="text"
                value={newNote}
                onChange={(e) => setNewNote(e.target.value)}
                placeholder="Note (optional)"
                className="min-h-[44px] w-full rounded-[12px] border border-[var(--color-border)] bg-[var(--color-surface-muted)] px-3 text-[12px] font-medium text-[var(--color-foreground)]"
              />
            </div>
          </div>

          {formError && (
            <p role="alert" className="text-[12px] font-semibold text-[var(--color-warning)]">
              {formError}
            </p>
          )}

          <button
            type="submit"
            className="flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-[12px] bg-[var(--color-primary)] px-4 text-[13px] font-bold text-[var(--color-on-primary)] transition-opacity active:opacity-85"
          >
            <Plus size={18} weight="bold" aria-hidden="true" />
            Add to Checklist
          </button>

          <button
            type="button"
            onClick={onOpenBulkImport}
            className="flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-[12px] border border-[var(--color-border)] bg-[var(--color-secondary)] px-4 text-[13px] font-bold text-[var(--color-foreground)] transition-opacity active:opacity-80"
          >
            <ClipboardText size={17} weight="bold" aria-hidden="true" />
            Paste from Notes (Bulk Import)
          </button>
        </form>
      </section>

      {/* Edit Packing Item Modal */}
      <ModalDialog
        open={editingItem !== null}
        title="Edit Packing Item"
        onClose={() => setEditingItem(null)}
      >
        <form onSubmit={handleEditSubmit} className="space-y-3" noValidate>
          <div>
            <label
              htmlFor="edit-pack-label"
              className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-[var(--color-foreground-muted)]"
            >
              Item Name
            </label>
            <input
              id="edit-pack-label"
              type="text"
              autoFocus
              value={editLabel}
              onChange={(e) => {
                setEditLabel(e.target.value);
                setEditError('');
              }}
              className="min-h-[44px] w-full rounded-[12px] border border-[var(--color-border)] bg-[var(--color-surface-muted)] px-3.5 text-[13px] font-semibold text-[var(--color-foreground)]"
            />
          </div>

          <div>
            <label
              htmlFor="edit-pack-category"
              className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-[var(--color-foreground-muted)]"
            >
              Bag Category
            </label>
            <select
              id="edit-pack-category"
              value={editCategory}
              onChange={(e) => setEditCategory(e.target.value as PackingCategory)}
              className="min-h-[44px] w-full rounded-[12px] border border-[var(--color-border)] bg-[var(--color-surface-muted)] px-3 text-[13px] font-bold text-[var(--color-foreground)]"
            >
              {PACKING_CATEGORIES.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="edit-pack-note"
              className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-[var(--color-foreground-muted)]"
            >
              Note (Optional)
            </label>
            <input
              id="edit-pack-note"
              type="text"
              value={editNote}
              onChange={(e) => setEditNote(e.target.value)}
              placeholder="Packing tip, quantity, or constraint"
              className="min-h-[44px] w-full rounded-[12px] border border-[var(--color-border)] bg-[var(--color-surface-muted)] px-3.5 text-[13px] font-medium text-[var(--color-foreground)]"
            />
          </div>

          {editError && (
            <p role="alert" className="text-[12px] font-semibold text-[var(--color-warning)]">
              {editError}
            </p>
          )}

          <button
            type="submit"
            className="flex min-h-[48px] w-full cursor-pointer items-center justify-center rounded-[12px] bg-[var(--color-primary)] px-4 text-[14px] font-bold text-[var(--color-on-primary)]"
          >
            Save Changes
          </button>
        </form>
      </ModalDialog>
    </div>
  );
}
