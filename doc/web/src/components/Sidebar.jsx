import { useState } from 'preact/hooks'
import { classes } from '../styles.js'
import { NAV, extraNav, isCurrent, url } from '../nav.js'
import { ThemeToggle } from './ThemeToggle.jsx'

function match(item, q) {
  if (!q) return true
  return item.label.toLowerCase().includes(q) || item.href.toLowerCase().includes(q)
}

function Links({ items, onNavigate }) {
  return (
    <ul class={classes.sideList}>
      {items.map((item) => {
        const on = isCurrent(item.href)
        return (
          <li class={classes.sideItem} key={item.href}>
            <a
              class={`${classes.sideLink}${on ? ' ' + classes.sideLinkOn : ''}`}
              href={url(item.href)}
              aria-current={on ? 'page' : undefined}
              onClick={onNavigate}
            >
              {item.label}
            </a>
          </li>
        )
      })}
    </ul>
  )
}

export function NavBody({ onNavigate }) {
  const [q, setQ] = useState('')
  const query = q.trim().toLowerCase()
  const extra = extraNav()
  const sections = NAV.map((section) => ({
    ...section,
    items: section.items.filter((item) => match(item, query))
  })).filter((section) => section.items.length)
  const extraItems = extra ? extra.items.filter((item) => match(item, query)) : []

  return (
    <div class={classes.sideInner}>
      <label class={classes.searchLabel}>
        <span class={classes.kicker}>Find</span>
        <input
          class={classes.search}
          type="search"
          placeholder="Pages…"
          value={q}
          onInput={(e) => setQ(e.currentTarget.value)}
          aria-label="Filter pages"
        />
      </label>
      {extraItems.length > 0 && (
        <section>
          <h2 class={classes.kicker}>{extra.label}</h2>
          <Links items={extraItems} onNavigate={onNavigate} />
        </section>
      )}
      {sections.map((section) => (
        <section key={section.id}>
          <h2 class={classes.kicker}>{section.label}</h2>
          <Links items={section.items} onNavigate={onNavigate} />
        </section>
      ))}
      {query && sections.length === 0 && extraItems.length === 0 ? (
        <p class={classes.searchEmpty}>Nothing named “{q.trim()}”.</p>
      ) : null}
    </div>
  )
}

export function ThemeSlot() {
  return (
    <div class={classes.themeSlot}>
      <div class={classes.kicker}>Appearance</div>
      <ThemeToggle className={classes.themeBtn} />
    </div>
  )
}

export function Sidebar() {
  return (
    <nav class={classes.side} aria-label="Documentation">
      <NavBody />
      <ThemeSlot />
    </nav>
  )
}
