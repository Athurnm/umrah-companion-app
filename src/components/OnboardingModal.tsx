import { useState, type FormEvent } from 'react';
import { ArrowRight } from '@phosphor-icons/react';
import { detectInstallPlatform } from '../utils/pwa';
import { InstallGuideContent } from './InstallGuideContent';
import { ModalDialog } from './ModalDialog';

interface OnboardingModalProps {
  open: boolean;
  initialName: string;
  isStandalone: boolean;
  canNativeInstall: boolean;
  installState: 'idle' | 'accepted' | 'dismissed';
  onTriggerNativeInstall: () => Promise<void>;
  onComplete: (name: string) => void;
}

export function OnboardingModal({
  open,
  initialName,
  isStandalone,
  canNativeInstall,
  installState,
  onTriggerNativeInstall,
  onComplete
}: OnboardingModalProps) {
  const [step, setStep] = useState<1 | 2>(1);
  const [name, setName] = useState(initialName);
  const [error, setError] = useState('');

  const platform = detectInstallPlatform();

  const handleNameSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) {
      setError('Please enter your name so this companion can greet you.');
      return;
    }
    setError('');
    if (isStandalone) {
      onComplete(trimmed);
    } else {
      setStep(2);
    }
  };

  const handleFinish = () => {
    onComplete(name.trim());
  };

  const handleDismiss = () => {
    onComplete(name.trim());
  };

  return (
    <ModalDialog
      open={open}
      title={
        step === 1
          ? "Assalamu'alaikum"
          : `Install on Your Phone${name.trim() ? `, ${name.trim()}` : ''}`
      }
      onClose={handleDismiss}
    >
      {step === 1 ? (
        <form onSubmit={handleNameSubmit} className="space-y-4" noValidate>
          <p className="text-[13px] font-medium leading-relaxed text-[var(--color-foreground-muted)]">
            Welcome to your personal offline Umrah companion. Enter your name below to personalize every view. Everything stays privately on your phone.
          </p>

          <div>
            <label
              htmlFor="onboarding-traveler-name"
              className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-[var(--color-foreground-muted)]"
            >
              Your Name
            </label>
            <input
              id="onboarding-traveler-name"
              type="text"
              autoFocus
              autoComplete="given-name"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setError('');
              }}
              placeholder="e.g. Ahmad, Fatimah"
              className="min-h-[48px] w-full rounded-[12px] border border-[var(--color-border)] bg-[var(--color-surface-muted)] px-3.5 text-[14px] font-semibold text-[var(--color-foreground)]"
            />
          </div>

          {error && (
            <p role="alert" className="text-[12px] font-semibold text-[var(--color-warning)]">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-[12px] bg-[var(--color-primary)] px-4 text-[14px] font-bold text-[var(--color-on-primary)] transition-opacity active:opacity-85"
          >
            {isStandalone ? 'Save Name & Begin' : 'Save Name & Continue'}
            <ArrowRight size={17} weight="bold" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={handleDismiss}
            className="flex min-h-[44px] w-full cursor-pointer items-center justify-center rounded-[12px] text-[12px] font-bold text-[var(--color-foreground-muted)] active:opacity-75"
          >
            Skip for now
          </button>
        </form>
      ) : (
        <div className="space-y-4">
          <InstallGuideContent
            canNativeInstall={canNativeInstall}
            onTriggerNativeInstall={onTriggerNativeInstall}
            installState={installState}
            platform={platform}
          />

          <button
            type="button"
            onClick={handleFinish}
            className="flex min-h-[44px] w-full cursor-pointer items-center justify-center rounded-[12px] border border-[var(--color-border)] bg-[var(--color-secondary)] px-4 text-[13px] font-bold text-[var(--color-foreground)] transition-opacity active:opacity-80"
          >
            Continue in Browser for Now
          </button>
        </div>
      )}
    </ModalDialog>
  );
}
