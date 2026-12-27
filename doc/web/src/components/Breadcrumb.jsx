import { classes } from '../styles.js'
import { crumbs, url } from '../nav.js'

export function Breadcrumb() {
  const trail = crumbs()
  if (trail.length < 2) return null
  return (
    <nav class={classes.crumb} aria-label="Breadcrumb">
      {trail.map((item, i) => {
        const last = i === trail.length - 1
        return (
          <span key={item.href + i}>
            {i > 0 ? <span class={classes.crumbSep}>/</span> : null}
            {last ? (
              <span aria-current="page">{item.label}</span>
            ) : (
              <a href={url(item.href)}>{item.label}</a>
            )}
          </span>
        )
      })}
    </nav>
  )
}
