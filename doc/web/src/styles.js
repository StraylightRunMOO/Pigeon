import { sheet } from './jss.js'
import { color, font, space, bp } from './theme.js'

export const { classes } = sheet({
  '@global': {
    '*, *::before, *::after': { boxSizing: 'border-box' },
    html: {
      height: '100%',
      background: color.bg,
      color: color.text,
      fontFamily: font.body,
      fontSize: 16,
      lineHeight: 1.6,
      WebkitTextSizeAdjust: '100%',
      textSizeAdjust: '100%',
      scrollPaddingTop: `calc(${space.header} + 0.6rem)`
    },
    body: {
      margin: 0,
      minHeight: '100%',
      background: color.bg,
      color: color.text
    },
    'h1, h2, h3, h4, p, pre, ul, ol, figure': { margin: 0 },
    a: {
      color: color.link,
      textDecoration: 'none',
      textUnderlineOffset: '0.18em',
      '&:hover': { color: color.pink, textDecoration: 'underline' },
      '&:focus-visible': {
        outline: `2px solid ${color.ice}`,
        outlineOffset: 2
      }
    },
    'main h1, .article h1, #content h1': {
      fontFamily: font.head,
      fontWeight: 600,
      fontSize: '2.05rem',
      lineHeight: 1.2,
      letterSpacing: '-0.015em',
      color: color.text,
      margin: '0 0 0.4em'
    },
    'main h2, .article h2, #content h2': {
      fontFamily: font.head,
      fontWeight: 600,
      fontSize: '1.4rem',
      lineHeight: 1.25,
      letterSpacing: '-0.01em',
      color: color.text,
      margin: '1.55em 0 0.32em',
      paddingTop: '0.15em'
    },
    'main h3, .article h3, #content h3': {
      fontFamily: font.head,
      fontWeight: 600,
      fontSize: '1.08rem',
      lineHeight: 1.28,
      color: color.lavender,
      margin: '1.2em 0 0.22em'
    },
    'main p, .article p, #content p': {
      margin: '0 0 0.9em',
      maxWidth: space.prose
    },
    '#content > div > p:first-of-type': {
      fontSize: '1em',
      lineHeight: 1.6,
      color: color.text
    },
    'main ul, main ol, #content ul, #content ol': {
      margin: '0 0 1em',
      paddingLeft: '1.3em',
      maxWidth: space.prose
    },
    'main li, #content li': { margin: '0.2em 0' },
    'main hr, #content hr': {
      border: 0,
      borderTop: `1px solid ${color.border}`,
      margin: '1.6em 0'
    },
    'main blockquote, #content blockquote': {
      margin: '0 0 1.1em',
      padding: '0.1em 0 0.1em 1em',
      borderLeft: `3px solid ${color.lavender}`,
      color: color.muted,
      maxWidth: space.prose
    },
    code: {
      fontFamily: font.code,
      fontSize: '0.875em',
      background: color.code,
      color: color.ice,
      padding: '0.08em 0.32em',
      borderRadius: 3
    },
    'h1 code, h2 code, h3 code': {
      fontSize: '0.86em',
      background: 'transparent',
      color: 'inherit',
      padding: 0
    },
    pre: {
      background: color.code,
      border: `1px solid ${color.border}`,
      borderRadius: 6,
      padding: '0.7rem 0.85rem',
      overflow: 'auto',
      margin: '0 0 1.1em',
      lineHeight: font.codeLine,
      fontSize: font.codeSize,
      fontFamily: font.code
    },
    'pre code, pre code[class*="language-"], code[class*="language-"]': {
      background: 'none',
      padding: 0,
      fontFamily: font.code,
      fontSize: font.codeSize,
      lineHeight: font.codeLine,
      color: color.text
    },
    'span.output': { color: color.pink, fontStyle: 'italic' },
    'span.error, span.token.error': { color: color.error, fontWeight: 500 },
    table: {
      width: '100%',
      maxWidth: '48rem',
      borderCollapse: 'collapse',
      margin: '0 0 1.4em',
      fontSize: '0.88rem',
      display: 'block',
      overflowX: 'auto',
      WebkitOverflowScrolling: 'touch'
    },
    'table tbody, table thead': {
      display: 'table',
      width: '100%'
    },
    'th, td': {
      textAlign: 'left',
      verticalAlign: 'top',
      padding: '0.45em 0.75em 0.45em 0',
      borderBottom: `1px solid ${color.border}`,
      lineHeight: 1.5
    },
    th: {
      fontFamily: font.head,
      fontWeight: 600,
      fontSize: '0.72rem',
      letterSpacing: '0.08em',
      textTransform: 'uppercase',
      color: color.lavender
    },
    'table.from-wren td:first-child': {
      color: color.muted,
      whiteSpace: 'nowrap',
      fontFamily: font.body,
      [bp.sm]: { whiteSpace: 'normal' }
    },
    'table.from-wren td': { fontFamily: font.code, fontSize: '0.8rem' },
    '.header-anchor': {
      color: 'transparent',
      marginLeft: '0.3em',
      fontWeight: 500
    },
    'h2:hover > .header-anchor, h3:hover > .header-anchor': {
      color: color.faint
    },
    'h2:hover > .header-anchor:hover, h3:hover > .header-anchor:hover': {
      color: color.link,
      textDecoration: 'none'
    },
    '[data-theme="light"] p.cta a.cta-try': {
      color: color.onAccent
    },
    date: {
      color: color.muted,
      fontFamily: font.code,
      fontSize: 13
    },
    'p.cta': {
      display: 'flex',
      flexWrap: 'wrap',
      gap: '0.65rem',
      margin: '1.6em 0 0.4em',
      maxWidth: 'none'
    },
    'p.cta a': {
      fontFamily: font.head,
      fontWeight: 600,
      fontSize: 14,
      color: color.text,
      background: color.surface,
      border: `1px solid ${color.border}`,
      borderRadius: 2,
      padding: '0.42em 0.9em',
      minHeight: 36,
      display: 'inline-flex',
      alignItems: 'center',
      textDecoration: 'none',
      '&:hover': {
        color: color.onAccent,
        background: color.ice,
        borderColor: color.ice,
        textDecoration: 'none'
      }
    },
    'p.cta a.cta-try': {
      color: color.onAccent,
      background: color.accent,
      borderColor: color.accent,
      '&:hover': {
        background: color.ice,
        borderColor: color.ice
      }
    }
  },
  '@media (max-width: 860px)': {
    '@global': {
      html: { fontSize: 15 },
      'main h1, .article h1, #content h1': { fontSize: '1.85rem' },
      'main h2, .article h2, #content h2': { fontSize: '1.28rem' },
      'main h3, .article h3, #content h3': { fontSize: '1.02rem' }
    }
  },
  skip: {
    position: 'absolute',
    left: -9999,
    '&:focus': {
      left: 12,
      top: 12,
      zIndex: 80,
      background: color.raised,
      color: color.text,
      padding: '0.4em 0.7em',
      borderRadius: 6
    }
  },
  header: {
    position: 'sticky',
    top: 0,
    zIndex: 40,
    height: space.header,
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    padding: '0 1.25rem',
    [bp.sm]: { padding: '0 0.7rem', gap: '0.45rem' },
    background: color.header,
    backdropFilter: 'blur(12px)',
    borderBottom: `1px solid ${color.border}`
  },
  brand: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.65rem',
    minWidth: 0,
    textDecoration: 'none',
    color: color.text,
    '&:hover': { color: color.text, textDecoration: 'none' }
  },
  logo: {
    height: 36,
    width: 'auto',
    display: 'block',
    [bp.sm]: { height: 30 }
  },
  tag: {
    fontFamily: font.head,
    fontWeight: 600,
    fontSize: '0.72rem',
    letterSpacing: '0.12em',
    textTransform: 'uppercase',
    color: color.lavender,
    whiteSpace: 'nowrap',
    [bp.sm]: { display: 'none' }
  },
  headerGrow: { flex: 1 },
  headerLink: {
    fontFamily: font.head,
    fontWeight: 600,
    fontSize: 13,
    color: color.text,
    padding: '0.32em 0.65em',
    borderRadius: 2,
    minHeight: 32,
    display: 'inline-flex',
    alignItems: 'center',
    '&:hover': { color: color.pink, textDecoration: 'none', background: color.surface },
    [bp.sm]: { display: 'none' }
  },
  tryLink: {
    fontFamily: font.head,
    fontWeight: 600,
    fontSize: 13,
    color: color.onAccent,
    background: color.accent,
    border: `1px solid ${color.accent}`,
    padding: '0.32em 0.8em',
    borderRadius: 2,
    minHeight: 32,
    display: 'inline-flex',
    alignItems: 'center',
    '&:hover': {
      color: color.onAccent,
      background: color.ice,
      borderColor: color.ice,
      textDecoration: 'none'
    }
  },
  themeBtn: {
    fontFamily: font.head,
    fontWeight: 600,
    fontSize: 13,
    color: color.text,
    background: color.surface,
    border: `1px solid ${color.border}`,
    padding: '0.35em 0.7em',
    borderRadius: 2,
    cursor: 'pointer',
    touchAction: 'manipulation',
    minHeight: 36,
    width: '100%',
    '&:hover': { borderColor: color.ice, color: color.ice }
  },
  burger: {
    display: 'none',
    border: `1px solid ${color.border}`,
    background: color.surface,
    color: color.text,
    width: 40,
    height: 40,
    borderRadius: 2,
    cursor: 'pointer',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 0,
    touchAction: 'manipulation',
    [bp.md]: { display: 'inline-flex' }
  },
  frame: {
    display: 'grid',
    gridTemplateColumns: `${space.side} minmax(0, 1fr)`,
    gridTemplateRows: '1fr auto',
    minHeight: `calc(100vh - ${space.header})`,
    [bp.md]: { gridTemplateColumns: '1fr' }
  },
  side: {
    gridColumn: 1,
    gridRow: 1,
    borderRight: `1px solid ${color.border}`,
    background: color.dark,
    padding: '1.1rem 0 0',
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
    position: 'sticky',
    top: space.header,
    height: `calc(100vh - ${space.header})`,
    [bp.md]: { display: 'none' }
  },
  sideInner: {
    padding: '0 1rem 1rem 1.15rem',
    flex: 1,
    minHeight: 0,
    overflowY: 'auto'
  },
  themeSlot: {
    flexShrink: 0,
    padding: '0.75rem 1.15rem calc(0.85rem + env(safe-area-inset-bottom))',
    borderTop: `1px solid ${color.border}`,
    background: color.dark,
    '& $kicker': {
      margin: '0 0 0.35em',
      padding: 0
    }
  },
  kicker: {
    fontFamily: font.head,
    fontWeight: 700,
    fontSize: '0.68rem',
    letterSpacing: '0.14em',
    textTransform: 'uppercase',
    color: color.lavender,
    margin: '1.15em 0 0.4em',
    padding: '0 0.35em'
  },
  sideList: {
    listStyle: 'none',
    margin: 0,
    padding: 0
  },
  sideItem: {
    margin: 0
  },
  searchLabel: {
    display: 'block',
    margin: '0 0 1rem'
  },
  search: {
    width: '100%',
    marginTop: '0.35rem',
    background: color.surface,
    color: color.text,
    border: `1px solid ${color.border}`,
    borderRadius: 8,
    padding: '0.55em 0.7em',
    fontFamily: font.body,
    fontSize: 14,
    lineHeight: 1.3,
    '&:focus': {
      outline: `2px solid ${color.ice}`,
      outlineOffset: 1,
      borderColor: color.ice
    },
    '&::placeholder': { color: color.faint }
  },
  searchEmpty: {
    color: color.muted,
    fontSize: '0.9rem',
    padding: '0.4em 0.35em'
  },
  sideLink: {
    display: 'block',
    padding: '0.42em 0.5em',
    borderRadius: 6,
    color: color.muted,
    fontSize: 14,
    lineHeight: 1.4,
    minHeight: 34,
    '&:hover': { color: color.link, textDecoration: 'none', background: color.surface }
  },
  sideLinkOn: {
    color: color.text,
    background: color.surface,
    boxShadow: `inset 2px 0 0 ${color.accent}`
  },
  main: {
    gridColumn: 2,
    gridRow: 1,
    minWidth: 0,
    padding: '1.6rem 2rem 3.5rem',
    [bp.md]: { gridColumn: 1 },
    [bp.sm]: { padding: '1.15rem 1rem 2.6rem' }
  },
  crumb: {
    fontFamily: font.body,
    fontSize: 13,
    color: color.faint,
    margin: '0 0 1.15rem',
    lineHeight: 1.45,
    '& a': { color: color.muted },
    '& a:hover': { color: color.link }
  },
  crumbSep: { margin: '0 0.4em', color: color.border },
  toc: {
    float: 'right',
    width: '13.5rem',
    margin: '0 0 1.5rem 1.5rem',
    padding: '0.7rem 0 0.7rem 0.9rem',
    borderLeft: `2px solid ${color.border}`,
    [bp.md]: { display: 'none' }
  },
  tocLabel: {
    fontFamily: font.head,
    fontWeight: 700,
    fontSize: '0.68rem',
    letterSpacing: '0.12em',
    textTransform: 'uppercase',
    color: color.lavender,
    marginBottom: '0.4rem'
  },
  tocLink: {
    display: 'block',
    color: color.muted,
    fontSize: '0.82rem',
    lineHeight: 1.35,
    padding: '0.18em 0',
    '&:hover': { color: color.link, textDecoration: 'none' }
  },
  tocH3: { paddingLeft: '0.7em', fontSize: '0.78rem' },
  footer: {
    gridColumn: '1 / -1',
    gridRow: 2,
    background: color.dark,
    color: color.muted,
    fontSize: '0.88rem',
    lineHeight: 1.55,
    padding: '1.4rem 1.4rem 2rem',
    textAlign: 'center'
  },
  overlay: {
    display: 'none',
    position: 'fixed',
    inset: 0,
    background: color.overlay,
    zIndex: 50
  },
  overlayOn: {
    display: 'block'
  },
  drawer: {
    position: 'fixed',
    top: 0,
    left: 0,
    bottom: 0,
    width: 'min(20rem, 88vw)',
    background: color.dark,
    zIndex: 60,
    transform: 'translateX(-105%)',
    transition: 'transform 0.2s ease',
    overflow: 'hidden',
    display: 'flex',
    flexDirection: 'column',
    padding: '4.2rem 0 0',
    boxShadow: '8px 0 32px rgba(0,0,0,0.35)',
    '@media (prefers-reduced-motion: reduce)': {
      transition: 'none'
    }
  },
  drawerOn: {
    transform: 'translateX(0)'
  },
  drawerClose: {
    position: 'absolute',
    top: '0.7rem',
    right: '0.8rem',
    fontFamily: font.head,
    fontWeight: 600,
    fontSize: '0.82rem',
    color: color.muted,
    background: color.surface,
    border: `1px solid ${color.border}`,
    borderRadius: 2,
    padding: '0.4em 0.75em',
    minHeight: 36,
    cursor: 'pointer',
    touchAction: 'manipulation',
    '&:hover': { color: color.text }
  },
  pager: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '0.8rem',
    margin: '2.6rem 0 0',
    paddingTop: '1.4rem',
    borderTop: `1px solid ${color.border}`,
    maxWidth: space.prose,
    [bp.sm]: { gridTemplateColumns: '1fr' }
  },
  pagerLink: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.15rem',
    padding: '0.7rem 0.85rem',
    border: `1px solid ${color.border}`,
    borderRadius: 2,
    background: color.surface,
    color: color.text,
    fontFamily: font.head,
    fontWeight: 600,
    fontSize: '0.98rem',
    letterSpacing: '-0.01em',
    textDecoration: 'none',
    minHeight: 56,
    '&:hover': {
      color: color.link,
      borderColor: color.ice,
      textDecoration: 'none'
    }
  },
  pagerNext: {
    textAlign: 'right',
    alignItems: 'flex-end',
    [bp.sm]: { textAlign: 'left', alignItems: 'flex-start' }
  },
  pagerKicker: {
    fontFamily: font.head,
    fontWeight: 700,
    fontSize: '0.68rem',
    letterSpacing: '0.12em',
    textTransform: 'uppercase',
    color: color.lavender
  }
})
