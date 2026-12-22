import { useState, type FormEvent } from 'react';
import {
  ArrowDown,
  ArrowsDownUp,
  ArrowUp,
  Check,
  ClipboardText,
  DotsSixVertical,
  Package,
  PencilSimple,
  Plus,
  ShoppingBag,
  Trash
} from '@phosphor-icons/react';
import { stepMoveId, useTouchReorder } from '../hooks/useTouchReorder';
import type { DuaTitipanItem, TitipanItem } from '../types';
import { DuaTitipanSection } from './DuaTitipanSection';
import { ModalDialog } from './ModalDialog';

type TitipanMode = 'oleh-oleh' | 'dua-titipan';
type TitipanFilter = 'all' | 'to-buy' | 'to-pack' | 'done';

interface TitipanTabProps {
  travelerName: string;
  items: TitipanItem[];
  onAdd: (input: { requester: string; item: string; qty: string; notes?: string }) => void;
  onEdit: (id: string, input: { requester: string; item: string; qty: string; notes?: string }) => void;
  onToggleBought: (id: string) => void;
  onTogglePacked: (id: string) => void;
  onDelete: (id: string) => void;
  onReorder: (sourceId: string, targetId: string) => void;
  duaItems: DuaTitipanItem[];
  onAddDua: (input: { requester: string; duaText: string; notes?: string; isSelf?: boolean }) => void;
  onEditDua: (
    id: string,
    input: { requester: string; duaText: string; notes?: string; isSelf?: boolean }
  ) => void;
  onToggleDuaPrayed: (id: string) => void;
  onResetAllDuaChecks: () => void;
  onDeleteDua: (id: string) => void;
  onReorderDua: (sourceId: string, targetId: string) => void;
  onOpenBulkImportOlehOleh: () => void;
  onOpenBulkImportDuaTitipan: () => void;
}

