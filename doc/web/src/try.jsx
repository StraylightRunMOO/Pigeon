import { render } from 'preact'
import { useEffect, useRef, useState } from 'preact/hooks'
import { Logo, ThemeToggle } from './components/ThemeToggle.jsx'
import { LESSONS } from './try/lessons.js'
import { afterFonts, capLessonPx, isMobileSplit, measureLessonPx } from './try/measure.js'
import { classes } from './try/styles.js'

const PREFIX = (window.__PIGEON__ && window.__PIGEON__.prefix) || '../'

function startIndex() {
  const params = new URLSearchParams(location.search)
  const id = params.get('lesson')
  if (!id) return 0
  const found = LESSONS.findIndex((l) => l.id === id)
  return found >= 0 ? found : 0
}

function sharedCode() {
  const params = new URLSearchParams(location.search)
  const raw = params.get('code')
  if (raw == null || !window.LZString) return null
  return window.LZString.decompressFromEncodedURIComponent(raw)
}

function TryApp() {
  const [index, setIndex] = useState(startIndex)
  const [status, setStatus] = useState('loading wasm…')
  const [error, setError] = useState(false)
  const [ready, setReady] = useState(false)
  const [toast, setToast] = useState(false)
  const rootRef = useRef(null)
  const lessonRef = useRef(null)
  const editor = useRef(null)
  const output = useRef(null)
  const jar = useRef(null)
  const compile = useRef(null)
  const booted = useRef(false)
  const lesson = LESSONS[index]

  useEffect(() => {
    const boot = () => {
      if (booted.current) return
      if (!window.Module || typeof window.Module.cwrap !== 'function') {
        setStatus('wasm missing cwrap')
        setError(true)
        return
      }
      booted.current = true
      compile.current = window.Module.cwrap('pigeon_compile', 'number', ['string'])
      const highlight = (el) => {
        if (window.Prism) window.Prism.highlightElement(el)
      }
      const decorate = window.withLineNumbers
        ? window.withLineNumbers(highlight)
        : highlight
      jar.current = window.CodeJar(editor.current, decorate, { tab: '  ' })
      const initial = sharedCode()
      jar.current.updateCode(initial != null ? initial : LESSONS[startIndex()].code)
      setReady(true)
      setStatus('ready')
      setError(false)
    }
    window.__pigeonTryBoot = boot
    if (window.Module && window.Module.calledRun) boot()
  }, [])

  useEffect(() => {
    if (!jar.current) return
    const params = new URLSearchParams(location.search)
    const keep = params.get('code') && params.get('lesson') === lesson.id
    if (!keep) jar.current.updateCode(lesson.code)
    if (output.current) output.current.textContent = ''
    setStatus('ready')
    setError(false)
  }, [index])

  useEffect(() => {
    const root = rootRef.current
    const el = lessonRef.current
    if (!root || !el) return
    let live = true
    let raf = 0

    const apply = () => {
      if (!live || raf) return
      raf = requestAnimationFrame(() => {
        raf = 0
        if (!live) return
        if (!isMobileSplit()) {
          root.style.removeProperty('--lesson-h')
          return
        }
        const cs = getComputedStyle(el)
        const padX = (parseFloat(cs.paddingLeft) || 0) + (parseFloat(cs.paddingRight) || 0)
        const padY = (parseFloat(cs.paddingTop) || 0) + (parseFloat(cs.paddingBottom) || 0)
        const width = Math.max(40, el.clientWidth - padX)
        const current = LESSONS[index]
        const measured = measureLessonPx(current.title, current.body, width, padY + 4)
        const next = `${capLessonPx(measured)}px`
        if (root.style.getPropertyValue('--lesson-h') !== next) {
          root.style.setProperty('--lesson-h', next)
        }
      })
    }

    afterFonts(apply)
    const ro = new ResizeObserver(apply)
    ro.observe(el)
    window.addEventListener('resize', apply)
    const mq = window.matchMedia('(max-width: 860px)')
    const onMq = () => apply()
    if (mq.addEventListener) mq.addEventListener('change', onMq)
    else mq.addListener(onMq)
    return () => {
      live = false
      if (raf) cancelAnimationFrame(raf)
      ro.disconnect()
      window.removeEventListener('resize', apply)
      if (mq.removeEventListener) mq.removeEventListener('change', onMq)
      else mq.removeListener(onMq)
    }
  }, [index])

  const run = () => {
    if (!compile.current || !jar.current) return
    output.current.textContent = ''
    setStatus('running…')
    setError(false)
    let res
    try {
      res = compile.current(jar.current.toString())
    } catch (err) {
      setStatus('vm blew up')
      setError(true)
      output.current.textContent = String(err)
      return
    }
    if (res === 1) {
      setStatus('compile error')
      setError(true)
    } else if (res === 2) {
      setStatus('runtime error')
      setError(true)
    } else {
      setStatus('ok')
      if (!output.current.textContent) output.current.textContent = '(no output)'
    }
  }

  const share = () => {
    if (!jar.current || !window.LZString) return
    const compressed = window.LZString.compressToEncodedURIComponent(jar.current.toString())
    const url =
      location.protocol +
      '//' +
      location.host +
      location.pathname +
      '?lesson=' +
      encodeURIComponent(lesson.id) +
      '&code=' +
      compressed
    navigator.clipboard.writeText(url).then(() => {
      setToast(true)
      setTimeout(() => setToast(false), 1100)
    })
  }

  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault()
        run()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  const atStart = index === 0
  const atEnd = index === LESSONS.length - 1

  return (
    <div class={classes.root} ref={rootRef}>
      <header class={classes.header}>
        <a class={classes.brand} href={`${PREFIX}`}>
          <Logo prefix={PREFIX} className={classes.logo} />
        </a>
        <span class={classes.title}>Try</span>
        <div class={classes.grow} />
        <span class={classes.counter}>
          {index + 1} / {LESSONS.length}
        </span>
        <button
          class={classes.navBtn}
          disabled={atStart}
          onClick={() => setIndex(index - 1)}
        >
          Prev
        </button>
        <button
          class={classes.navBtn}
          disabled={atEnd}
          onClick={() => setIndex(index + 1)}
        >
          Next
        </button>
        <a class={classes.docsLink} href={`${PREFIX}`}>
          Docs
        </a>
      </header>

      <section class={classes.lesson} ref={lessonRef}>
        <div class={classes.kicker}>Lesson</div>
        <h1 class={classes.lessonTitle}>{lesson.title}</h1>
        <div
          class={classes.lessonBody}
          dangerouslySetInnerHTML={{ __html: lesson.body }}
        />
      </section>

      <div class={classes.work}>
        <div class={classes.toolbar}>
          <button class={classes.run} onClick={run} disabled={!ready}>
            Run
          </button>
          <button class={classes.share} onClick={share} disabled={!ready}>
            Share
          </button>
          <span class={classes.hint}>ctrl/⌘ + enter</span>
          <span class={`${classes.status}${error ? ' ' + classes.statusErr : ''}`}>
            {status}
          </span>
          <ThemeToggle className={classes.themeBtn} />
        </div>
        <div class={classes.editorPane}>
          <div
            id="try-code"
            ref={editor}
            class={`${classes.editor} language-lua`}
          />
        </div>
        <div class={classes.outLabel}>Output</div>
        <pre class={classes.output} ref={output} id="try-output" />
      </div>

      <div class={`${classes.toast}${toast ? ' ' + classes.toastOn : ''}`}>
        URL copied
      </div>
    </div>
  )
}

window.Module = {
  print(text) {
    const el = document.getElementById('try-output')
    if (!el) return
    if (arguments.length > 1) text = Array.prototype.slice.call(arguments).join(' ')
    el.appendChild(document.createTextNode(text + '\n'))
    el.scrollTop = el.scrollHeight
  },
  printErr(text) {
    const el = document.getElementById('try-output')
    if (!el) return
    if (arguments.length > 1) text = Array.prototype.slice.call(arguments).join(' ')
    const span = document.createElement('span')
    span.className = 'token error'
    span.textContent = text + '\n'
    el.appendChild(span)
    el.scrollTop = el.scrollHeight
  },
  onRuntimeInitialized() {
    if (window.__pigeonTryBoot) window.__pigeonTryBoot()
  }
}

const root = document.getElementById('app')
if (root) render(<TryApp />, root)
