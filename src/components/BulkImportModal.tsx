import { useEffect, useState } from 'react';
import {
  Check,
  CircleNotch,
  ClipboardText,
  Eye,
  PencilSimple,
  Sparkle,
  WarningCircle,
  WifiSlash
} from '@phosphor-icons/react';
import { PACKING_CATEGORIES } from '../data/packing';
import type {
  BulkParseResult,
  BulkParseTarget,
  PackingCategory
} from '../types';
import { parseNotesOffline } from '../utils/offlineNoteParser';
import { RichDuaText } from '../utils/richText';
import { ModalDialog } from './ModalDialog';

interface EditableDuaRow {
  key: string;
  include: boolean;
  requester: string;
  duaText: string;
  notes: string;
  isSelf: boolean;
}

interface EditableTitipanRow {
  key: string;
  include: boolean;
  requester: string;
  item: string;
  qty: string;
  notes: string;
}

interface EditablePackingRow {
  key: string;
  include: boolean;
  category: PackingCategory;
  label: string;
  note: string;
}

interface BulkImportModalProps {
  open: boolean;
  initialTarget: BulkParseTarget;
  travelerName?: string;
  onClose: () => void;
  onSaveDuaTitipan: (
    entries: Array<{ requester: string; duaText: string; notes?: string; isSelf?: boolean }>
  ) => void;
  onSaveTitipan: (
    entries: Array<{ requester: string; item: string; qty: string; notes?: string }>
  ) => void;
  onSavePacking: (
    entries: Array<{ category: PackingCategory; label: string; note?: string }>
  ) => void;
}

const TARGET_OPTIONS: Array<{ id: BulkParseTarget; label: string }> = [
  { id: 'auto', label: 'Auto-detect All' },
  { id: 'dua-titipan', label: "Du'a Titipan" },
  { id: 'oleh-oleh', label: 'Oleh-Oleh' },
  { id: 'packing', label: 'Packing' }
];

