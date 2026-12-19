import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  ArrowCounterClockwise,
  Check,
  ClipboardText,
  Eye,
  ListBullets,
  ListNumbers,
  PencilSimple,
  Plus,
  TextB,
  Trash
} from '@phosphor-icons/react';
import type { DuaTitipanItem } from '../types';
import {
  applyBoldFormat,
  applyBulletList,
  applyNumberedList,
  RichDuaText,
  type TextEditResult
} from '../utils/richText';
import { ModalDialog } from './ModalDialog';

type DuaTitipanFilter = 'all' | 'to-pray' | 'done';

interface DuaTitipanSectionProps {
  items: DuaTitipanItem[];
  onAdd: (input: { requester: string; duaText: string; notes?: string }) => void;
  onEdit: (id: string, input: { requester: string; duaText: string; notes?: string }) => void;
  onTogglePrayed: (id: string) => void;
  onResetAllChecks: () => void;
  onDelete: (id: string) => void;
  onOpenBulkImport?: () => void;
}

export function DuaTitipanSection({
  items,
  onAdd,
  onEdit,
  onTogglePrayed,
  onResetAllChecks,
  onDelete,
  onOpenBulkImport
}: DuaTitipanSectionProps) {
  const [filter, setFilter] = useState<DuaTitipanFilter>('all');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [requester, setRequester] = useState('');
  const [duaText, setDuaText] = useState('');
  const [notes, setNotes] = useState('');
  const [showPreview, setShowPreview] = useState(false);
  const [formError, setFormError] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [resetNotice, setResetNotice] = useState(false);
  const resetTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const duaTextareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    return () => {
      if (resetTimerRef.current) {
        clearTimeout(resetTimerRef.current);
      }
    };
  }, []);

  const prayedCount = items.filter((i) => i.prayed).length;
  const toPrayCount = items.length - prayedCount;

  const filteredItems = items.filter((i) => {
    if (filter === 'to-pray') return !i.prayed;
    if (filter === 'done') return i.prayed;
    return true;
  });

  const openAddModal = () => {
    setEditingId(null);
    setRequester('');
    setDuaText('');
    setNotes('');
    setShowPreview(false);
    setFormError('');
    setModalOpen(true);
  };

  const openEditModal = (entry: DuaTitipanItem) => {
    setEditingId(entry.id);
    setRequester(entry.requester);
    setDuaText(entry.duaText);
    setNotes(entry.notes ?? '');
    setShowPreview(false);
    setFormError('');
    setModalOpen(true);
  };

  const applyFormat = (formatter: (el: HTMLTextAreaElement, val: string) => TextEditResult) => {
    const el = duaTextareaRef.current;
    if (!el) return;
    setShowPreview(false);
    const result = formatter(el, duaText);
    setDuaText(result.value);
    setFormError('');
    requestAnimationFrame(() => {
      el.focus();
      el.setSelectionRange(result.selectionStart, result.selectionEnd);
    });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!requester.trim() || !duaText.trim()) {
      setFormError('Sender name and du\'a request are both required.');
      return;
    }
    if (editingId) {
      onEdit(editingId, { requester, duaText, notes });
    } else {
      onAdd({ requester, duaText, notes });
    }
    setModalOpen(false);
  };

  const handleResetAll = () => {
    onResetAllChecks();
    setResetNotice(true);
    if (resetTimerRef.current) clearTimeout(resetTimerRef.current);
    resetTimerRef.current = setTimeout(() => setResetNotice(false), 3000);
  };

  return (
    <div className="space-y-3">
      {/* 2-Column Bento Stat Pair */}
      <section className="grid grid-cols-2 gap-3" aria-label="Du'a titipan progress">
        <div className="rounded-[28px] bg-[var(--color-secondary)] p-4">
          <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-foreground-muted)]">
            PRAYED
          </span>
          <div className="mt-2 flex items-baseline gap-1 tabular-nums">
            <span className="text-[36px] font-black leading-none text-[var(--color-foreground)]">
              {prayedCount}
            </span>
            <span className="text-[14px] font-bold text-[var(--color-foreground-muted)]">
              / {items.length}
            </span>
          </div>
          <p className="mt-2 text-[11px] font-semibold text-[var(--color-foreground-muted)]">
            This round
          </p>
        </div>

        <div className="rounded-[28px] bg-[var(--color-primary-subtle)] p-4">
          <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-primary)]">
            TO PRAY
          </span>
          <p className="mt-2 text-[36px] font-black leading-none tabular-nums text-[var(--color-foreground)]">
            {toPrayCount}
          </p>
          <p className="mt-2 text-[11px] font-semibold text-[var(--color-foreground-muted)]">
            Remaining requests
          </p>
        </div>
      </section>

      {/* Primary Add CTA + Reset Checks */}
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={openAddModal}
            className="flex min-h-[48px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-[12px] bg-[var(--color-primary)] px-4 text-[14px] font-bold text-[var(--color-on-primary)] transition-opacity active:opacity-85"
          >
            <Plus size={18} weight="bold" aria-hidden="true" />
            Add Du&apos;a Titipan
          </button>

          <button
            type="button"
            onClick={handleResetAll}
            disabled={prayedCount === 0}
            aria-label="Reset all du'a titipan checkmarks"
            className="inline-flex min-h-[48px] shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-[12px] border border-[var(--color-border)] bg-[var(--color-secondary)] px-3.5 text-[12px] font-bold text-[var(--color-foreground)] transition-opacity active:opacity-80 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ArrowCounterClockwise size={16} weight="bold" aria-hidden="true" />
            Reset Checks
          </button>
        </div>

        {onOpenBulkImport && (
          <button
            type="button"
            onClick={onOpenBulkImport}
            className="flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-[12px] border border-[var(--color-border)] bg-[var(--color-secondary)] px-4 text-[13px] font-bold text-[var(--color-foreground)] transition-opacity active:opacity-80"
          >
            <ClipboardText size={17} weight="bold" aria-hidden="true" />
            Paste from Notes (Bulk Import)
          </button>
        )}

        {resetNotice && (
          <p
            role="status"
            className="rounded-[12px] bg-[var(--color-success-subtle)] px-3 py-2 text-[12px] font-semibold text-[var(--color-primary)]"
          >
            Checks reset - ready for another round.
          </p>
        )}
      </div>

      {/* Status Filter Chips */}
      <div className="no-scrollbar flex gap-2 overflow-x-auto py-0.5" role="group" aria-label="Filter du'a titipan status">
        {(
          [
            { id: 'all', label: `All (${items.length})` },
            { id: 'to-pray', label: `To Pray (${toPrayCount})` },
            { id: 'done', label: `Done (${prayedCount})` }
          ] as { id: DuaTitipanFilter; label: string }[]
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

      {/* Request List */}
      <section className="space-y-2.5" aria-label="Du'a titipan list">
        {filteredItems.length === 0 ? (
          <div
            style={{ boxShadow: 'var(--elevation-level-1)' }}
            className="rounded-[28px] border border-[var(--color-border)] bg-[var(--color-surface-card)] p-5 text-center"
          >
            {items.length === 0 ? (
              <>
                <p className="text-[13px] font-semibold text-[var(--color-foreground)]">
                  No du&apos;a titipan added yet.
                </p>
                <p className="mt-1 text-[12px] text-[var(--color-foreground-muted)]">
                  Tap Add Du&apos;a Titipan above to save prayer requests from family and friends at home.
                </p>
              </>
            ) : filter === 'to-pray' && prayedCount === items.length ? (
              <>
                <p className="text-[13px] font-semibold text-[var(--color-foreground)]">
                  Alhamdulillah, all du&apos;a titipan are prayed for this round.
                </p>
                <button
                  type="button"
                  onClick={handleResetAll}
                  className="mt-3 inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-[12px] bg-[var(--color-secondary)] px-4 text-[13px] font-bold text-[var(--color-foreground)]"
                >
                  <ArrowCounterClockwise size={15} weight="bold" aria-hidden="true" />
                  Reset Checks for Another Round
                </button>
              </>
            ) : (
              <>
                <p className="text-[13px] font-semibold text-[var(--color-foreground)]">
                  Nothing under this filter.
                </p>
                <button
                  type="button"
                  onClick={() => setFilter('all')}
                  className="mt-3 inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-[12px] bg-[var(--color-secondary)] px-4 text-[13px] font-bold text-[var(--color-foreground)]"
                >
                  Show all du&apos;a titipan
                </button>
              </>
            )}
          </div>
        ) : (
          filteredItems.map((entry) => {
            const confirmingDelete = confirmDeleteId === entry.id;

            return (
              <article
                key={entry.id}
                className="rounded-[16px] bg-[var(--color-surface-muted)] p-3.5 transition-opacity"
                style={{ opacity: entry.prayed ? 0.68 : 1 }}
              >
                <div className="flex items-start gap-2.5">
                  <button
                    type="button"
                    onClick={() => onTogglePrayed(entry.id)}
                    aria-label={
                      entry.prayed
                        ? `Uncheck du'a request from ${entry.requester}`
                        : `Mark du'a request from ${entry.requester} as prayed`
                    }
                    aria-pressed={entry.prayed}
                    className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center"
                  >
                    <span
                      className="flex h-9 w-9 items-center justify-center rounded-[12px] border transition-colors"
                      style={{
                        backgroundColor: entry.prayed
                          ? 'var(--color-primary)'
                          : 'var(--color-surface-card)',
                        borderColor: entry.prayed
                          ? 'var(--color-primary)'
                          : 'var(--color-border)',
                        color: entry.prayed ? 'var(--color-on-primary)' : 'transparent'
                      }}
                    >
                      <Check size={18} weight="bold" aria-hidden="true" />
                    </span>
                  </button>

                  <div className="min-w-0 flex-1 py-0.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2
                        className="text-[14px] font-bold leading-snug text-[var(--color-foreground)]"
                        style={{ textDecoration: entry.prayed ? 'line-through' : 'none' }}
                      >
                        From: {entry.requester}
                      </h2>
                      {entry.prayedCount > 0 && (
                        <span className="rounded-full bg-[var(--color-success-subtle)] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider tabular-nums text-[var(--color-primary)]">
                          Prayed {entry.prayedCount}x
                        </span>
                      )}
                    </div>
                    <RichDuaText text={entry.duaText} className="mt-1" />
                    {entry.notes && (
                      <p className="mt-1 text-[12px] font-medium text-[var(--color-foreground-muted)]">
                        {entry.notes}
                      </p>
                    )}
                  </div>

                  <div className="flex shrink-0 items-center">
                    <button
                      type="button"
                      onClick={() => openEditModal(entry)}
                      aria-label={`Edit du'a request from ${entry.requester}`}
                      className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-[12px] text-[var(--color-foreground-muted)]"
                    >
                      <PencilSimple size={18} weight="regular" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setConfirmDeleteId((cur) => (cur === entry.id ? null : entry.id))
                      }
                      aria-label={`Delete du'a request from ${entry.requester}`}
                      className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-[12px] text-[var(--color-foreground-muted)]"
                    >
                      <Trash size={18} weight="regular" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                {confirmingDelete && (
                  <div className="mt-2.5 flex items-center justify-between gap-2 rounded-[12px] bg-[var(--color-warning-subtle)] px-3 py-2">
                    <span className="text-[12px] font-bold text-[var(--color-foreground)]">
                      Delete this du&apos;a request?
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
              </article>
            );
          })
        )}
      </section>

      <ModalDialog
        open={modalOpen}
        title={editingId ? "Edit Du'a Titipan" : "Add Du'a Titipan"}
        onClose={() => setModalOpen(false)}
      >
        <form onSubmit={handleSubmit} className="space-y-3" noValidate>
          <div>
            <label
              htmlFor="dua-titipan-requester"
              className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-[var(--color-foreground-muted)]"
            >
              From
            </label>
            <input
              id="dua-titipan-requester"
              type="text"
              autoFocus
              value={requester}
              onChange={(e) => {
                setRequester(e.target.value);
                setFormError('');
              }}
              placeholder="Family or friend's name"
              className="min-h-[44px] w-full rounded-[12px] border border-[var(--color-border)] bg-[var(--color-surface-muted)] px-3.5 text-[13px] font-semibold text-[var(--color-foreground)]"
            />
          </div>

          <div>
            <label
              htmlFor="dua-titipan-text"
              className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-[var(--color-foreground-muted)]"
            >
              Du&apos;a Request
            </label>

            {/* Rich Formatting Toolbar */}
            <div
              role="toolbar"
              aria-label="Formatting options"
              className="mb-1.5 flex items-center justify-between gap-1 rounded-[12px] border border-[var(--color-border)] bg-[var(--color-surface-card)] p-1"
            >
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => applyFormat(applyBoldFormat)}
                  aria-label="Format bold"
                  title="Bold (**text**)"
                  className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-[10px] text-[var(--color-foreground)] hover:bg-[var(--color-surface-muted)] active:opacity-75"
                >
                  <TextB size={18} weight="bold" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => applyFormat(applyBulletList)}
                  aria-label="Format bullet list"
                  title="Bullet list (- item)"
                  className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-[10px] text-[var(--color-foreground)] hover:bg-[var(--color-surface-muted)] active:opacity-75"
                >
                  <ListBullets size={18} weight="bold" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => applyFormat(applyNumberedList)}
                  aria-label="Format numbered list"
                  title="Numbered list (1. item)"
                  className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-[10px] text-[var(--color-foreground)] hover:bg-[var(--color-surface-muted)] active:opacity-75"
                >
                  <ListNumbers size={18} weight="bold" aria-hidden="true" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => setShowPreview((v) => !v)}
                aria-pressed={showPreview}
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-[10px] px-3 text-[12px] font-bold transition-colors"
                style={{
                  backgroundColor: showPreview ? 'var(--color-secondary)' : 'transparent',
                  color: showPreview ? 'var(--color-primary)' : 'var(--color-foreground-muted)'
                }}
              >
                <Eye size={16} weight="bold" aria-hidden="true" />
                {showPreview ? 'Edit' : 'Preview'}
              </button>
            </div>

            {showPreview ? (
              <div className="min-h-[112px] rounded-[12px] border border-[var(--color-border)] bg-[var(--color-surface-muted)] p-3">
                {duaText.trim() ? (
                  <RichDuaText text={duaText} />
                ) : (
                  <p className="text-[12px] font-medium text-[var(--color-foreground-muted)]">
                    Nothing to preview yet.
                  </p>
                )}
              </div>
            ) : (
              <textarea
                ref={duaTextareaRef}
                id="dua-titipan-text"
                rows={4}
                value={duaText}
                onChange={(e) => {
                  setDuaText(e.target.value);
                  setFormError('');
                }}
                placeholder="Write the prayer request from home... Use **bold**, - bullets, or 1. numbered items."
                className="w-full rounded-[12px] border border-[var(--color-border)] bg-[var(--color-surface-muted)] p-3 text-[13px] font-medium leading-relaxed text-[var(--color-foreground)]"
              />
            )}
          </div>

          <div>
            <label
              htmlFor="dua-titipan-notes"
              className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-[var(--color-foreground-muted)]"
            >
              Notes (Optional)
            </label>
            <input
              id="dua-titipan-notes"
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g. Pray in Raudhah or during Sa'i"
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
            {editingId ? 'Save Changes' : "Save Du'a Request"}
          </button>
        </form>
      </ModalDialog>
    </div>
  );
}
