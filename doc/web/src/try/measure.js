import { prepare, layout, clearCache } from '@chenglou/pretext'

const BODY_FONT = '16px "IBM Plex Sans"'
const TITLE_FONT = '600 24.8px "IBM Plex Serif"'
const BODY_LH = 26.4
const TITLE_LH = 29.8
const MOBILE = '(max-width: 860px)'

function plain(html) {
  return String(html)
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim()
}

export function measureLessonPx(title, bodyHtml, width, extraY) {
  const w = Math.max(40, width)
  const titleH = layout(prepare(title, TITLE_FONT), w, TITLE_LH).height
  const bodyH = layout(prepare(plain(bodyHtml), BODY_FONT), w, BODY_LH).height
  const kicker = 28
  const gap = 12
  return Math.ceil(extraY + kicker + titleH + gap + bodyH)
}

export function capLessonPx(measured) {
  const header = document.querySelector('header')?.offsetHeight || 52
  const avail = window.innerHeight - header
  const workMin = 220
  const cap = Math.min(Math.floor(avail * 0.4), Math.max(120, avail - workMin))
  return Math.max(96, Math.min(measured, cap))
}

export function isMobileSplit() {
  return window.matchMedia(MOBILE).matches
}

export function afterFonts(fn) {
  const go = () => {
    try {
      clearCache()
    } catch {
      /* older pretext */
    }
    fn()
  }
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(go)
  } else {
    go()
  }
}
