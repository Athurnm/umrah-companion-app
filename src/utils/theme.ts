export type ColorScheme = 'light' | 'dark';

const STORAGE_KEY = 'color-scheme';

function getSystemScheme(): ColorScheme {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return 'light';
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function getStoredScheme(): ColorScheme | null {
  try {
    const val = localStorage.getItem(STORAGE_KEY);
    return val === 'light' || val === 'dark' ? val : null;
  } catch {
    return null;
  }
}

export function getResolvedScheme(): ColorScheme {
  return getStoredScheme() ?? getSystemScheme();
}

export function applyMetaColorScheme(stored: ColorScheme | null): void {
  const meta = document.querySelector('meta[name="color-scheme"]');
  if (meta) {
    meta.setAttribute('content', stored ?? 'light dark');
  }
}

/**
 * Modern Web Guidance two-state color scheme toggle:
 * Targets the opposite of the currently rendered scheme.
 * Stores override if it differs from system preference; clears storage if it matches system.
 */
export function toggleColorScheme(): ColorScheme {
  const current = getResolvedScheme();
  const target: ColorScheme = current === 'dark' ? 'light' : 'dark';
  const system = getSystemScheme();

  try {
    if (target !== system) {
      localStorage.setItem(STORAGE_KEY, target);
      applyMetaColorScheme(target);
    } else {
      localStorage.removeItem(STORAGE_KEY);
      applyMetaColorScheme(null);
    }
  } catch {
    applyMetaColorScheme(target);
  }

  return target;
}
