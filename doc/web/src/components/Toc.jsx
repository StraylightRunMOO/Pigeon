import { useEffect, useState } from 'preact/hooks'
import { classes } from '../styles.js'

export function Toc() {
  const [items, setItems] = useState([])
  useEffect(() => {
    const nodes = document.querySelectorAll('#content h2, #content h3')
    setItems(
      [...nodes]
        .map((n) => {
          const a = n.querySelector('a[href^="#"]')
          const id = n.id || (a && a.getAttribute('href').slice(1))
          const text = n.textContent.replace(/#$/, '').trim()
          return id ? { id, text, level: n.tagName } : null
        })
        .filter(Boolean)
    )
  }, [])
  if (items.length < 3) return null
  return (
    <nav class={classes.toc} aria-label="On this page">
      <div class={classes.tocLabel}>On this page</div>
      {items.map((item) => (
        <a
          key={item.id}
          class={`${classes.tocLink}${item.level === 'H3' ? ' ' + classes.tocH3 : ''}`}
          href={`#${item.id}`}
        >
          {item.text}
        </a>
      ))}
    </nav>
  )
}