const PERSONAL_DETECT_RE =
  /^(?:me|myself|self|my\s+du'?a|personal|personal\s+note|saya|pribadi|diri\s+sendiri|catatan\s+pribadi|doa\s+pribadi|doaku)$/i;

export function BulkImportModal({
  open,
  initialTarget,
  travelerName,
  onClose,
  onSaveDuaTitipan,
  onSaveTitipan,
  onSavePacking
}: BulkImportModalProps) {
  const [target, setTarget] = useState<BulkParseTarget>(initialTarget);
  const [rawText, setRawText] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [canFallbackOffline, setCanFallbackOffline] = useState(false);
  const [usedOfflineParser, setUsedOfflineParser] = useState(false);
  const [hasParsed, setHasParsed] = useState(false);
  const [duaRows, setDuaRows] = useState<EditableDuaRow[]>([]);
  const [editingDuaKeys, setEditingDuaKeys] = useState<Record<string, boolean>>({});
  const [titipanRows, setTitipanRows] = useState<EditableTitipanRow[]>([]);
  const [packingRows, setPackingRows] = useState<EditablePackingRow[]>([]);
  const [savedSummary, setSavedSummary] = useState('');
  const [isOnline, setIsOnline] = useState(() =>
    typeof navigator === 'undefined' ? true : navigator.onLine
  );

  useEffect(() => {
    if (open) {
      setTarget(initialTarget);
      setErrorMsg('');
      setCanFallbackOffline(false);
      setSavedSummary('');
      setEditingDuaKeys({});
      setIsOnline(typeof navigator === 'undefined' ? true : navigator.onLine);
    }
  }, [open, initialTarget]);

  useEffect(() => {
    const onOnline = () => setIsOnline(true);
    const onOffline = () => setIsOnline(false);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    };
  }, []);

  const applyParsedResult = (data: Partial<BulkParseResult>, offline: boolean) => {
    const stamp = Date.now();
    const normTraveler = travelerName?.trim().toLowerCase() ?? '';
    setEditingDuaKeys({});
    setUsedOfflineParser(offline);
    setCanFallbackOffline(false);
    setErrorMsg('');
    setDuaRows(
      (Array.isArray(data.duaTitipan) ? data.duaTitipan : []).map((d, i) => {
        const req = d.requester ?? '';
        const detectedSelf =
          d.isSelf === true ||
          PERSONAL_DETECT_RE.test(req.trim()) ||
          (normTraveler.length > 0 && req.trim().toLowerCase() === normTraveler);
        return {
          key: `pd-${stamp}-${i}`,
          include: true,
          requester: req,
          duaText: d.duaText ?? '',
          notes: d.notes ?? '',
          isSelf: d.isSelf !== undefined ? d.isSelf : detectedSelf
        };
      })
    );
    setTitipanRows(
      (Array.isArray(data.titipan) ? data.titipan : []).map((t, i) => ({
        key: `pt-${stamp}-${i}`,
        include: true,
        requester: t.requester ?? '',
        item: t.item ?? '',
        qty: t.qty || '1',
        notes: t.notes ?? ''
      }))
    );
    setPackingRows(
      (Array.isArray(data.packing) ? data.packing : []).map((p, i) => ({
        key: `pp-${stamp}-${i}`,
        include: true,
        category: p.category,
        label: p.label ?? '',
        note: p.note ?? ''
      }))
    );
    setHasParsed(true);
  };

  const totalSelected =
    duaRows.filter(
      (r) => r.include && r.duaText.trim() && (r.isSelf || r.requester.trim())
    ).length +
    titipanRows.filter((r) => r.include && r.item.trim() && r.requester.trim()).length +
    packingRows.filter((r) => r.include && r.label.trim()).length;

  const totalFound = duaRows.length + titipanRows.length + packingRows.length;

  const handleParseOffline = () => {
    const trimmed = rawText.trim();
    if (!trimmed) {
      setErrorMsg('Paste your notes first before extracting items.');
      return;
    }
    setSavedSummary('');
    const result = parseNotesOffline(trimmed, target, travelerName);
    applyParsedResult(result, true);
  };

  const handleParse = async () => {
    const trimmed = rawText.trim();
    if (!trimmed) {
      setErrorMsg('Paste your notes first before extracting items.');
      return;
    }
    if (!isOnline) {
      handleParseOffline();
      return;
    }

    setLoading(true);
    setErrorMsg('');
    setCanFallbackOffline(false);
    setSavedSummary('');

    try {
      const res = await fetch('/api/parse-notes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: trimmed, target })
      });
      const data = (await res.json().catch(() => ({}))) as Partial<BulkParseResult> & {
        error?: string;
      };

      if (!res.ok) {
        setErrorMsg(data.error || `Parsing failed (HTTP ${res.status}).`);
        setCanFallbackOffline(true);
        return;
      }

      applyParsedResult(data, false);
    } catch {
      setErrorMsg('Could not reach the online parser right now.');
      setCanFallbackOffline(true);
    } finally {
      setLoading(false);
    }
  };

  const handleSaveSelected = () => {
    const duaToSave = duaRows
      .filter((r) => r.include && r.duaText.trim() && (r.isSelf || r.requester.trim()))
      .map((r) => ({
        requester: r.isSelf ? r.requester.trim() || "My Du'a" : r.requester.trim(),
        duaText: r.duaText,
        notes: r.notes || undefined,
        isSelf: r.isSelf
      }));

    const titipanToSave = titipanRows
      .filter((r) => r.include && r.requester.trim() && r.item.trim())
      .map((r) => ({
        requester: r.requester,
        item: r.item,
        qty: r.qty || '1',
        notes: r.notes || undefined
      }));

    const packingToSave = packingRows
      .filter((r) => r.include && r.label.trim())
      .map((r) => ({ category: r.category, label: r.label, note: r.note || undefined }));

    if (duaToSave.length > 0) onSaveDuaTitipan(duaToSave);
    if (titipanToSave.length > 0) onSaveTitipan(titipanToSave);
    if (packingToSave.length > 0) onSavePacking(packingToSave);

    const parts: string[] = [];
    if (duaToSave.length > 0) parts.push(`${duaToSave.length} du'a`);
    if (titipanToSave.length > 0) parts.push(`${titipanToSave.length} oleh-oleh`);
    if (packingToSave.length > 0) parts.push(`${packingToSave.length} packing`);

    setSavedSummary(`Saved ${parts.join(', ')} to your local list.`);
    setRawText('');
    setDuaRows([]);
    setEditingDuaKeys({});
    setTitipanRows([]);
    setPackingRows([]);
    setHasParsed(false);
    setUsedOfflineParser(false);
    setTimeout(() => {
      onClose();
    }, 900);
  };

  return (
    <ModalDialog open={open} title="Import from Notes" onClose={onClose}>
      <div className="space-y-3.5">
        {!isOnline && (
          <div className="flex items-start gap-2 rounded-[12px] bg-[var(--color-primary-subtle)] p-3 text-[12px] font-semibold text-[var(--color-foreground)]">
            <WifiSlash size={18} weight="bold" aria-hidden="true" className="mt-0.5 shrink-0 text-[var(--color-primary)]" />
            <span>Offline Mode: local parser active — no internet required.</span>
          </div>
        )}

        <div>
          <span className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-[var(--color-foreground-muted)]">
            Extract Mode
          </span>
          <div className="no-scrollbar flex gap-1.5 overflow-x-auto py-0.5" role="group" aria-label="Import target type">
            {TARGET_OPTIONS.map((opt) => {
              const active = target === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setTarget(opt.id)}
                  aria-pressed={active}
                  className="min-h-[44px] shrink-0 cursor-pointer rounded-full border px-3.5 text-[12px] font-bold transition-colors"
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
        </div>

        <div>
          <label
            htmlFor="bulk-import-textarea"
            className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-[var(--color-foreground-muted)]"
          >
            Paste Notes (Indonesian or English)
          </label>
          <textarea
            id="bulk-import-textarea"
            rows={4}
            value={rawText}
            onChange={(e) => {
              setRawText(e.target.value);
              setErrorMsg('');
            }}
            placeholder={
              'Example:\nTitip doa Mama: 1. Sehat selalu 2. Dimudahkan rezeki\nOleh-oleh: Pak Budi - 2 kotak kurma Ajwa\nPacking: bawa peniti cadangan di tas kabin'
            }
            className="auto-size-textarea rounded-[12px] border border-[var(--color-border)] bg-[var(--color-surface-muted)] p-3 text-[13px] font-medium leading-relaxed text-[var(--color-foreground)]"
          />
          <p className="mt-1 text-[11px] font-medium text-[var(--color-foreground-muted)]">
            Paste raw chats or notes. Filler is cleaned up and each item is formatted for its category before you review and save.
          </p>
        </div>

        <button
          type="button"
          onClick={() => void handleParse()}
          disabled={loading}
          className="flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-[12px] bg-[var(--color-primary)] px-4 text-[14px] font-bold text-[var(--color-on-primary)] transition-opacity active:opacity-85 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading ? (
            <>
              <CircleNotch size={18} weight="bold" aria-hidden="true" className="animate-spin" />
              Parsing notes...
            </>
          ) : (
            <>
              <ClipboardText size={18} weight="bold" aria-hidden="true" />
              {isOnline ? 'Parse Notes' : 'Parse Offline (Local)'}
            </>
          )}
        </button>

        {errorMsg && (
          <div
            role="alert"
            className="space-y-2 rounded-[12px] bg-[var(--color-warning-subtle)] p-3 text-[12px] font-semibold text-[var(--color-foreground)]"
          >
            <div className="flex items-start gap-2">
              <WarningCircle size={18} weight="bold" aria-hidden="true" className="mt-0.5 shrink-0 text-[var(--color-warning)]" />
              <span>{errorMsg}</span>
            </div>
            {canFallbackOffline && (
              <button
                type="button"
                onClick={handleParseOffline}
                className="flex min-h-[40px] w-full cursor-pointer items-center justify-center gap-1.5 rounded-[10px] border border-[var(--color-border)] bg-[var(--color-surface-card)] px-3 text-[12px] font-bold text-[var(--color-foreground)] active:opacity-80"
              >
                <WifiSlash size={15} weight="bold" aria-hidden="true" />
                Parse Locally Offline
              </button>
            )}
          </div>
        )}

        {savedSummary && (
          <p
            role="status"
            className="flex items-center gap-2 rounded-[12px] bg-[var(--color-success-subtle)] p-3 text-[12px] font-bold text-[var(--color-primary)]"
          >
            <Check size={16} weight="bold" aria-hidden="true" />
            {savedSummary}
          </p>
        )}

        {hasParsed && totalFound === 0 && !errorMsg && (
          <div className="rounded-[16px] border border-[var(--color-border)] bg-[var(--color-surface-muted)] p-4 text-center text-[12px] font-semibold text-[var(--color-foreground-muted)]">
            No matching items were found for this mode. Try switching to Auto-detect All or pasting more detail.
          </div>
        )}

        {totalFound > 0 && (
          <div className="space-y-3 border-t border-[var(--color-border)] pt-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-[12px] font-bold uppercase tracking-wider text-[var(--color-foreground-muted)]">
                Review Extracted Items ({totalSelected} selected)
              </h2>
              {usedOfflineParser && (
                <span className="rounded-full bg-[var(--color-secondary)] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[var(--color-foreground-muted)]">
                  Parsed locally
                </span>
              )}
            </div>

            {duaRows.length > 0 && (
              <div className="space-y-2">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--color-primary)]">
                  Du&apos;a Titipan ({duaRows.length})
                </p>
                {duaRows.map((row, idx) => {
                  const isEditing = Boolean(editingDuaKeys[row.key]);
                  const includeId = `${row.key}-include`;
                  const fromId = `${row.key}-from`;
                  const textId = `${row.key}-text`;
                  const notesId = `${row.key}-notes`;
                  return (
                    <div
                      key={row.key}
                      className="space-y-2.5 rounded-[14px] border border-[var(--color-border)] p-3"
                      style={{
                        backgroundColor: row.isSelf
                          ? 'var(--color-primary-subtle)'
                          : 'var(--color-surface-muted)'
                      }}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <label
                          htmlFor={includeId}
                          className="flex min-h-[44px] flex-1 cursor-pointer items-center gap-2 text-[12px] font-bold text-[var(--color-foreground)]"
                        >
                          <input
                            id={includeId}
                            type="checkbox"
                            checked={row.include}
                            onChange={(e) =>
                              setDuaRows((prev) =>
                                prev.map((r, i) => (i === idx ? { ...r, include: e.target.checked } : r))
                              )
                            }
                            className="h-4 w-4 accent-[var(--color-primary)]"
                          />
                          Include
                        </label>

                        <button
                          type="button"
                          onClick={() =>
                            setDuaRows((prev) =>
                              prev.map((r, i) => (i === idx ? { ...r, isSelf: !r.isSelf } : r))
                            )
                          }
                          aria-pressed={row.isSelf}
                          className="inline-flex min-h-[40px] shrink-0 cursor-pointer items-center gap-1 rounded-full border px-3 text-[11px] font-bold transition-colors"
                          style={{
                            backgroundColor: row.isSelf
                              ? 'var(--color-primary)'
                              : 'var(--color-surface-card)',
                            borderColor: row.isSelf
                              ? 'var(--color-primary)'
                              : 'var(--color-border)',
                            color: row.isSelf
                              ? 'var(--color-on-primary)'
                              : 'var(--color-foreground)'
                          }}
                        >
                          <Sparkle size={12} weight="fill" aria-hidden="true" />
                          My Du&apos;a
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            setEditingDuaKeys((prev) => ({
                              ...prev,
                              [row.key]: !prev[row.key]
                            }))
                          }
                          aria-pressed={isEditing}
                          className="inline-flex min-h-[40px] shrink-0 cursor-pointer items-center gap-1.5 rounded-[10px] border border-[var(--color-border)] bg-[var(--color-surface-card)] px-3 text-[12px] font-bold text-[var(--color-foreground)] transition-colors"
                        >
                          {isEditing ? (
                            <>
                              <Eye size={15} weight="bold" aria-hidden="true" />
                              Preview
                            </>
                          ) : (
                            <>
                              <PencilSimple size={15} weight="bold" aria-hidden="true" />
                              Edit
                            </>
                          )}
                        </button>
                      </div>

                      {isEditing ? (
                        <div className="space-y-2.5">
                          <div>
                            <label
                              htmlFor={fromId}
                              className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-[var(--color-foreground-muted)]"
                            >
                              From
                            </label>
                            <input
                              id={fromId}
                              type="text"
                              value={row.requester}
                              onChange={(e) =>
                                setDuaRows((prev) =>
                                  prev.map((r, i) => (i === idx ? { ...r, requester: e.target.value } : r))
                                )
                              }
                              placeholder="From"
                              className="min-h-[44px] w-full rounded-[10px] border border-[var(--color-border)] bg-[var(--color-surface-card)] px-3 text-[12px] font-bold text-[var(--color-foreground)]"
                            />
                          </div>
                          <div>
                            <label
                              htmlFor={textId}
                              className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-[var(--color-foreground-muted)]"
                            >
                              Du&apos;a
                            </label>
                            <textarea
                              id={textId}
                              rows={3}
                              value={row.duaText}
                              onChange={(e) =>
                                setDuaRows((prev) =>
                                  prev.map((r, i) => (i === idx ? { ...r, duaText: e.target.value } : r))
                                )
                              }
                              className="auto-size-textarea rounded-[10px] border border-[var(--color-border)] bg-[var(--color-surface-card)] p-2.5 text-[12px] font-medium leading-relaxed text-[var(--color-foreground)]"
                            />
                          </div>
                          <div>
                            <label
                              htmlFor={notesId}
                              className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-[var(--color-foreground-muted)]"
                            >
                              Notes (optional)
                            </label>
                            <input
                              id={notesId}
                              type="text"
                              value={row.notes}
                              onChange={(e) =>
                                setDuaRows((prev) =>
                                  prev.map((r, i) => (i === idx ? { ...r, notes: e.target.value } : r))
                                )
                              }
                              placeholder="e.g. Read in Raudhah"
                              className="min-h-[44px] w-full rounded-[10px] border border-[var(--color-border)] bg-[var(--color-surface-card)] px-3 text-[12px] font-medium text-[var(--color-foreground)]"
                            />
                          </div>
                        </div>
                      ) : (
                        <div className="rounded-[10px] border border-[var(--color-border)] bg-[var(--color-surface-card)] p-3">
                          <div className="flex flex-wrap items-center gap-1.5">
                            {row.isSelf && (
                              <span className="inline-flex items-center gap-1 rounded-full bg-[var(--color-primary)] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[var(--color-on-primary)]">
                                <Sparkle size={10} weight="fill" aria-hidden="true" />
                                My Du&apos;a
                              </span>
                            )}
                            <p className="text-[12px] font-bold text-[var(--color-foreground)]">
                              {row.isSelf
                                ? row.requester.trim() &&
                                  !PERSONAL_DETECT_RE.test(row.requester.trim())
                                  ? row.requester
                                  : "Personal Du'a"
                                : `From: ${row.requester || 'Unknown'}`}
                            </p>
                          </div>
                          <RichDuaText text={row.duaText} className="mt-1.5" />
                          {row.notes && (
                            <p className="mt-2 border-t border-[var(--color-border)] pt-1.5 text-[11px] font-medium text-[var(--color-foreground-muted)]">
                              {row.notes}
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            {titipanRows.length > 0 && (
              <div className="space-y-2">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--color-primary)]">
                  Oleh-Oleh ({titipanRows.length})
                </p>
                {titipanRows.map((row, idx) => {
                  const includeId = `${row.key}-include`;
                  const requesterId = `${row.key}-requester`;
                  const itemId = `${row.key}-item`;
                  const qtyId = `${row.key}-qty`;
                  const notesId = `${row.key}-notes`;
                  return (
                    <div
                      key={row.key}
                      className="space-y-2.5 rounded-[14px] border border-[var(--color-border)] bg-[var(--color-surface-muted)] p-3"
                    >
                      <label
                        htmlFor={includeId}
                        className="flex min-h-[44px] cursor-pointer items-center gap-2 text-[12px] font-bold text-[var(--color-foreground)]"
                      >
                        <input
                          id={includeId}
                          type="checkbox"
                          checked={row.include}
                          onChange={(e) =>
                            setTitipanRows((prev) =>
                              prev.map((r, i) => (i === idx ? { ...r, include: e.target.checked } : r))
                            )
                          }
                          className="h-4 w-4 accent-[var(--color-primary)]"
                        />
                        Include this oleh-oleh
                      </label>
                      <div>
                        <label
                          htmlFor={requesterId}
                          className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-[var(--color-foreground-muted)]"
                        >
                          Requester
                        </label>
                        <input
                          id={requesterId}
                          type="text"
                          value={row.requester}
                          onChange={(e) =>
                            setTitipanRows((prev) =>
                              prev.map((r, i) => (i === idx ? { ...r, requester: e.target.value } : r))
                            )
                          }
                          placeholder="Requester"
                          className="min-h-[44px] w-full rounded-[10px] border border-[var(--color-border)] bg-[var(--color-surface-card)] px-3 text-[12px] font-bold text-[var(--color-foreground)]"
                        />
                      </div>
                      <div className="grid grid-cols-3 gap-2">
                        <div className="col-span-2">
                          <label
                            htmlFor={itemId}
                            className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-[var(--color-foreground-muted)]"
                          >
                            Item
                          </label>
                          <input
                            id={itemId}
                            type="text"
                            value={row.item}
                            onChange={(e) =>
                              setTitipanRows((prev) =>
                                prev.map((r, i) => (i === idx ? { ...r, item: e.target.value } : r))
                              )
                            }
                            placeholder="Item"
                            className="min-h-[44px] w-full rounded-[10px] border border-[var(--color-border)] bg-[var(--color-surface-card)] px-3 text-[12px] font-semibold text-[var(--color-foreground)]"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor={qtyId}
                            className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-[var(--color-foreground-muted)]"
                          >
                            Qty
                          </label>
                          <input
                            id={qtyId}
                            type="text"
                            value={row.qty}
                            onChange={(e) =>
                              setTitipanRows((prev) =>
                                prev.map((r, i) => (i === idx ? { ...r, qty: e.target.value } : r))
                              )
                            }
                            placeholder="Qty"
                            className="min-h-[44px] w-full rounded-[10px] border border-[var(--color-border)] bg-[var(--color-surface-card)] px-2.5 text-[12px] font-semibold text-[var(--color-foreground)]"
                          />
                        </div>
                      </div>
                      <div>
                        <label
                          htmlFor={notesId}
                          className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-[var(--color-foreground-muted)]"
                        >
                          Notes (optional)
                        </label>
                        <input
                          id={notesId}
                          type="text"
                          value={row.notes}
                          onChange={(e) =>
                            setTitipanRows((prev) =>
                              prev.map((r, i) => (i === idx ? { ...r, notes: e.target.value } : r))
                            )
                          }
                          placeholder="Notes (optional)"
                          className="min-h-[44px] w-full rounded-[10px] border border-[var(--color-border)] bg-[var(--color-surface-card)] px-3 text-[12px] font-medium text-[var(--color-foreground)]"
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {packingRows.length > 0 && (
              <div className="space-y-2">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--color-primary)]">
                  Custom Packing ({packingRows.length})
                </p>
                {packingRows.map((row, idx) => {
                  const includeId = `${row.key}-include`;
                  const labelId = `${row.key}-label`;
                  const categoryId = `${row.key}-category`;
                  const noteId = `${row.key}-note`;
                  return (
                    <div
                      key={row.key}
                      className="space-y-2.5 rounded-[14px] border border-[var(--color-border)] bg-[var(--color-surface-muted)] p-3"
                    >
                      <label
                        htmlFor={includeId}
                        className="flex min-h-[44px] cursor-pointer items-center gap-2 text-[12px] font-bold text-[var(--color-foreground)]"
                      >
                        <input
                          id={includeId}
                          type="checkbox"
                          checked={row.include}
                          onChange={(e) =>
                            setPackingRows((prev) =>
                              prev.map((r, i) => (i === idx ? { ...r, include: e.target.checked } : r))
                            )
                          }
                          className="h-4 w-4 accent-[var(--color-primary)]"
                        />
                        Include this packing item
                      </label>
                      <div>
                        <label
                          htmlFor={labelId}
                          className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-[var(--color-foreground-muted)]"
                        >
                          Item Label
                        </label>
                        <input
                          id={labelId}
                          type="text"
                          value={row.label}
                          onChange={(e) =>
                            setPackingRows((prev) =>
                              prev.map((r, i) => (i === idx ? { ...r, label: e.target.value } : r))
                            )
                          }
                          placeholder="Item label"
                          className="min-h-[44px] w-full rounded-[10px] border border-[var(--color-border)] bg-[var(--color-surface-card)] px-3 text-[12px] font-semibold text-[var(--color-foreground)]"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label
                            htmlFor={categoryId}
                            className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-[var(--color-foreground-muted)]"
                          >
                            Category
                          </label>
                          <select
                            id={categoryId}
                            value={row.category}
                            onChange={(e) =>
                              setPackingRows((prev) =>
                                prev.map((r, i) =>
                                  i === idx
                                    ? { ...r, category: e.target.value as PackingCategory }
                                    : r
                                )
                              )
                            }
                            className="min-h-[44px] w-full rounded-[10px] border border-[var(--color-border)] bg-[var(--color-surface-card)] px-2.5 text-[12px] font-bold text-[var(--color-foreground)]"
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
                            htmlFor={noteId}
                            className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-[var(--color-foreground-muted)]"
                          >
                            Note (optional)
                          </label>
                          <input
                            id={noteId}
                            type="text"
                            value={row.note}
                            onChange={(e) =>
                              setPackingRows((prev) =>
                                prev.map((r, i) => (i === idx ? { ...r, note: e.target.value } : r))
                              )
                            }
                            placeholder="Note (optional)"
                            className="min-h-[44px] w-full rounded-[10px] border border-[var(--color-border)] bg-[var(--color-surface-card)] px-3 text-[12px] font-medium text-[var(--color-foreground)]"
                          />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            <button
              type="button"
              onClick={handleSaveSelected}
              disabled={totalSelected === 0}
              className="flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-[12px] bg-[var(--color-primary)] px-4 text-[14px] font-bold text-[var(--color-on-primary)] transition-opacity active:opacity-85 disabled:cursor-not-allowed disabled:opacity-45"
            >
              <Check size={18} weight="bold" aria-hidden="true" />
              Save {totalSelected} {totalSelected === 1 ? 'Item' : 'Items'}
            </button>
          </div>
        )}
      </div>
    </ModalDialog>
  );
}
