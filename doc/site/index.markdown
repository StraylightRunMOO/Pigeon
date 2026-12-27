^title

## Pigeon is a small, fast, class-based concurrent scripting language

---

Think Smalltalk in a Lua-sized package with a dash of Erlang and a familiar,
modern [syntax][].

<pre class="snippet">
System.print("Hello, world!")

class Pigeon {
  flyTo(city) {
    System.print("Flying to %(city)")
  }
}

var adjectives = Fiber.new {
  ["small", "clean", "fast"].each {|word| Fiber.yield(word) }
}

while (!adjectives.isDone) System.print(adjectives.call())
</pre>

 * **Pigeon is small.** The VM is a compact, readable C11 bytecode interpreter.
 * **Pigeon is fast.** A single-pass compiler, NaN-tagged values, numeric
   opcodes, and a monomorphic call cache help it [compete with other dynamic
   languages][perf].
 * **Pigeon is class-based.** [Classes][] are at the center of the object model.
 * **Pigeon is concurrent.** Lightweight [fibers][] are core to execution.
 * **Pigeon is embeddable.** The [C API][embedding] is exposed by `pigeon.h`,
   with static and shared library builds and a C++ wrapper.

---

Try it [in your browser][browser], [get started][started], or
[get involved][contribute].

[syntax]: syntax.html
[perf]: performance.html
[classes]: classes.html
[fibers]: concurrency.html
[embedding]: embedding
[started]: getting-started.html
[browser]: try
[contribute]: contributing.html
