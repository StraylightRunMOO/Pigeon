<p align="center">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/images/pigeon.svg">
  <source media="(prefers-color-scheme: light)" srcset=".github/images/pigeon-light.svg">
  <img src=".github/images/pigeon-light.svg" width="440" alt="Pigeon">
</picture>
</p>

# Pigeon

**Smalltalk in a C library.**

A class-based concurrent scripting language, forked from
[Wren](https://wren.io): one-pass compiler, stack VM, fibers in the
language. Same object model and bytecode taste. Then `fn`, methods
without empty `()`, a stdlib you can `import`, CMake, `pigeon.h`.
Version 0.5 is the first release that is done pretending otherwise.

## From Wren

The object model, the bytecode shape, and a lot of the taste are still
Wren's. Pigeon is the fork after we wanted a stdlib, a CMake build, and
syntax that did not require `Fn.new` to make a closure.

| | Wren 0.4 | Pigeon 0.5 |
|---|---|---|
| Closures | `Fn.new { \|a, b\| a + b }` | `fn (a, b) { a + b }` |
| Zero-arg methods | `obj.method()` | `obj.method` |
| Calling a function | `f.call()` | `f()` |
| `0` in boolean context | truthy | falsy |
| Host objects in source | — | `#123` via `objectNumberFn` |
| `+ - * /` and comparisons | always a method | Num opcodes, method fallback |
| Calls | lookup every time | monomorphic `CALL_*` cache |
| Stdlib | optional Random and Meta | `fs`, `io`, `os`, `time`, `math`, `json`, … |
| Build | Premake | CMake; Memento, Suspenders, swizz.h |
| C API | `wren.h` | `pigeon.h` |
| Scripts | `.wren` | `.pg` |

`this` and `super` inside closures in methods resolve correctly. Empty
lists and maps stay truthy. Compatibility shims are gone; embedders use
the Pigeon names.

```dart
System.print("Hello, world!")

class Pigeon {
  flyTo(city) {
    System.print("Flying to %(city)")
  }
}

var adjectives = Fiber.new {
  ["small", "clean", "fast"].each {|word| Fiber.yield(word) }
}

while (!adjectives.isDone) System.print(adjectives())
```

That is a complete program. `./build/bin/pigeon example/hello.pg` prints a
greeting and returns. There is no project file, no package manifest, and no
runtime to install besides the binary you just built.

The honest way to evaluate a language is the way you would evaluate a bird:
what it can do, what it costs to keep, and where it will not fly. Here are
the answers, in that order.

---

## What it does

- **A real object model.** [Classes](doc/site/classes.markdown) are how you
  build things. Fields are `_private`. Inheritance, `super`, operators as
  methods. Not a costume worn over a prototype chain.
- **Fibers, not threads.** Lightweight [coroutines](doc/site/concurrency.markdown)
  are how work gets scheduled. `Fiber.new`, `fiber()`, `yield`. They live in the
  language. OS threads are still your problem.
- **A compiler you can watch.** Lexer, parser, and bytecode in one pass. No
  AST to museum. Numeric `+ - * /` and comparisons get their own opcodes with
  a Num/Num fast path; everything else is a method call. Monomorphic inline
  cache on `CALL_*`.
- **A C API that stays small.** One `PigeonVM`, slots, handles, foreign
  classes. Create it, run code, free it. No process-global interpreter
  state. The header is [`pigeon.h`](src/include/pigeon.h).
- **A standard library with import paths.** `fs`, `io`, `os`, `time`, `math`,
  `math/random`, `strings`, `strconv`, `meta`, `meta/reflection`,
  `encoding/json`. Lowercase modules, PascalCase types. See the
  [table](#standard-library) below.

## What it costs

- **C11, CMake 3.15, and on Linux `liburing`.** Memento, Suspenders, and
  swizz.h are fetched by tag if they are not sitting in a sibling directory.
  There is no other required dependency.
- **A single-pass compiler.** It is fast to compile and honest about what it
  will not do. There is no optimizer, no type checker, no tracing JIT. What
  you write is close to what the VM runs.
- **NaN tagging by default.** Values are a tagged double. Turn it off with
  `-DPIGEON_NAN_TAGGING=OFF` if you are debugging the object representation
  or targeting something that dislikes the trick.
- **You own the process.** The VM does not daemonize, sandbox, or pretend to
  be an operating system. Embedders wire `writeFn`, `errorFn`, module loaders,
  and foreign methods. The CLI is a thin host around the same API.

## Where it will not fly

If the job is "the fastest possible dynamic language on this machine, JIT
warmed for years," that sky belongs to LuaJIT and friends. We are not here
to outfly the falcons at the loft door.

The case for Pigeon is different: you want a class-based language you can
*read, embed, and keep in-tree* — a scripting layer whose VM fits in a
lunch, whose fibers are the concurrency story, whose C API does not require
a theology degree. That is the trade-off, and we make it openly.

Version is 0.5. The embed ABI is the public API in `pigeon.h`. Treat it as
young. There is no package manager. Scripts are `.pg` files you point the
CLI at, or strings you hand to `pigeonInterpret`.

---

## Getting started

The language, the C API, and a WASM playground live at
[straylightrunmoo.github.io/Pigeon](https://straylightrunmoo.github.io/Pigeon/).
[The sandbox](https://straylightrunmoo.github.io/Pigeon/try/) runs in a tab.

### Requirements

- CMake ≥ 3.15 and a C11 compiler
- Linux, macOS, or Windows; Linux also wants `liburing` (`liburing-dev`)
- Optional sibling checkouts: `../memento`, `../suspenders.h`, `../swizz.h`.
  Absent those, CMake fetches
  [Memento](https://github.com/StraylightRunMOO/memento) `v3.1.1`,
  [suspenders.h](https://github.com/StraylightRunMOO/suspenders.h) `v1.2.2`,
  and [swizz.h](https://github.com/StraylightRunMOO/swizz.h) `v1.1.3`

### Build

```sh
git clone https://github.com/StraylightRunMOO/pigeon.git
cd pigeon
cmake -B build -DCMAKE_BUILD_TYPE=Release
cmake --build build -j$(nproc)
```

You get:

| Path | What it is |
|---|---|
| `build/lib/libpigeon.a` | static library |
| `build/lib/libpigeon.so` | shared library (Unix) |
| `build/bin/pigeon` | CLI: a REPL, or a file |
| `build/bin/pigeon_test` | language and API harness |

Then:

```sh
./build/bin/pigeon example/hello.pg
./build/bin/pigeon                    # REPL
python3 util/test.py                  # the suite
```

`example/hello.pg` prints `Hello, world!`. If you see that, the bird left
the loft. The REPL is for poking at the language. It is not an IDE.

Scripts use `.pg`. The runner looks for `pigeon_test` under `build/bin/` or
`build-rel/bin/`. If the binary is missing, you skipped the build.

A library-only tree:

```sh
cmake -B build -DCMAKE_BUILD_TYPE=Release -DBUILD_TESTS=OFF
cmake --build build -j$(nproc)
```

### Use it from CMake

```cmake
find_package(Pigeon REQUIRED)
target_link_libraries(my_app PRIVATE Pigeon::pigeon)
```

Or from a checkout, add the include path and link `libpigeon`.
[BUILD.md](BUILD.md) has the knobs, install layout, and Windows generators.

---

## The language in five minutes

Classes, methods, and fields:

```dart
class Bird {
  construct new(name) {
    _name = name
  }

  name { _name }

  speak() {
    System.print("%(_name) coos")
  }
}

class Homing is Bird {
  speak() {
    System.print("%(name) finds its way home")
  }
}

Homing.new("Ada").speak
```

Functions, sugar, and truth:

```dart
var add = fn (a, b) { a + b }
var answer = fn { 42 }

System.print(add(2, 3))        // 5
System.print(answer())         // 42
System.print(0 || "loft")      // loft — 0 is falsy
```

Fibers:

```dart
var n = Fiber.new {
  Fiber.yield(1)
  Fiber.yield(2)
}
System.print(n())   // 1
System.print(n())   // 2
```

Modules:

```dart
import "fs" for File
import "encoding/json" for Json

File.write("out.json", Json.encode({"ok": true}))
```

The rest of the grammar lives under [`doc/site/`](doc/site/syntax.markdown).
[Syntax](doc/site/syntax.markdown), [values](doc/site/values.markdown),
[control flow](doc/site/control-flow.markdown),
[functions](doc/site/functions.markdown),
[errors](doc/site/error-handling.markdown),
[modularity](doc/site/modularity.markdown).

---

## The C API in five minutes

One VM. Configure it, create it, interpret, free it.

```c
#include "pigeon.h"
#include <stdio.h>

static void writeFn(PigeonVM* vm, const char* text) {
  (void)vm;
  fputs(text, stdout);
}

static void errorFn(PigeonVM* vm, PigeonErrorType type,
                    const char* module, int line, const char* msg) {
  (void)vm;
  if (type == PIGEON_ERROR_COMPILE) {
    fprintf(stderr, "[%s line %d] %s\n", module, line, msg);
  } else if (type == PIGEON_ERROR_RUNTIME) {
    fprintf(stderr, "%s\n", msg);
  }
}

int main(void) {
  PigeonConfiguration config;
  pigeonInitConfiguration(&config);
  config.writeFn = writeFn;
  config.errorFn = errorFn;

  PigeonVM* vm = pigeonNewVM(&config);
  pigeonInterpret(vm, "main", "System.print(\"hi\")");
  pigeonFreeVM(vm);
  return 0;
}
```

Three things to know:

1. **Slots are the FFI.** Arguments and returns live in numbered slots.
   `pigeonGetSlotDouble`, `pigeonSetSlotString`, lists, maps, foreign bytes.
   Handles keep heap objects alive across calls.
2. **Foreign classes are C structs the GC can see.** Provide `allocate` and
   optionally `finalize`. Finalizers must not touch the VM; it is in the
   middle of a collection.
3. **Modules are host policy.** `loadModuleFn` and `resolveModuleFn` decide
   what an import string means. Leave them NULL and you get the built-in
   optional modules and the stdlib. Relative imports are yours to invent.

A slightly less tiny host is [`example/embedding/main.c`](example/embedding/main.c).
The pages under [`doc/site/embedding/`](doc/site/embedding/) walk slots,
handles, foreign data, and calling in both directions. Comments in
`pigeon.h` beat a tour of the VM if you only need to embed.

---

## Standard library

Go-style modules: lowercase import paths, PascalCase types. Bare names
(`"fs"`, not `"pigeon/fs"`).

| Import | Default export | Types / values |
|---|---|---|
| `io` | `io` | `Reader`, `Writer`, `Pipe` |
| `fs` | `fs` | `File` |
| `os` | `os` | `Stdin`, `Stdout`, `Stderr` |
| `strconv` | `strconv` | `Atoi`, `Atof`, `Itoa`, `Ftoa` |
| `time` | `Time` | `Time`, `Duration`, `Timer` |
| `math` | `math` | `Stats`, constants |
| `math/random` | `Random` | `Random`, `RandomState` |
| `strings` | `strings` | `Builder` |
| `meta` | `meta` | `Meta` |
| `meta/reflection` | `reflection` | `ClassInfo`, `MethodInfo` |
| `encoding/json` | `Json` | `Json` |

`import "random"` is the older WELL512 module, still there for the existing
tests. New code wants `math/random`.

A walkthrough that touches several of these is
[`example/stdlib/demo.pg`](example/stdlib/demo.pg). Module docs:
[`src/std/README.md`](src/std/README.md).

---

## How execution works

Source goes through one pass: tokens, bytecode, done. The result is a
closure the stack VM runs. From there:

1. **Dispatch.** Computed gotos where the compiler allows them. Numeric
   infix ops stay on a fast path when both sides are `Num`; otherwise they
   fall back to `+(_)`, `*(_)`, and friends.
2. **Calls.** `CALL_*` carries a monomorphic cache. Same class as last time,
   skip the lookup. Different class, pay for the miss and remember.
3. **Values.** NaN-tagged doubles by default. Heap objects inherit from
   `Obj`. Maps hash with a per-VM seed. The GC is mark-sweep; you can stress
   it until it cries (`PIGEON_DEBUG_GC_STRESS`).
4. **Fibers.** Each fiber is a stack and a saved instruction pointer.
   Suspenders is the host coroutine library underneath; Pigeon fibers are
   the language-level ones. Do not confuse the two at 2 a.m.

There is no second compiler. What you want to know about an opcode is in
[`src/vm/pigeon_opcodes.h`](src/vm/pigeon_opcodes.h). Dump a function with
`PIGEON_DEBUG_DUMP_COMPILED_CODE`; trace one with
`PIGEON_DEBUG_TRACE_INSTRUCTIONS`.

Homing times — method-call, DeltaBlue, binary trees, fib, against current
Wren — live in
[`doc/site/performance.markdown`](doc/site/performance.markdown).
That sheet is 2026-12-27 on ARM Cortex-A78AE / Clang 22 `-O2`.

```sh
./util/setup_wren.sh
python3 util/compare_vms.py --markdown /tmp/vm-bench/vm.md
```

`util/benchmark.py` still runs the in-tree Lua / Python / Ruby copies
against `bin/pigeon_test` without cloning Wren.

---

## Build options

| Option | Default | Effect |
|---|---|---|
| `BUILD_TESTS` | `ON` | Build `pigeon_test` |
| `BUILD_SHARED_LIBS` | `OFF` | Shared library instead of static as the `pigeon` target |
| `PIGEON_NAN_TAGGING` | `ON` | NaN-tagged `Value` |
| `PIGEON_MEMENTO_SOURCE` | *(empty)* | Local Memento tree |
| `PIGEON_SUSPENDERS_SOURCE` | *(empty)* | Local suspenders.h tree |
| `PIGEON_SWIZZ_SOURCE` | *(empty)* | Local swizz.h tree |

Header knobs in `pigeon_common.h`: `PIGEON_OPT_RANDOM`, `PIGEON_OPT_STDLIB`,
`PIGEON_OPT_META`, `PIGEON_COMPUTED_GOTO`, and the debug traces. Those are
compile-time, not CMake cache entries.

---

## Repository map

```
src/include/   pigeon.h, pigeon.hpp — public C / C++ API
src/vm/        compiler, core library, GC, interpreter
src/optional/  built-in Random (`import "random"`)
src/std/       fs, io, os, time, math, strings, meta, json, …
tools/         CLI / REPL
test/          language, core, api, stdlib, limit, regression
example/       hello, embedding, stdlib demo, mandelbrot, skynet
doc/site/      language and embedding docs
util/          test runner, .pg → .pg.inc, docs, amalgamation
```

---

## License

Pigeon is MIT. See [LICENSE](LICENSE). Keep the notice with redistributed
copies; the code is more useful when nobody has to guess what they are
allowed to do with it. [AUTHORS](AUTHORS) is the roost roll.

Loft it.

## Acknowledgments

Pigeon is derived from [Wren](https://wren.io), originally by Robert Nystrom
and contributors. See [From Wren](#from-wren).
