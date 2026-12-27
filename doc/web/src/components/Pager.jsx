import { classes } from '../styles.js'
import { neighbors, url } from '../nav.js'

export function Pager() {
  const { prev, next } = neighbors()
  if (!prev && !next) return null
  return (
    <nav class={classes.pager} aria-label="Nearby pages">
      {prev ? (
        <a class={classes.pagerLink} href={url(prev.href)} rel="prev">
          <span class={classes.pagerKicker}>Previous</span>
          {prev.label}
        </a>
      ) : (
        <span />
      )}
      {next ? (
        <a
          class={`${classes.pagerLink} ${classes.pagerNext}`}
          href={url(next.href)}
          rel="next"
        >
          <span class={classes.pagerKicker}>Next</span>
          {next.label}
        </a>
      ) : null}
    </nav>
  )
}
