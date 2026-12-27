^title

## Smalltalk in a C library

---

A class-based concurrent scripting language, forked from [Wren][]. Same object
model. Same bytecode taste. Then `fn`, methods without empty `()`, a stdlib
you can `import`, CMake, `pigeon.h`. Version 0.5 is the first release that
stopped pretending otherwise.

[wren]: https://wren.io

### From Wren

<table class="from-wren">
  <tbody>
    <tr>
      <th></th>
      <th>Wren 0.4</th>
      <th>Pigeon 0.5</th>
    </tr>
    <tr>
      <td>Closures</td>
      <td><code>Fn.new { |a, b| a + b }</code></td>
      <td><code>fn (a, b) { a + b }</code></td>
    </tr>
    <tr>
      <td>Zero-arg methods</td>
      <td><code>obj.method()</code></td>
      <td><code>obj.method</code></td>
    </tr>
    <tr>
      <td>Calling a function</td>
      <td><code>f.call()</code></td>
      <td><code>f()</code></td>
    </tr>
    <tr>
      <td><code>0</code> in boolean context</td>
      <td>truthy</td>
      <td>falsy</td>
    </tr>
    <tr>
      <td>Host objects in source</td>
      <td>—</td>
      <td><code>#123</code> via <code>objectNumberFn</code></td>
    </tr>
    <tr>
      <td><code>+ - * /</code> and comparisons</td>
      <td>always a method</td>
      <td>Num opcodes, method fallback</td>
    </tr>
    <tr>
      <td>Calls</td>
      <td>lookup every time</td>
      <td>monomorphic <code>CALL_*</code> cache</td>
    </tr>
    <tr>
      <td>Stdlib</td>
      <td>optional Random and Meta</td>
      <td><code>fs</code>, <code>io</code>, <code>os</code>, <code>time</code>, <code>math</code>, <code>json</code>, …</td>
    </tr>
    <tr>
      <td>Build</td>
      <td>Premake</td>
      <td>CMake; Memento, Suspenders, swizz.h</td>
    </tr>
    <tr>
      <td>C API</td>
      <td><code>wren.h</code></td>
      <td><code>pigeon.h</code></td>
    </tr>
    <tr>
      <td>Scripts</td>
      <td><code>.wren</code></td>
      <td><code>.pg</code></td>
    </tr>
  </tbody>
</table>

`this` and `super` inside closures in methods resolve correctly. Empty lists
and maps stay truthy. Compatibility shims are gone.

<pre class="snippet">
System.print("Hello, world!")

class Pigeon {
  flyTo(city) {
    System.print("Flying to %(city)")
  }
}

var add = fn (a, b) { a + b }
System.print(add(2, 3))

var adjectives = Fiber.new {
  ["small", "clean", "fast"].each {|word| Fiber.yield(word) }
}

while (!adjectives.isDone) System.print(adjectives.call())
</pre>

That is a complete program. Point the CLI at a `.pg` file and it runs. No
project file. No package manifest. No runtime to install besides the binary
you just built.

 * **Pigeon is small.** Compact C11 bytecode VM. You can read it.
 * **Pigeon is fast.** Single-pass compiler, NaN-tagged values, numeric
   opcodes, monomorphic call cache. Enough to [race the usual suspects][perf].
 * **Pigeon is class-based.** [Classes][] are the object model, not a costume.
 * **Pigeon is concurrent.** Lightweight [fibers][] live in the language.
 * **Pigeon is embeddable.** The [C API][embedding] is `pigeon.h`. Static
   library, shared library, C++ wrapper.

---

Try it [in the browser][browser], [build it][started], or
[send a patch][contribute].

[syntax]: syntax.html
[perf]: performance.html
[classes]: classes.html
[fibers]: concurrency.html
[embedding]: embedding
[started]: getting-started.html
[browser]: try
[contribute]: contributing.html
