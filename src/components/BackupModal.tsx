import { useEffect, useState, type FormEvent } from 'react';
import { Check, Copy, DeviceMobile, UploadSimple } from '@phosphor-icons/react';
import { copyTextWithFallback } from '../utils/clipboard';
import { ModalDialog } from './ModalDialog';

interface BackupModalProps {
  open: boolean;
  onClose: () => void;
  travelerName: string;
  onUpdateName: (name: string) => void;
  isStandalone: boolean;
  onOpenInstallGuide: () => void;
  exportJson: () => string;
  importJson: (raw: string) => { ok: true } | { ok: false; error: string };
}

export function BackupModal({
  open,
  onClose,
  travelerName,
  onUpdateName,
  isStandalone,
  onOpenInstallGuide,
  exportJson,
  importJson
}: BackupModalProps) {
  const [nameInput, setNameInput] = useState(travelerName);
  const [nameSaved, setNameSaved] = useState(false);
  const [restoreText, setRestoreText] = useState('');
  const [copied, setCopied] = useState(false);
  const [showManualExport, setShowManualExport] = useState(false);
  const [statusMsg, setStatusMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  useEffect(() => {
    if (open) {
      setNameInput(travelerName);
      setNameSaved(false);
    }
  }, [open, travelerName]);

  const handleSaveName = (e: FormEvent) => {
    e.preventDefault();
    onUpdateName(nameInput);
    setNameSaved(true);
    setTimeout(() => setNameSaved(false), 2000);
  };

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
    <ModalDialog open={open} title="Profile & Backup" onClose={onClose}>
      <div className="space-y-4">
        {/* Traveler Profile Section */}
        <form onSubmit={handleSaveName} className="space-y-2 border-b border-[var(--color-border)] pb-4">
          <label
            htmlFor="profile-traveler-name"
            className="block text-[11px] font-bold uppercase tracking-wider text-[var(--color-foreground-muted)]"
          >
            Traveler Name
          </label>
          <div className="flex items-center gap-2">
            <input
              id="profile-traveler-name"
              type="text"
              value={nameInput}
              onChange={(e) => {
                setNameInput(e.target.value);
                setNameSaved(false);
              }}
              placeholder="Your name"
              className="min-h-[44px] min-w-0 flex-1 rounded-[12px] border border-[var(--color-border)] bg-[var(--color-surface-muted)] px-3.5 text-[13px] font-semibold text-[var(--color-foreground)]"
            />
            <button
              type="submit"
              className="flex min-h-[44px] shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-[12px] bg-[var(--color-secondary)] border border-[var(--color-border)] px-3.5 text-[12px] font-bold text-[var(--color-foreground)] active:opacity-80"
            >
              {nameSaved ? (
                <>
                  <Check size={14} weight="bold" aria-hidden="true" />
                  Saved
                </>
              ) : (
                'Save'
              )}
            </button>
          </div>
          {!isStandalone && (
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenInstallGuide();
              }}
              className="mt-1 flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-[12px] border border-[var(--color-border)] bg-[var(--color-secondary)] px-3.5 text-[12px] font-bold text-[var(--color-foreground)] active:opacity-80"
            >
              <DeviceMobile size={16} weight="duotone" aria-hidden="true" />
              How to Install App on Home Screen
            </button>
          )}
        </form>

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
