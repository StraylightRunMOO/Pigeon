import { classes } from '../styles.js'

export function Footer() {
  return (
    <footer class={classes.footer}>
      Pigeon lives{' '}
      <a href="https://github.com/StraylightRunMOO/pigeon">on GitHub</a>.
      Forked from <a href="https://wren.io">Wren</a>. The roost roll is{' '}
      <a href="https://github.com/StraylightRunMOO/pigeon/blob/master/AUTHORS">
        AUTHORS
      </a>
      .
    </footer>
  )
}
