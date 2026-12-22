import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

export type ThemeMode = 'light' | 'dark' | 'system';
export type Accent = 'ink' | 'navy' | 'plum' | 'sage' | 'clay';
export type Density = 'comfortable' | 'compact';
export type Glow = 'green' | 'orange' | 'yellow' | 'blue' | 'pink';
export interface ThemeConfig { mode: ThemeMode; accent: Accent; density: Density; glow: Glow; }

export const ACCENTS: { id: Accent; label: string; swatch: string }[] = [
  { id: 'ink', label: 'Ink', swatch: '#16171a' },
  { id: 'navy', label: 'Navy', swatch: '#1e2940' },
  { id: 'plum', label: 'Plum', swatch: '#3f2752' },
  { id: 'sage', label: 'Sage', swatch: '#243d31' },
  { id: 'clay', label: 'Clay', swatch: '#5c2b1c' },
];

/** Background glow colours (the soft blobs and highlight cards). */
export const GLOWS: { id: Glow; label: string; swatch: string }[] = [
  { id: 'green', label: 'Moss', swatch: '#3f6b4a' },
  { id: 'orange', label: 'Ember', swatch: '#f07a2b' },
  { id: 'yellow', label: 'Honey', swatch: '#f2c230' },
  { id: 'blue', label: 'Lake', swatch: '#3d5fc4' },
  { id: 'pink', label: 'Petal', swatch: '#ee6fa0' },
];

const KEY = 'pebble-theme-v3';
const DEFAULTS: ThemeConfig = { mode: 'system', accent: 'ink', density: 'comfortable', glow: 'green' };

function load(): ThemeConfig {
  try {
    return { ...DEFAULTS, ...JSON.parse(localStorage.getItem(KEY) ?? '{}') };
  } catch {
    return DEFAULTS;
  }
}

const mq = () => window.matchMedia('(prefers-color-scheme: dark)');

interface ThemeApi extends ThemeConfig {
  resolved: 'light' | 'dark';
  set: (patch: Partial<ThemeConfig>) => void;
  toggle: () => void;
  reset: () => void;
}

const Ctx = createContext<ThemeApi | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [cfg, setCfg] = useState<ThemeConfig>(load);
  const [systemDark, setSystemDark] = useState(() => mq().matches);

  useEffect(() => {
    const m = mq();
    const on = () => setSystemDark(m.matches);
    m.addEventListener('change', on);
    return () => m.removeEventListener('change', on);
  }, []);

  const resolved: 'light' | 'dark' = cfg.mode === 'system' ? (systemDark ? 'dark' : 'light') : cfg.mode;

  useEffect(() => {
    const el = document.documentElement;
    el.classList.add('pb-theme-switching');
    el.dataset.theme = resolved;
    el.dataset.accent = cfg.accent;
    el.dataset.density = cfg.density;
    el.dataset.glow = cfg.glow;
    el.style.setProperty('--pb-blob', (GLOWS.find((g) => g.id === cfg.glow) ?? GLOWS[0]).swatch);
    localStorage.setItem(KEY, JSON.stringify(cfg));
    const id = requestAnimationFrame(() => requestAnimationFrame(() => el.classList.remove('pb-theme-switching')));
    return () => cancelAnimationFrame(id);
  }, [resolved, cfg]);

  const set = useCallback((patch: Partial<ThemeConfig>) => setCfg((c) => ({ ...c, ...patch })), []);
  const toggle = useCallback(() => setCfg((c) => ({ ...c, mode: resolved === 'dark' ? 'light' : 'dark' })), [resolved]);
  const reset = useCallback(() => setCfg(DEFAULTS), []);
  const api = useMemo(() => ({ ...cfg, resolved, set, toggle, reset }), [cfg, resolved, set, toggle, reset]);
  return <Ctx.Provider value={api}>{children}</Ctx.Provider>;
}

export function useTheme(): ThemeApi {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useTheme must be used inside <ThemeProvider>');
  return ctx;
}
