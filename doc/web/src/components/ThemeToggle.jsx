import { useEffect, useState } from 'preact/hooks'
import { applyTheme, readTheme, toggleTheme } from '../theme.js'

export function ThemeToggle({ className }) {
  const [theme, setTheme] = useState(() =>
    typeof document !== 'undefined' ? document.documentElement.dataset.theme || 'dark' : 'dark'
  )

  useEffect(() => {
    const next = readTheme()
    setTheme(next)
    applyTheme(next)
  }, [])

  return (
    <button
      type="button"
      class={className}
      aria-label={theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'}
      onClick={() => setTheme(toggleTheme(theme))}
    >
      {theme === 'light' ? 'Dark' : 'Light'}
    </button>
  )
}

export function Logo({ prefix, className }) {
  const [theme, setTheme] = useState(() =>
    typeof document !== 'undefined' ? document.documentElement.dataset.theme || 'dark' : 'dark'
  )

  useEffect(() => {
    const sync = () => setTheme(document.documentElement.dataset.theme || readTheme())
    sync()
    const mo = new MutationObserver(sync)
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
    return () => mo.disconnect()
  }, [])

  const src = theme === 'light' ? `${prefix}pigeon-light.svg` : `${prefix}pigeon.svg`
  return <img class={className} src={src} alt="Pigeon" />
}
