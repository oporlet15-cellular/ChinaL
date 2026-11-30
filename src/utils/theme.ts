const STORAGE_KEY = 'color-scheme';

type Scheme = 'light' | 'dark';

function getMeta(): HTMLMetaElement | null {
  return document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
}

function getSystemScheme(): Scheme {
  if (typeof window === 'undefined' || !window.matchMedia) return 'dark';
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function readStoredScheme(): Scheme | null {
  try {
    const val = localStorage.getItem(STORAGE_KEY);
    return val === 'light' || val === 'dark' ? val : null;
  } catch {
    return null;
  }
}

export function applyStoredTheme(): void {
  const meta = getMeta();
  if (!meta) return;
  const stored = readStoredScheme();
  meta.content = stored ?? 'light dark';
}

/**
 * Two-state dark/light toggle adhering strictly to modern-web-guidance (dark-mode-toggle):
 * - Target = opposite of currently rendered scheme (stored override if any, else system preference).
 * - If target matches current system preference, removes stored override to follow OS again.
 * - If target differs from system preference, persists literal 'light' or 'dark'.
 */
export function toggleColorScheme(): Scheme {
  const system = getSystemScheme();
  const stored = readStoredScheme();
  const rendered: Scheme = stored ?? system;
  const target: Scheme = rendered === 'dark' ? 'light' : 'dark';

  const meta = getMeta();
  if (target === system) {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
    if (meta) meta.content = 'light dark';
  } else {
    try {
      localStorage.setItem(STORAGE_KEY, target);
    } catch {
      // Ignore storage errors
    }
    if (meta) meta.content = target;
  }

  return target;
}

export function subscribeThemeSync(): () => void {
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY || e.key === null) {
      applyStoredTheme();
    }
  };
  window.addEventListener('storage', onStorage);
  return () => window.removeEventListener('storage', onStorage);
}