export function TitipanTab({
  travelerName,
  items,
  onAdd,
  onEdit,
  onToggleBought,
  onTogglePacked,
  onDelete,
  onReorder,
  duaItems,
  onAddDua,
  onEditDua,
  onToggleDuaPrayed,
  onResetAllDuaChecks,
  onDeleteDua,
  onReorderDua,
  onOpenBulkImportOlehOleh,
  onOpenBulkImportDuaTitipan
}: TitipanTabProps) {
  const [mode, setMode] = useState<TitipanMode>('oleh-oleh');
  const [filter, setFilter] = useState<TitipanFilter>('all');
  const [reorderMode, setReorderMode] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [requester, setRequester] = useState('');
  const [itemName, setItemName] = useState('');
  const [qty, setQty] = useState('1');
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const { containerRef, getHandleProps, getItemProps } = useTouchReorder(onReorder);

  const toBuyCount = items.filter((i) => !i.bought).length;
  const toPackCount = items.filter((i) => i.bought && !i.packed).length;

  const filteredItems = items.filter((i) => {
    if (filter === 'to-buy') return !i.bought;
    if (filter === 'to-pack') return i.bought && !i.packed;
    if (filter === 'done') return i.bought && i.packed;
    return true;
  });

  const visibleIds = filteredItems.map((i) => i.id);

  const openAddModal = () => {
    setEditingId(null);
    setRequester('');
    setItemName('');
    setQty('1');
    setNotes('');
    setFormError('');
    setModalOpen(true);
  };

  const openEditModal = (entry: TitipanItem) => {
    setEditingId(entry.id);
    setRequester(entry.requester);
    setItemName(entry.item);
    setQty(entry.qty);
    setNotes(entry.notes ?? '');
    setFormError('');
    setModalOpen(true);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!requester.trim() || !itemName.trim()) {
      setFormError('Requester and item name are both required.');
      return;
    }
    if (editingId) {
      onEdit(editingId, { requester, item: itemName, qty, notes });
    } else {
      onAdd({ requester, item: itemName, qty, notes });
    }
    setModalOpen(false);
  };

  return (
    <div className="space-y-3">
      <header className="pt-1">
        <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--color-foreground-muted)]">
          {travelerName ? `${travelerName} · ` : ''}
          {mode === 'oleh-oleh' ? 'OLEH-OLEH & REQUESTS' : 'PERSONAL & FAMILY PRAYERS'}
        </p>
        <h1 className="mt-0.5 text-[28px] font-bold leading-tight tracking-tight">
          Titipan
        </h1>
      </header>

      {/* Mode Switcher: Oleh-Oleh vs Du'a Titipan */}
      <div
        role="tablist"
        aria-label="Titipan type"
        className="grid grid-cols-2 gap-1.5 rounded-[16px] border border-[var(--color-border)] bg-[var(--color-surface-card)] p-1"
      >
        {(
          [
            { id: 'oleh-oleh', label: `Oleh-Oleh (${items.length})` },
            { id: 'dua-titipan', label: `Du'a Titipan (${duaItems.length})` }
          ] as { id: TitipanMode; label: string }[]
        ).map((tab) => {
          const active = mode === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setMode(tab.id)}
              className="min-h-[44px] cursor-pointer rounded-[12px] px-3 text-[12px] font-bold tabular-nums transition-colors"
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

      {mode === 'dua-titipan' ? (
        <DuaTitipanSection
          travelerName={travelerName}
          items={duaItems}
          onAdd={onAddDua}
          onEdit={onEditDua}
          onTogglePrayed={onToggleDuaPrayed}
          onResetAllChecks={onResetAllDuaChecks}
          onDelete={onDeleteDua}
          onReorder={onReorderDua}
          onOpenBulkImport={onOpenBulkImportDuaTitipan}
        />
      ) : (
        <>
          {/* 2-Column Bento Stat Pair */}
          <section className="grid grid-cols-2 gap-3">
            <div className="rounded-[28px] bg-[var(--color-warning-subtle)] p-4">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-warning)]">
                TO BUY
              </span>
              <p className="mt-2 text-[38px] font-black leading-none tabular-nums text-[var(--color-foreground)]">
                {toBuyCount}
              </p>
              <p className="mt-2 text-[11px] font-semibold text-[var(--color-foreground-muted)]">
                Pending purchase
              </p>
            </div>

            <div className="rounded-[28px] bg-[var(--color-primary-subtle)] p-4">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-primary)]">
                TO PACK
              </span>
              <p className="mt-2 text-[38px] font-black leading-none tabular-nums text-[var(--color-foreground)]">
                {toPackCount}
              </p>
              <p className="mt-2 text-[11px] font-semibold text-[var(--color-foreground-muted)]">
                Bought, pack in tote
              </p>
            </div>
          </section>

          {/* Primary Action CTA (12px radius) */}
          <div className="space-y-2">
            <button
              type="button"
              onClick={openAddModal}
              className="flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-[12px] bg-[var(--color-primary)] px-4 text-[14px] font-bold text-[var(--color-on-primary)] transition-opacity active:opacity-85"
            >
              <Plus size={18} weight="bold" aria-hidden="true" />
              Add Titipan Request
            </button>

            <button
              type="button"
              onClick={onOpenBulkImportOlehOleh}
              className="flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-[12px] border border-[var(--color-border)] bg-[var(--color-secondary)] px-4 text-[13px] font-bold text-[var(--color-foreground)] transition-opacity active:opacity-80"
            >
              <ClipboardText size={17} weight="bold" aria-hidden="true" />
              Paste from Notes (Bulk Import)
            </button>
          </div>

          {/* Status Filter Chips + Reorder Toggle */}
          <div className="space-y-2">
            <section aria-label="Filter titipan status">
              <div className="no-scrollbar flex gap-2 overflow-x-auto py-1">
                {(
                  [
                    { id: 'all', label: `All (${items.length})` },
                    { id: 'to-buy', label: `To Buy (${toBuyCount})` },
                    { id: 'to-pack', label: `To Pack (${toPackCount})` },
                    { id: 'done', label: `Done (${items.filter((i) => i.bought && i.packed).length})` }
                  ] as { id: TitipanFilter; label: string }[]
                ).map((chip) => {
                  const active = filter === chip.id;
                  return (
                    <button
                      key={chip.id}
                      type="button"
                      onClick={() => setFilter(chip.id)}
                      aria-pressed={active}
                      className="flex min-h-[44px] shrink-0 cursor-pointer items-center rounded-full border px-3.5 text-[12px] font-bold transition-colors"
                      style={{
                        backgroundColor: active ? 'var(--color-primary)' : 'var(--color-surface-card)',
                        borderColor: active ? 'var(--color-primary)' : 'var(--color-border)',
                        color: active ? 'var(--color-on-primary)' : 'var(--color-foreground)'
                      }}
                    >
                      {chip.label}
                    </button>
                  );
                })}
              </div>
            </section>

            <div className="flex items-center justify-between px-1">
              <span className="text-[12px] font-bold uppercase tracking-wider text-[var(--color-foreground-muted)]">
                Items ({filteredItems.length})
              </span>
              <button
                type="button"
                onClick={() => {
                  setReorderMode((v) => !v);
                  setConfirmDeleteId(null);
                }}
                disabled={filteredItems.length < 2 && !reorderMode}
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
          </div>

          {/* Titipan Rows */}
          <section ref={containerRef} className="space-y-2.5" aria-label="Titipan list">
            {filteredItems.length === 0 ? (
              <div
                style={{ boxShadow: 'var(--elevation-level-1)' }}
                className="rounded-[28px] border border-[var(--color-border)] bg-[var(--color-surface-card)] p-5 text-center"
              >
                {items.length === 0 ? (
                  <>
                    <p className="text-[13px] font-semibold text-[var(--color-foreground)]">
                      No titipan requests added yet.
                    </p>
                    <p className="mt-1 text-[12px] text-[var(--color-foreground-muted)]">
                      Tap Add Titipan Request above to log family or friend oleh-oleh.
                    </p>
                  </>
                ) : (
                  <>
                    <p className="text-[13px] font-semibold text-[var(--color-foreground)]">
                      Nothing under this status filter.
                    </p>
                    <button
                      type="button"
                      onClick={() => setFilter('all')}
                      className="mt-3 inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-[12px] bg-[var(--color-secondary)] px-4 text-[13px] font-bold text-[var(--color-foreground)]"
                    >
                      Show all titipan
                    </button>
                  </>
                )}
              </div>
            ) : (
              filteredItems.map((entry, idx) => {
                const isComplete = entry.bought && entry.packed;
                const confirmingDelete = confirmDeleteId === entry.id;
                const itemProps = getItemProps(entry.id);

                return (
                  <article
                    key={entry.id}
                    data-reorder-item-id={itemProps['data-reorder-item-id']}
                    className={`rounded-[16px] bg-[var(--color-surface-muted)] p-3.5 transition-opacity ${itemProps.className ?? ''}`}
                    style={{
                      opacity: isComplete && !reorderMode ? 0.72 : 1,
                      ...itemProps.style
                    }}
                  >
                    <div className="flex items-start justify-between gap-2">
                      {reorderMode && (
                        <button
                          type="button"
                          aria-label={`Drag to reorder ${entry.item}`}
                          className="flex h-11 w-10 shrink-0 cursor-grab items-center justify-center rounded-[12px] text-[var(--color-foreground-muted)] active:cursor-grabbing"
                          {...getHandleProps(entry.id)}
                        >
                          <DotsSixVertical size={22} weight="bold" aria-hidden="true" />
                        </button>
                      )}

                      <div className="min-w-0 flex-1">
                        <h2 className="text-[14px] font-bold leading-snug text-[var(--color-foreground)]">
                          {entry.item}{' '}
                          <span className="text-[12px] font-semibold text-[var(--color-foreground-muted)]">
                            ({entry.qty})
                          </span>
                        </h2>
                        <p className="mt-0.5 text-[12px] font-semibold text-[var(--color-foreground-muted)]">
                          For: {entry.requester}
                        </p>
                        {entry.notes && (
                          <p className="mt-1 text-[12px] font-medium text-[var(--color-foreground-muted)]">
                            {entry.notes}
                          </p>
                        )}
                      </div>

                      {reorderMode ? (
                        <div className="flex shrink-0 items-center gap-0.5">
                          <button
                            type="button"
                            onClick={() => stepMoveId(visibleIds, entry.id, -1, onReorder)}
                            disabled={idx === 0}
                            aria-label={`Move ${entry.item} up`}
                            className="flex h-11 w-10 cursor-pointer items-center justify-center rounded-[10px] border border-[var(--color-border)] bg-[var(--color-surface-card)] text-[var(--color-foreground)] disabled:cursor-not-allowed disabled:opacity-35"
                          >
                            <ArrowUp size={16} weight="bold" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={() => stepMoveId(visibleIds, entry.id, 1, onReorder)}
                            disabled={idx === filteredItems.length - 1}
                            aria-label={`Move ${entry.item} down`}
                            className="flex h-11 w-10 cursor-pointer items-center justify-center rounded-[10px] border border-[var(--color-border)] bg-[var(--color-surface-card)] text-[var(--color-foreground)] disabled:cursor-not-allowed disabled:opacity-35"
                          >
                            <ArrowDown size={16} weight="bold" aria-hidden="true" />
                          </button>
                        </div>
                      ) : (
                        <div className="flex items-center gap-0.5">
                          <button
                            type="button"
                            onClick={() => openEditModal(entry)}
                            aria-label={`Edit ${entry.item}`}
                            className="flex h-11 w-10 cursor-pointer items-center justify-center rounded-[12px] text-[var(--color-foreground-muted)] hover:text-[var(--color-foreground)]"
                          >
                            <PencilSimple size={18} weight="regular" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setConfirmDeleteId((cur) => (cur === entry.id ? null : entry.id))
                            }
                            aria-label={`Delete ${entry.item}`}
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
                          Delete this request?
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
                              onDelete(entry.id);
                              setConfirmDeleteId(null);
                            }}
                            className="min-h-[36px] cursor-pointer rounded-[10px] bg-[var(--color-warning)] px-3 text-[12px] font-bold text-[var(--color-on-warning)]"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    )}

                    {!reorderMode && (
                      <div className="mt-3 grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => onToggleBought(entry.id)}
                          aria-pressed={entry.bought}
                          className="flex min-h-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-[12px] border px-3 text-[12px] font-bold transition-colors"
                          style={{
                            backgroundColor: entry.bought
                              ? 'var(--color-success-subtle)'
                              : 'var(--color-surface-card)',
                            borderColor: entry.bought ? 'var(--color-primary)' : 'var(--color-border)',
                            color: 'var(--color-foreground)'
                          }}
                        >
                          {entry.bought ? (
                            <Check size={16} weight="bold" aria-hidden="true" />
                          ) : (
                            <ShoppingBag size={16} weight="regular" aria-hidden="true" />
                          )}
                          {entry.bought ? 'Bought' : 'Mark Bought'}
                        </button>

                        <button
                          type="button"
                          onClick={() => onTogglePacked(entry.id)}
                          aria-pressed={entry.packed}
                          className="flex min-h-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-[12px] border px-3 text-[12px] font-bold transition-colors"
                          style={{
                            backgroundColor: entry.packed
                              ? 'var(--color-primary)'
                              : 'var(--color-surface-card)',
                            borderColor: entry.packed ? 'var(--color-primary)' : 'var(--color-border)',
                            color: entry.packed ? 'var(--color-on-primary)' : 'var(--color-foreground)'
                          }}
                        >
                          {entry.packed ? (
                            <Check size={16} weight="bold" aria-hidden="true" />
                          ) : (
                            <Package size={16} weight="regular" aria-hidden="true" />
                          )}
                          {entry.packed ? 'Packed' : 'Mark Packed'}
                        </button>
                      </div>
                    )}
                  </article>
                );
              })
            )}
          </section>

          <ModalDialog
            open={modalOpen}
            title={editingId ? 'Edit Titipan Request' : 'Add Titipan Request'}
            onClose={() => setModalOpen(false)}
          >
            <form onSubmit={handleSubmit} className="space-y-3" noValidate>
              <div>
                <label
                  htmlFor="titipan-requester"
                  className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-[var(--color-foreground-muted)]"
                >
                  Requester
                </label>
                <input
                  id="titipan-requester"
                  type="text"
                  autoFocus
                  value={requester}
                  onChange={(e) => {
                    setRequester(e.target.value);
                    setFormError('');
                  }}
                  placeholder="Your family or friend's name"
                  className="min-h-[44px] w-full rounded-[12px] border border-[var(--color-border)] bg-[var(--color-surface-muted)] px-3.5 text-[13px] font-semibold text-[var(--color-foreground)]"
                />
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div className="col-span-2">
                  <label
                    htmlFor="titipan-item"
                    className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-[var(--color-foreground-muted)]"
                  >
                    Item
                  </label>
                  <input
                    id="titipan-item"
                    type="text"
                    value={itemName}
                    onChange={(e) => {
                      setItemName(e.target.value);
                      setFormError('');
                    }}
                    placeholder="e.g. Kurma Ajwa"
                    className="min-h-[44px] w-full rounded-[12px] border border-[var(--color-border)] bg-[var(--color-surface-muted)] px-3.5 text-[13px] font-semibold text-[var(--color-foreground)]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="titipan-qty"
                    className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-[var(--color-foreground-muted)]"
                  >
                    Qty
                  </label>
                  <input
                    id="titipan-qty"
                    type="text"
                    value={qty}
                    onChange={(e) => setQty(e.target.value)}
                    placeholder="1"
                    className="min-h-[44px] w-full rounded-[12px] border border-[var(--color-border)] bg-[var(--color-surface-muted)] px-3 text-[13px] font-semibold text-[var(--color-foreground)]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="titipan-notes"
                  className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-[var(--color-foreground-muted)]"
                >
                  Notes (Optional)
                </label>
                <input
                  id="titipan-notes"
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Size, shop preference, etc."
                  className="min-h-[44px] w-full rounded-[12px] border border-[var(--color-border)] bg-[var(--color-surface-muted)] px-3.5 text-[13px] font-medium text-[var(--color-foreground)]"
                />
              </div>

              {formError && (
                <p role="alert" className="text-[12px] font-semibold text-[var(--color-warning)]">
                  {formError}
                </p>
              )}

              <button
                type="submit"
                className="flex min-h-[48px] w-full cursor-pointer items-center justify-center rounded-[12px] bg-[var(--color-primary)] px-4 text-[14px] font-bold text-[var(--color-on-primary)]"
              >
                {editingId ? 'Save Changes' : 'Save Titipan'}
              </button>
            </form>
          </ModalDialog>
        </>
      )}
    </div>
  );
}
