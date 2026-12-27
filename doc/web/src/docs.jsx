import { render } from 'preact'
import { useEffect, useState } from 'preact/hooks'
import { classes } from './styles.js'
import { page } from './nav.js'
import { Header } from './components/Header.jsx'
import { Sidebar } from './components/Sidebar.jsx'
import { Drawer } from './components/Drawer.jsx'
import { Footer } from './components/Footer.jsx'
import { Toc } from './components/Toc.jsx'
import { Breadcrumb } from './components/Breadcrumb.jsx'
import { Pager } from './components/Pager.jsx'

function highlight() {
  if (!window.Prism) return
  document.querySelectorAll('pre.snippet, pre > code, pre').forEach((el) => {
    if (el.tagName === 'PRE' && !el.querySelector('code')) {
      const lang = el.getAttribute('data-lang') || 'lua'
      const code = document.createElement('code')
      code.className = 'language-' + lang
      code.innerHTML = el.innerHTML
      el.innerHTML = ''
      el.append(code)
    }
  })
  window.Prism.highlightAll()
}

function App() {
  const [open, setOpen] = useState(false)
  const { title } = page()

  useEffect(() => {
    highlight()
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
  }, [open])

  return (
    <>
      <a class={classes.skip} href="#content">
        Skip to content
      </a>
      <Header onMenu={() => setOpen(true)} menuOpen={open} />
      <Drawer open={open} onClose={() => setOpen(false)} />
      <div class={classes.frame}>
        <Sidebar />
        <main class={classes.main} id="content">
          <Breadcrumb />
          <Toc />
          {title && page().path !== 'index.html' ? <h1>{title}</h1> : null}
          <div dangerouslySetInnerHTML={{ __html: page().html }} />
          <Pager />
        </main>
        <Footer />
      </div>
    </>
  )
}

const root = document.getElementById('app')
if (root) render(<App />, root)
