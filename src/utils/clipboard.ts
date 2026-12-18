export type CopyResult = 'clipboard' | 'execCommand' | 'fallback';

function copyViaTextarea(text: string): boolean {
  try {
    const el = document.createElement('textarea');
    el.value = text;
    el.setAttribute('readonly', '');
    el.style.position = 'fixed';
    el.style.top = '-9999px';
    el.style.left = '-9999px';
    el.style.opacity = '0';
    document.body.appendChild(el);
    el.focus();
    el.select();
    el.setSelectionRange(0, text.length);
    const ok = document.execCommand('copy');
    document.body.removeChild(el);
    return ok;
  } catch {
    return false;
  }
}

/**
 * 3-tier synchronous-start clipboard copy helper:
 * 1. navigator.clipboard.writeText called synchronously in user click handler
 * 2. Off-screen textarea + document.execCommand('copy')
 * 3. Returns 'fallback' so UI opens selectable prompt sheet
 */
export async function copyTextWithFallback(text: string): Promise<CopyResult> {
  if (typeof navigator !== 'undefined' && navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    try {
      await navigator.clipboard.writeText(text);
      return 'clipboard';
    } catch {
      // Fall through to execCommand
    }
  }

  if (copyViaTextarea(text)) {
    return 'execCommand';
  }

  return 'fallback';
}
