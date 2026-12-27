/** Site tree. hrefs are from the site root (no leading slash). */
export const NAV = [
  {
    id: 'start',
    label: 'Start',
    items: [
      { href: 'getting-started.html', label: 'Getting started' },
      { href: 'contributing.html', label: 'Contributing' }
    ]
  },
  {
    id: 'guides',
    label: 'Guides',
    items: [
      { href: 'syntax.html', label: 'Syntax' },
      { href: 'values.html', label: 'Values' },
      { href: 'lists.html', label: 'Lists' },
      { href: 'maps.html', label: 'Maps' },
      { href: 'method-calls.html', label: 'Method calls' },
      { href: 'control-flow.html', label: 'Control flow' },
      { href: 'variables.html', label: 'Variables' },
      { href: 'classes.html', label: 'Classes' },
      { href: 'functions.html', label: 'Functions' },
      { href: 'concurrency.html', label: 'Concurrency' },
      { href: 'error-handling.html', label: 'Error handling' },
      { href: 'modularity.html', label: 'Modularity' }
    ]
  },
  {
    id: 'api',
    label: 'API',
    items: [
      { href: 'modules/', label: 'Modules' },
      { href: 'modules/core/', label: 'Core classes' },
      { href: 'modules/meta/', label: 'Meta' },
      { href: 'modules/random/', label: 'Random' }
    ]
  },
  {
    id: 'embed',
    label: 'Embedding',
    items: [
      { href: 'embedding/', label: 'Introduction' },
      { href: 'embedding/slots-and-handles.html', label: 'Slots and handles' },
      { href: 'embedding/calling-pigeon-from-c.html', label: 'Calling Pigeon from C' },
      { href: 'embedding/calling-c-from-pigeon.html', label: 'Calling C from Pigeon' },
      { href: 'embedding/storing-c-data.html', label: 'Storing C data' },
      { href: 'embedding/configuring-the-vm.html', label: 'Configuring the VM' }
    ]
  },
  {
    id: 'cli',
    label: 'CLI',
    items: [
      { href: 'cli/', label: 'About' },
      { href: 'cli/usage.html', label: 'Usage' },
      { href: 'cli/modules/', label: 'Modules' }
    ]
  },
  {
    id: 'ref',
    label: 'Reference',
    items: [
      { href: 'performance.html', label: 'Performance' },
      { href: 'qa.html', label: 'Q & A' },
      { href: 'blog/', label: 'Blog' }
    ]
  }
]

export const CORE = [
  'bool', 'class', 'fiber', 'fn', 'list', 'map', 'null',
  'num', 'object', 'range', 'sequence', 'string', 'system'
]

export function page() {
  const meta = window.__PIGEON__ || { prefix: './', path: '', title: 'Pigeon' }
  if (meta.html == null) {
    const tpl = document.getElementById('page-html')
    meta.html = tpl ? tpl.innerHTML : ''
  }
  return meta
}

export function url(href) {
  const { prefix } = page()
  if (!href || href === './' || href === 'index.html') return prefix || './'
  return prefix + href
}

export function normalize(path) {
  if (path == null) return ''
  let p = String(path).replace(/^\.\//, '')
  if (p.endsWith('/index.html')) p = p.slice(0, -'index.html'.length)
  if (p === 'index.html' || p === '') return ''
  return p
}

export function isCurrent(href) {
  const here = normalize(page().path)
  const there = normalize(href)
  if (there === '') return here === '' || here === 'index.html'
  if (here === there) return true
  if (there.endsWith('/') && (here + '/').startsWith(there)) {
    // Highlight the section index, not every child, except exact.
    return here === there.slice(0, -1) || here === there
  }
  return false
}

export function sectionForPath() {
  const here = normalize(page().path)
  if (here.startsWith('modules/core')) return 'core'
  if (here.startsWith('modules')) return 'api'
  if (here.startsWith('embedding')) return 'embed'
  if (here.startsWith('cli')) return 'cli'
  return 'docs'
}

export function extraNav() {
  const here = normalize(page().path)
  if (here.startsWith('modules/core')) {
    return {
      label: 'Core classes',
      items: CORE.map((name) => ({
        href: `modules/core/${name}.html`,
        label: name[0].toUpperCase() + name.slice(1)
      }))
    }
  }
  if (here.startsWith('cli/modules')) {
    return {
      label: 'Host leftovers',
      items: [
        { href: 'cli/modules/io/', label: 'IO' },
        { href: 'cli/modules/os/', label: 'OS' },
        { href: 'cli/modules/scheduler/', label: 'Scheduler' },
        { href: 'cli/modules/timer/', label: 'Timer' }
      ]
    }
  }
  return null
}

export function crumbs() {
  const here = normalize(page().path)
  const trail = [{ href: '', label: 'Pigeon' }]
  if (!here) return trail

  for (const section of NAV) {
    for (const item of section.items) {
      const there = normalize(item.href)
      if (!there) continue
      const match =
        here === there ||
        (there.endsWith('/') && (here + '/').startsWith(there))
      if (match) trail.push({ href: item.href, label: item.label })
    }
  }

  const extra = extraNav()
  if (extra) {
    for (const item of extra.items) {
      if (isCurrent(item.href) && item.href !== trail[trail.length - 1].href) {
        trail.push(item)
      }
    }
  }

  const { title } = page()
  const last = trail[trail.length - 1]
  if (title && last && last.label !== title && !isCurrent(last.href)) {
    trail.push({ href: here, label: title })
  }
  return trail
}

export function neighbors() {
  const pages = [{ href: '', label: 'Home' }]
  for (const section of NAV) {
    for (const item of section.items) {
      pages.push(item)
      if (item.href === 'modules/core/') {
        for (const name of CORE) {
          pages.push({
            href: `modules/core/${name}.html`,
            label: name[0].toUpperCase() + name.slice(1)
          })
        }
      }
    }
  }
  const here = normalize(page().path)
  const i = pages.findIndex((p) => normalize(p.href) === here)
  if (i < 0) return { prev: null, next: null }
  return {
    prev: i > 0 ? pages[i - 1] : null,
    next: i < pages.length - 1 ? pages[i + 1] : null
  }
}
