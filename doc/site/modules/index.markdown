^title Modules

Three shelves.

**Core** is wired into the VM. Every module gets it. No `import`. Numbers,
strings, lists, fibers, the rest of the language.

**Stdlib** is importable. Lowercase paths, PascalCase types. The CLI
registers it. An embedded host can too. A naked `PigeonVM` does not grow
files and sockets by magic.

**Optional** is the old Wren-era pair: `meta` and `import "random"`
(WELL512). New code wants `math/random`.

## Core

[Bool](core/bool.html) · [Class](core/class.html) · [Fiber](core/fiber.html)
· [Fn](core/fn.html) · [List](core/list.html) · [Map](core/map.html) ·
[Null](core/null.html) · [Num](core/num.html) · [Object](core/object.html) ·
[Range](core/range.html) · [Sequence](core/sequence.html) ·
[String](core/string.html) · [System](core/system.html)

## Stdlib

Go-style modules. Bare names (`"fs"`, not `"pigeon/fs"`). Default export
when you omit `for`. Wildcard with `for *`.

<pre class="snippet">
import "fs" for File
import "encoding/json" for Json
File.write("out.json", Json.encode({"ok": true}))
</pre>

<table class="from-wren">
  <tbody>
    <tr><th>Import</th><th>Default export</th><th>Types</th></tr>
    <tr><td><code>io</code></td><td><code>io</code></td><td><code>Reader</code>, <code>Writer</code>, <code>Pipe</code></td></tr>
    <tr><td><code>fs</code></td><td><code>fs</code></td><td><code>File</code></td></tr>
    <tr><td><code>os</code></td><td><code>os</code></td><td><code>Stdin</code>, <code>Stdout</code>, <code>Stderr</code></td></tr>
    <tr><td><code>strconv</code></td><td><code>strconv</code></td><td><code>Atoi</code>, <code>Atof</code>, <code>Itoa</code>, <code>Ftoa</code></td></tr>
    <tr><td><code>time</code></td><td><code>Time</code></td><td><code>Time</code>, <code>Duration</code>, <code>Timer</code></td></tr>
    <tr><td><code>math</code></td><td><code>math</code></td><td><code>Stats</code>, constants</td></tr>
    <tr><td><code>math/random</code></td><td><code>Random</code></td><td><code>Random</code>, <code>RandomState</code></td></tr>
    <tr><td><code>strings</code></td><td><code>strings</code></td><td><code>Builder</code></td></tr>
    <tr><td><code>meta</code></td><td><code>meta</code></td><td><code>Meta</code></td></tr>
    <tr><td><code>meta/reflection</code></td><td><code>reflection</code></td><td><code>ClassInfo</code>, <code>MethodInfo</code></td></tr>
    <tr><td><code>encoding/json</code></td><td><code>Json</code></td><td><code>Json</code></td></tr>
  </tbody>
</table>

Wren's CLI host had `io` File/Directory, `os` Process, `scheduler`, and
`timer` as optional CLI modules. Pigeon folded that work into the stdlib
above. There is no `Process` class. Command-line arguments are `os.args`.
There is no `Scheduler`. Fibers plus `time` are the story.

Walkthrough: [`example/stdlib/demo.pg`](https://github.com/StraylightRunMOO/pigeon/blob/master/example/stdlib/demo.pg).
Module notes: [`src/std/README.md`](https://github.com/StraylightRunMOO/pigeon/blob/master/src/std/README.md).

## Optional

* [meta](meta) — `Meta.eval`, compile from a string.
* [random](random) — WELL512, `import "random"`. Prefer `math/random`.
