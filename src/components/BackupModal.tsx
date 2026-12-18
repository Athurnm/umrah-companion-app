import { useState } from 'react';
import { Check, Copy, UploadSimple } from '@phosphor-icons/react';
import { copyTextWithFallback } from '../utils/clipboard';
import { ModalDialog } from './ModalDialog';

interface BackupModalProps {
  open: boolean;
  onClose: () => void;
  exportJson: () => string;
  importJson: (raw: string) => { ok: true } | { ok: false; error: string };
}

export function BackupModal({ open, onClose, exportJson, importJson }: BackupModalProps) {
  const [restoreText, setRestoreText] = useState('');
  const [copied, setCopied] = useState(false);
  const [showManualExport, setShowManualExport] = useState(false);
  const [statusMsg, setStatusMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  const exportedJson = open ? exportJson() : '';

  const handleCopyBackup = () => {
    const payload = exportJson();
    void copyTextWithFallback(payload).then((result) => {
      if (result === 'fallback') {
        setShowManualExport(true);
      } else {
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
      }
    });
  };

  const handleRestore = () => {
    if (!restoreText.trim()) {
      setStatusMsg({ type: 'err', text: 'Paste exported JSON first before restoring.' });
      return;
    }
    const res = importJson(restoreText);
    if (res.ok) {
      setStatusMsg({ type: 'ok', text: 'Backup restored. Checkmarks and titipan are updated.' });
      setRestoreText('');
    } else {
      setStatusMsg({ type: 'err', text: res.error });
    }
  };

  return (
    <ModalDialog open={open} title="Backup & Restore" onClose={onClose}>
      <div className="space-y-4">
        <p className="text-[13px] leading-relaxed text-[var(--color-foreground-muted)]">
          All data stays in your phone browser storage (<code>umrah_pwa_v1</code>). Copy a JSON snapshot to Notes or WhatsApp before boarding as an offline safety copy.
        </p>

        <button
          type="button"
          onClick={handleCopyBackup}
          className="flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-[12px] bg-[var(--color-primary)] px-4 py-2.5 text-[13px] font-bold text-[var(--color-on-primary)] transition-opacity active:opacity-85"
        >
          {copied ? (
            <>
              <Check size={18} weight="bold" aria-hidden="true" />
              Backup JSON copied
            </>
          ) : (
            <>
              <Copy size={18} weight="bold" aria-hidden="true" />
              Copy JSON Backup
            </>
          )}
        </button>

        {showManualExport && (
          <div className="space-y-1.5">
            <label htmlFor="manual-backup-export" className="block text-[11px] font-bold uppercase tracking-wider text-[var(--color-foreground-muted)]">
              Manual Copy Snapshot
            </label>
            <textarea
              id="manual-backup-export"
              readOnly
              rows={4}
              value={exportedJson}
              onFocus={(e) => e.currentTarget.select()}
              className="w-full rounded-[12px] border border-[var(--color-border)] bg-[var(--color-surface-muted)] p-3 font-mono text-[11px] text-[var(--color-foreground)]"
            />
          </div>
        )}

        <div className="border-t border-[var(--color-border)] pt-4 space-y-2.5">
          <label htmlFor="restore-json-input" className="block text-[11px] font-bold uppercase tracking-wider text-[var(--color-foreground-muted)]">
            Restore from JSON Snapshot
          </label>
          <textarea
            id="restore-json-input"
            rows={4}
            value={restoreText}
            onChange={(e) => {
              setRestoreText(e.target.value);
              setStatusMsg(null);
            }}
            placeholder='{"version": 1, "checkedPackingIds": [...]}'
            className="w-full rounded-[12px] border border-[var(--color-border)] bg-[var(--color-surface-muted)] p-3 font-mono text-[12px] text-[var(--color-foreground)]"
          />

          {statusMsg && (
            <p
              role="status"
              className="rounded-[12px] px-3 py-2 text-[12px] font-semibold"
              style={{
                backgroundColor:
                  statusMsg.type === 'ok' ? 'var(--color-success-subtle)' : 'var(--color-warning-subtle)',
                color: 'var(--color-foreground)'
              }}
            >
              {statusMsg.text}
            </p>
          )}

          <button
            type="button"
            onClick={handleRestore}
            className="flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-[12px] border border-[var(--color-border)] bg-[var(--color-secondary)] px-4 py-2.5 text-[13px] font-bold text-[var(--color-foreground)] transition-opacity active:opacity-80"
          >
            <UploadSimple size={18} weight="bold" aria-hidden="true" />
            Restore Backup
          </button>
        </div>
      </div>
    </ModalDialog>
  );
}
