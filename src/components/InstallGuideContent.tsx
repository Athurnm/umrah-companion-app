import {
  CheckCircle,
  DeviceMobile,
  DotsThreeVertical,
  DownloadSimple,
  Export,
  PlusSquare,
  WarningCircle
} from '@phosphor-icons/react';
import type { InstallPlatform } from '../utils/pwa';

interface InstallGuideContentProps {
  canNativeInstall: boolean;
  onTriggerNativeInstall: () => Promise<void>;
  installState: 'idle' | 'accepted' | 'dismissed';
  platform: InstallPlatform;
}

export function InstallGuideContent({
  canNativeInstall,
  onTriggerNativeInstall,
  installState,
  platform
}: InstallGuideContentProps) {
  return (
    <div className="space-y-3">
      <div className="rounded-[16px] bg-[var(--color-secondary)] p-3.5">
        <div className="flex items-start gap-2.5">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[12px] bg-[var(--color-primary-subtle)] text-[var(--color-primary)]">
            <DeviceMobile size={20} weight="duotone" aria-hidden="true" />
          </span>
          <p className="text-[12px] font-medium leading-relaxed text-[var(--color-foreground)]">
            Installing puts <strong>Umrah</strong> on your Home Screen so it works 100% offline inside Masjidil Haram &amp; Nabawi and keeps your packing, titipan, and dzikr safe for the whole trip.
          </p>
        </div>
      </div>

      {installState === 'accepted' && (
        <div
          role="status"
          className="flex items-center gap-2 rounded-[14px] bg-[var(--color-success-subtle)] p-3 text-[12px] font-bold text-[var(--color-primary)]"
        >
          <CheckCircle size={18} weight="fill" aria-hidden="true" />
          App installed! You can now open Umrah directly from your Home Screen.
        </div>
      )}

      {canNativeInstall && installState !== 'accepted' && (
        <button
          type="button"
          onClick={() => void onTriggerNativeInstall()}
          className="flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-[12px] bg-[var(--color-primary)] px-4 text-[14px] font-bold text-[var(--color-on-primary)] transition-opacity active:opacity-85"
        >
          <DownloadSimple size={20} weight="bold" aria-hidden="true" />
          Install App to Home Screen
        </button>
      )}

      {platform === 'in-app-browser' && (
        <div className="rounded-[16px] border border-[var(--color-warning)] bg-[var(--color-warning-subtle)] p-3.5">
          <div className="flex items-start gap-2.5">
            <WarningCircle
              size={18}
              weight="bold"
              aria-hidden="true"
              className="mt-0.5 shrink-0 text-[var(--color-warning)]"
            />
            <div className="space-y-1 text-[12px] leading-relaxed text-[var(--color-foreground)]">
              <p className="font-bold">Open in Chrome or Safari first</p>
              <p className="font-medium text-[var(--color-foreground-muted)]">
                In-app browsers (WhatsApp, Instagram, etc.) block installation. Tap the menu icon at the top or bottom corner and select <strong>Open in Browser</strong> (Chrome or Safari), then follow the steps below.
              </p>
            </div>
          </div>
        </div>
      )}

      {(platform === 'ios-safari' || platform === 'ios-other') && (
        <ol className="space-y-2" aria-label="iPhone and iPad install steps">
          <li className="flex items-start gap-3 rounded-[16px] bg-[var(--color-surface-muted)] p-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[12px] bg-[var(--color-surface-card)] text-[var(--color-primary)] border border-[var(--color-border)]">
              <Export size={18} weight="bold" aria-hidden="true" />
            </span>
            <div className="text-[12px] leading-snug">
              <p className="font-bold text-[var(--color-foreground)]">
                1. Tap the Share button
              </p>
              <p className="mt-0.5 font-medium text-[var(--color-foreground-muted)]">
                {platform === 'ios-other'
                  ? 'Open this page in Safari if needed, then tap the Share icon.'
                  : 'Look at the bottom toolbar of Safari (square with an arrow pointing up).'}
              </p>
            </div>
          </li>

          <li className="flex items-start gap-3 rounded-[16px] bg-[var(--color-surface-muted)] p-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[12px] bg-[var(--color-surface-card)] text-[var(--color-primary)] border border-[var(--color-border)]">
              <PlusSquare size={18} weight="bold" aria-hidden="true" />
            </span>
            <div className="text-[12px] leading-snug">
              <p className="font-bold text-[var(--color-foreground)]">
                2. Tap Add to Home Screen
              </p>
              <p className="mt-0.5 font-medium text-[var(--color-foreground-muted)]">
                Scroll down the Share sheet until you see &quot;Add to Home Screen&quot;.
              </p>
            </div>
          </li>

          <li className="flex items-start gap-3 rounded-[16px] bg-[var(--color-surface-muted)] p-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[12px] bg-[var(--color-surface-card)] text-[var(--color-primary)] border border-[var(--color-border)]">
              <CheckCircle size={18} weight="bold" aria-hidden="true" />
            </span>
            <div className="text-[12px] leading-snug">
              <p className="font-bold text-[var(--color-foreground)]">
                3. Tap Add at the top-right
              </p>
              <p className="mt-0.5 font-medium text-[var(--color-foreground-muted)]">
                Close Safari and open the new <strong>Umrah</strong> icon from your Home Screen.
              </p>
            </div>
          </li>
        </ol>
      )}

      {!canNativeInstall &&
        platform !== 'ios-safari' &&
        platform !== 'ios-other' && (
          <ol className="space-y-2" aria-label="Browser install steps">
            <li className="flex items-start gap-3 rounded-[16px] bg-[var(--color-surface-muted)] p-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[12px] bg-[var(--color-surface-card)] text-[var(--color-primary)] border border-[var(--color-border)]">
                <DotsThreeVertical size={18} weight="bold" aria-hidden="true" />
              </span>
              <div className="text-[12px] leading-snug">
                <p className="font-bold text-[var(--color-foreground)]">
                  1. Tap your browser menu
                </p>
                <p className="mt-0.5 font-medium text-[var(--color-foreground-muted)]">
                  Look for the 3-dot icon at the top-right corner of Chrome or your browser.
                </p>
              </div>
            </li>

            <li className="flex items-start gap-3 rounded-[16px] bg-[var(--color-surface-muted)] p-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[12px] bg-[var(--color-surface-card)] text-[var(--color-primary)] border border-[var(--color-border)]">
                <DownloadSimple size={18} weight="bold" aria-hidden="true" />
              </span>
              <div className="text-[12px] leading-snug">
                <p className="font-bold text-[var(--color-foreground)]">
                  2. Tap Install app or Add to Home screen
                </p>
                <p className="mt-0.5 font-medium text-[var(--color-foreground-muted)]">
                  Confirm once, then launch <strong>Umrah</strong> from your Home Screen.
                </p>
              </div>
            </li>
          </ol>
        )}
    </div>
  );
}
