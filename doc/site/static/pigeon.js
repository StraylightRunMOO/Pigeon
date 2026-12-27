window.onload = function() {
  var blocks = document.querySelectorAll('pre.snippet')
  blocks.forEach((element) => {
    var lang = 'lua'
    var input_lang = element.getAttribute('data-lang')
    if(input_lang) lang = input_lang
    var code = document.createElement('code');
    code.setAttribute('class', ' language-'+lang);
    code.innerHTML = element.innerHTML;
    element.innerHTML = '';
    element.append(code)
  });
  Prism.highlightAll();
}

// Playground lessons. A longer Go-style tour can grow from this list.
var PIGEON_LESSONS = [
  {
    id: 'hello',
    title: 'Hello',
    body: '<p>The bird speaks through <code>System.print</code>. Run it. Change the string. Run it again.</p>',
    code: 'System.print("hello pigeon")'
  },
  {
    id: 'values',
    title: 'Values',
    body: '<p><code>0</code> is falsy. <code>null</code> and <code>false</code> too. Empty lists and maps stay truthy — they exist, they are just quiet.</p>',
    code: 'System.print(0 ? "truthy" : "falsy")\n' +
          'System.print(null ? "truthy" : "falsy")\n' +
          'System.print([] ? "empty list lives" : "dead")\n' +
          'System.print({} ? "empty map lives" : "dead")'
  },
  {
    id: 'fn',
    title: 'fn',
    body: '<p>Functions are values. Write <code>fn</code>, call it with <code>()</code>. No <code>.call</code>, no ceremony.</p>',
    code: 'var add = fn(a, b) { a + b }\n' +
          'System.print(add(2, 40))\n' +
          '\n' +
          'var square = fn(x) { x * x }\n' +
          'System.print([1, 2, 3].map(square).toList)'
  },
  {
    id: 'methods',
    title: 'Getters',
    body: '<p>A zero-argument method is a getter. You write <code>p.x</code>, not <code>p.x()</code>. Fields start with <code>_</code> and appear when you assign them.</p>',
    code: 'class Point {\n' +
          '  construct new(x, y) {\n' +
          '    _x = x\n' +
          '    _y = y\n' +
          '  }\n' +
          '  x { _x }\n' +
          '  y { _y }\n' +
          '}\n' +
          '\n' +
          'var p = Point.new(3, 4)\n' +
          'System.print("%(p.x), %(p.y)")'
  },
  {
    id: 'classes',
    title: 'Classes',
    body: '<p>Single inheritance. <code>is</code> names the parent. <code>super</code> is the parent constructor. Everything else is a method.</p>',
    code: 'class Animal {\n' +
          '  construct new(name) {\n' +
          '    _name = name\n' +
          '  }\n' +
          '  name { _name }\n' +
          '  speak {\n' +
          '    System.print("%(name) makes a sound")\n' +
          '  }\n' +
          '}\n' +
          '\n' +
          'class Dog is Animal {\n' +
          '  construct new(name) {\n' +
          '    super(name)\n' +
          '  }\n' +
          '  speak {\n' +
          '    System.print("%(name) barks")\n' +
          '  }\n' +
          '}\n' +
          '\n' +
          'Dog.new("Pigeon").speak'
  },
  {
    id: 'fibers',
    title: 'Fibers',
    body: '<p>Concurrency is coroutines, not threads. <code>Fiber.yield</code> pauses. <code>fiber()</code> resumes. This is the VM talking to itself, not the OS.</p>',
    code: 'var fiber = Fiber.new {\n' +
          '  Fiber.yield("tick")\n' +
          '  Fiber.yield("tock")\n' +
          '  Fiber.yield("done")\n' +
          '}\n' +
          '\n' +
          'System.print(fiber())\n' +
          'System.print(fiber())\n' +
          'System.print(fiber())'
  },
  {
    id: 'import',
    title: 'Import',
    body: '<p>Stdlib is an import away. Bare <code>import "math"</code> pulls the default export. <code>for *</code> pulls the public names. The sandbox has no real disk; <code>fs</code> talks to stubs.</p>',
    code: 'import "math" for *\n' +
          'System.print(math.sqrt(2))\n' +
          'System.print(Pi)\n' +
          'System.print(math.sin(Pi / 2))'
  },
  {
    id: 'fractal',
    title: 'Fractal',
    body: '<p>A tiny Mandelbrot in ASCII. Stretch the loops if you like waiting.</p>',
    code: 'for (yPixel in 0...24) {\n' +
          '  var y = yPixel / 12 - 1\n' +
          '  for (xPixel in 0...80) {\n' +
          '    var x = xPixel / 30 - 2\n' +
          '    var x0 = x\n' +
          '    var y0 = y\n' +
          '    var iter = 0\n' +
          '    while (iter < 11 && x0 * x0 + y0 * y0 <= 4) {\n' +
          '      var x1 = (x0 * x0) - (y0 * y0) + x\n' +
          '      var y1 = 2 * x0 * y0 + y\n' +
          '      x0 = x1\n' +
          '      y0 = y1\n' +
          '      iter = iter + 1\n' +
          '    }\n' +
          '    System.write(" .-:;+=xX$& "[iter])\n' +
          '  }\n' +
          '  System.print("")\n' +
          '}'
  }
]

