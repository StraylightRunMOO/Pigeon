import { sheet } from '../jss.js'
import { color, font, space, bp } from '../theme.js'

export const { classes } = sheet({
  '@global': {
    'html, body': {
      margin: 0,
      height: '100%',
      background: color.bg,
      color: color.text,
      fontFamily: font.body
    },
    '#app': { height: '100%', overflow: 'hidden' }
  },
  root: {
    height: '100dvh',
    maxHeight: '100dvh',
    overflow: 'hidden',
    display: 'grid',
    gridTemplateRows: `${space.header} minmax(0, 1fr)`,
    gridTemplateColumns: 'minmax(18rem, 38%) minmax(0, 1fr)',
    '@supports (height: 100svh)': {
      height: '100svh',
      maxHeight: '100svh'
    },
    [bp.md]: {
      gridTemplateColumns: '1fr',
      gridTemplateRows: 'auto var(--lesson-h, 34%) minmax(0, 1fr)'
    }
  },
  header: {
    gridColumn: '1 / -1',
    display: 'flex',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '0.55rem 0.7rem',
    padding: '0 1rem',
    background: color.header,
    borderBottom: `1px solid ${color.border}`,
    backdropFilter: 'blur(10px)',
    [bp.md]: {
      flexWrap: 'nowrap',
      height: 'auto',
      minHeight: space.header,
      padding: '0.45rem 0.8rem'
    },
    [bp.sm]: { padding: '0.4rem 0.65rem', gap: '0.4rem' }
  },
  brand: {
    display: 'flex',
    alignItems: 'center',
    flexShrink: 0,
    color: color.text,
    textDecoration: 'none',
    '&:hover': { color: color.text, textDecoration: 'none' }
  },
  logo: {
    height: 32,
    width: 'auto',
    display: 'block',
    [bp.sm]: { height: 28 }
  },
  title: {
    fontFamily: font.head,
    fontWeight: 700,
    fontSize: '1rem',
    letterSpacing: '-0.01em',
    [bp.md]: { display: 'none' }
  },
  grow: { flex: 1 },
  counter: {
    fontFamily: font.code,
    fontSize: 13,
    color: color.lavender,
    [bp.md]: { display: 'none' }
  },
  navBtn: {
    fontFamily: font.head,
    fontWeight: 600,
    fontSize: '0.88rem',
    color: color.text,
    background: color.surface,
    border: `1px solid ${color.border}`,
    borderRadius: 2,
    padding: '0.4em 0.75em',
    minHeight: 36,
    flexShrink: 0,
    cursor: 'pointer',
    touchAction: 'manipulation',
    '&:hover': { borderColor: color.ice, color: color.ice },
    '&:disabled': { opacity: 0.4, cursor: 'default' },
    '&:focus-visible': { outline: `2px solid ${color.ice}`, outlineOffset: 2 }
  },
  docsLink: {
    fontFamily: font.head,
    fontWeight: 600,
    fontSize: '0.88rem',
    color: color.muted,
    [bp.md]: { display: 'none' }
  },
  themeBtn: {
    fontFamily: font.head,
    fontWeight: 600,
    fontSize: '0.88rem',
    color: color.text,
    background: color.surface,
    border: `1px solid ${color.border}`,
    padding: '0.35em 0.7em',
    borderRadius: 2,
    cursor: 'pointer',
    touchAction: 'manipulation',
    minHeight: 36,
    flexShrink: 0,
    '&:hover': { borderColor: color.ice, color: color.ice }
  },
  lesson: {
    background: color.dark,
    borderRight: `1px solid ${color.border}`,
    padding: '1.4rem 1.35rem 2rem',
    overflowY: 'auto',
    minHeight: 0,
    [bp.md]: {
      borderRight: 0,
      borderBottom: `1px solid ${color.border}`,
      gridColumn: 1,
      gridRow: 2,
      padding: '0.85rem 1rem'
    }
  },
  kicker: {
    fontFamily: font.head,
    fontWeight: 700,
    fontSize: '0.68rem',
    letterSpacing: '0.14em',
    textTransform: 'uppercase',
    color: color.lavender,
    marginBottom: '0.55rem'
  },
  lessonTitle: {
    fontFamily: font.head,
    fontWeight: 700,
    fontSize: '1.55rem',
    lineHeight: 1.2,
    letterSpacing: '-0.01em',
    margin: '0 0 0.7rem'
  },
  lessonBody: {
    fontSize: 16,
    lineHeight: 1.65,
    color: color.text,
    '& p': { margin: '0 0 0.8em' },
    '& code': {
      fontFamily: font.code,
      fontSize: '0.86em',
      background: color.code,
      color: color.ice,
      padding: '0.1em 0.35em',
      borderRadius: 4
    }
  },
  work: {
    display: 'grid',
    gridTemplateRows: 'auto minmax(12rem, 1fr) auto minmax(7rem, 28%)',
    minHeight: 0,
    background: color.bg,
    [bp.md]: {
      gridColumn: 1,
      gridRow: 3,
      gridTemplateRows: 'auto minmax(5rem, 1fr) auto minmax(3.6rem, 30%)'
    }
  },
  toolbar: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.6rem',
    padding: '0.55rem 0.9rem',
    borderBottom: `1px solid ${color.border}`,
    background: color.surface
  },
  run: {
    fontFamily: font.head,
    fontWeight: 600,
    fontSize: '0.9rem',
    color: color.onAccent,
    background: color.accent,
    border: `1px solid ${color.accent}`,
    borderRadius: 2,
    padding: '0.45em 1em',
    minHeight: 40,
    cursor: 'pointer',
    touchAction: 'manipulation',
    '&:hover': { background: color.ice, borderColor: color.ice },
    '&:disabled': { opacity: 0.45, cursor: 'default' },
    '&:focus-visible': { outline: `2px solid ${color.ice}`, outlineOffset: 2 }
  },
  share: {
    fontFamily: font.head,
    fontWeight: 600,
    fontSize: '0.88rem',
    color: color.ice,
    background: 'transparent',
    border: `1px solid ${color.border}`,
    borderRadius: 2,
    padding: '0.35em 0.8em',
    cursor: 'pointer',
    '&:hover': { borderColor: color.ice }
  },
  hint: {
    fontFamily: font.code,
    fontSize: 12,
    color: color.faint,
    [bp.sm]: { display: 'none' }
  },
  status: {
    marginLeft: 'auto',
    fontFamily: font.code,
    fontSize: 13,
    color: color.lavender
  },
  statusErr: { color: color.error, fontWeight: 500 },
  editor: {
    minHeight: 0,
    overflow: 'auto',
    fontFamily: font.code,
    fontSize: 14,
    lineHeight: 1.5,
    background: color.code,
    color: color.text,
    padding: '0.9rem 1rem',
    tabSize: 2
  },
  outLabel: {
    fontFamily: font.code,
    fontSize: 11,
    letterSpacing: '0.1em',
    textTransform: 'uppercase',
    color: color.faint,
    padding: '0.4rem 1rem 0.15rem',
    background: color.dark,
    borderTop: `1px solid ${color.border}`
  },
  output: {
    margin: 0,
    padding: '0.5rem 1rem 1rem',
    background: color.dark,
    color: color.pink,
    fontFamily: font.code,
    fontSize: 13,
    lineHeight: 1.45,
    overflow: 'auto',
    whiteSpace: 'pre-wrap',
    minHeight: 0
  },
  toast: {
    position: 'fixed',
    left: '50%',
    bottom: '1.5rem',
    transform: 'translateX(-50%)',
    background: color.raised,
    color: color.ice,
    fontFamily: font.code,
    border: `1px solid ${color.lavender}`,
    borderRadius: 8,
    padding: '0.45em 1em',
    opacity: 0,
    pointerEvents: 'none',
    transition: 'opacity 0.15s'
  },
  toastOn: { opacity: 1 }
})
