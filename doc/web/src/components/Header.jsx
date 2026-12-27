import { classes } from '../styles.js'
import { page, url } from '../nav.js'
import { Logo, ThemeToggle } from './ThemeToggle.jsx'

export function Header({ onMenu, menuOpen }) {
  const { prefix } = page()
  return (
    <header class={classes.header}>
      <button
        type="button"
        class={classes.burger}
        aria-label="Open navigation"
        aria-expanded={menuOpen ? 'true' : 'false'}
        aria-controls="site-nav"
        onClick={onMenu}
      >
        <svg width="18" height="14" viewBox="0 0 18 14" aria-hidden="true">
          <path fill="currentColor" d="M0 1h18v2H0zm0 5h18v2H0zm0 5h18v2H0z" />
        </svg>
      </button>
      <a class={classes.brand} href={url('')}>
        <Logo prefix={prefix} className={classes.logo} />
      </a>
      <span class={classes.tag}>Smalltalk in a C library</span>
      <div class={classes.headerGrow} />
      <a class={classes.headerLink} href="https://github.com/StraylightRunMOO/pigeon">
        GitHub
      </a>
      <ThemeToggle className={classes.themeBtn} />
      <a class={classes.tryLink} href={url('try/')}>
        Try
      </a>
    </header>
  )
}
