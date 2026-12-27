/** Dream palette as CSS variables. Hexes are for theme-color / JS. */

export const DARK_THEME = '#0b0a10'
export const LIGHT_THEME = '#f4f0f8'
export const THEME_KEY = 'pigeon-theme'

export const color = {
  bg: 'var(--pg-bg)',
  surface: 'var(--pg-surface)',
  raised: 'var(--pg-raised)',
  code: 'var(--pg-code)',
  dark: 'var(--pg-dark)',
  text: 'var(--pg-text)',
  muted: 'var(--pg-muted)',
  faint: 'var(--pg-faint)',
  pink: 'var(--pg-pink)',
  lavender: 'var(--pg-lavender)',
  ice: 'var(--pg-ice)',
  link: 'var(--pg-link)',
  border: 'var(--pg-border)',
  error: 'var(--pg-error)',
  ok: 'var(--pg-ok)',
  accent: 'var(--pg-accent)',
  onAccent: 'var(--pg-on-accent)',
  header: 'var(--pg-header)',
  overlay: 'var(--pg-overlay)'
}

export const font = {
  body: '"IBM Plex Sans", "Segoe UI", sans-serif',
  head: '"IBM Plex Serif", "Iowan Old Style", "Palatino Linotype", Palatino, serif',
  code: '"IBM Plex Mono", ui-monospace, Menlo, Consolas, monospace',
  /* Try editor and static <pre> snippets share this size. */
  codeSize: 13,
  codeLine: 1.45
}

export const space = {
  page: '72rem',
  prose: '42rem',
  side: '16.5rem',
  header: '3.15rem'
}

export const bp = {
  md: '@media (max-width: 860px)',
  sm: '@media (max-width: 640px)'
}

export function readTheme() {
  try {
    const q = new URLSearchParams(location.search).get('theme')
    if (q === 'light' || q === 'dark') return q
  } catch {
    /* no location */
  }
  try {
    const saved = localStorage.getItem(THEME_KEY)
    if (saved === 'light' || saved === 'dark') return saved
  } catch {
    /* private mode */
  }
  if (typeof matchMedia === 'function' && matchMedia('(prefers-color-scheme: light)').matches) {
    return 'light'
  }
  return 'dark'
}

export function applyTheme(theme) {
  const root = document.documentElement
  root.dataset.theme = theme
  root.style.colorScheme = theme
  const hex = theme === 'light' ? LIGHT_THEME : DARK_THEME
  document.querySelectorAll('meta[name="theme-color"]').forEach((el) => {
    if (!el.media) el.setAttribute('content', hex)
  })
  const bar = document.querySelector('meta[name="apple-mobile-web-app-status-bar-style"]')
  if (bar) bar.setAttribute('content', theme === 'light' ? 'default' : 'black-translucent')
}

export function toggleTheme(current) {
  const next = current === 'light' ? 'dark' : 'light'
  try {
    localStorage.setItem(THEME_KEY, next)
  } catch {
    /* private mode */
  }
  applyTheme(next)
  return next
}