window.initPigeonTry = function() {
  var try_code = document.querySelector("#try-code")
  if (!try_code) return
  if (typeof Module === 'undefined' || typeof Module.cwrap !== 'function') {
    var result = document.querySelector("#try-result")
    if (result) {
      result.className = 'error'
      result.innerText = 'wasm missing cwrap'
    }
    return
  }

  var jar_options = { tab: ' '.repeat(2) }
  var jar = CodeJar(try_code, withLineNumbers(Prism.highlightElement), jar_options)
  var output = document.querySelector("#try-output")
  var result = document.querySelector("#try-result")
  var run = document.querySelector("#try-run")
  var share = document.querySelector("#share")
  var copiedPopup = document.querySelector("#copied-popup p")
  var titleEl = document.querySelector("#try-lesson-title")
  var bodyEl = document.querySelector("#try-lesson-body")
  var indexEl = document.querySelector("#try-lesson-index")
  var prev = document.querySelector("#try-prev")
  var next = document.querySelector("#try-next")
  var compile = Module.cwrap('pigeon_compile', 'number', ['string'])
  var lessonIndex = 0

  var setStatus = function(text, isError) {
    result.className = isError ? 'error' : ''
    result.innerText = text
  }

  var showLesson = function(index, codeOverride) {
    lessonIndex = (index + PIGEON_LESSONS.length) % PIGEON_LESSONS.length
    var lesson = PIGEON_LESSONS[lessonIndex]
    titleEl.innerText = lesson.title
    bodyEl.innerHTML = lesson.body
    indexEl.innerText = (lessonIndex + 1) + ' / ' + PIGEON_LESSONS.length
    output.innerText = ''
    setStatus('ready', false)
    jar.updateCode(codeOverride !== undefined ? codeOverride : lesson.code)
  }

  var runCode = function() {
    output.innerText = ''
    setStatus('running…', false)
    var res
    try {
      res = compile(jar.toString())
    } catch (err) {
      setStatus('vm blew up', true)
      Module.printErr(String(err))
      return
    }
    if (res == 1) {
      setStatus('compile error', true)
    } else if (res == 2) {
      setStatus('runtime error', true)
    } else {
      setStatus('ok', false)
      if (!output.innerText) output.innerText = '(no output)'
    }
  }

  run.onclick = function(e) {
    e.preventDefault()
    runCode()
  }

  share.onclick = function(e) {
    e.preventDefault()
    var compressed = LZString.compressToEncodedURIComponent(jar.toString())
    var url = location.protocol + '//' + location.host + location.pathname +
      '?lesson=' + encodeURIComponent(PIGEON_LESSONS[lessonIndex].id) +
      '&code=' + compressed
    navigator.clipboard.writeText(url).then(
      function() {
        copiedPopup.style.opacity = '1'
        setTimeout(function() { copiedPopup.style.opacity = '' }, 1000)
      },
      function(err) { console.error(err) }
    )
  }

  prev.onclick = function(e) {
    e.preventDefault()
    showLesson(lessonIndex - 1)
  }
  next.onclick = function(e) {
    e.preventDefault()
    showLesson(lessonIndex + 1)
  }

  try_code.addEventListener('keydown', function(e) {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault()
      runCode()
    }
  })

  var params = new URLSearchParams(location.search)
  var lessonId = params.get('lesson')
  var start = 0
  if (lessonId) {
    var found = PIGEON_LESSONS.findIndex(function(l) { return l.id === lessonId })
    if (found >= 0) start = found
  }
  var shared = params.get('code')
  if (shared !== null) {
    showLesson(start, LZString.decompressFromEncodedURIComponent(shared))
  } else {
    showLesson(start)
  }

  setStatus('ready', false)
}
