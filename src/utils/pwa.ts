export interface BeforeInstallPromptEvent extends Event {
  readonly platforms: string[];
  readonly userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
  prompt: () => Promise<void>;
}

export type InstallPlatform =
  | 'ios-safari'
  | 'ios-other'
  | 'in-app-browser'
  | 'android-chrome'
  | 'desktop-other';

export function isStandaloneMode(): boolean {
  if (typeof window === 'undefined') return false;
  const nav = window.navigator as Navigator & { standalone?: boolean };
  return (
    window.matchMedia?.('(display-mode: standalone)').matches === true ||
    nav.standalone === true
  );
}

export function detectInstallPlatform(): InstallPlatform {
  if (typeof navigator === 'undefined') return 'desktop-other';
  const ua = navigator.userAgent || '';

  const isInApp =
    /WhatsApp|Instagram|FBAN|FBAV|FB_IAB|Line\/|MicroMessenger|Twitter|TikTok|BytedanceWebview/i.test(
      ua
    );
  if (isInApp) return 'in-app-browser';

  const isIos =
    /iPad|iPhone|iPod/.test(ua) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  if (isIos) {
    const isOtherIosBrowser = /CriOS|FxiOS|EdgiOS|OPiOS/.test(ua);
    return isOtherIosBrowser ? 'ios-other' : 'ios-safari';
  }

  if (/Android/i.test(ua)) {
    return 'android-chrome';
  }

  return 'desktop-other';
}
