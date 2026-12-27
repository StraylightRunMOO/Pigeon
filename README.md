# Pigeon

Pigeon is a small, fast, class-based concurrent scripting language. Think
Smalltalk in a Lua-sized package: a one-pass compiler, a stack VM you can
read, fibers for concurrency, and syntax that does not need a committee.
The public name, the C API, and the CLI are Pigeon 0.5.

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

while (!adjectives.isDone) System.print(adjectives.call())
```

 *  **Small.** The VM is a compact C11 bytecode interpreter. Bring a lunch.
 *  **Fast.** Single-pass compiler, NaN-tagged values, numeric opcodes, and a
    monomorphic call cache. The usual tricks, applied where they earn rent.
 *  **Class-based.** [Classes][] are the object model, not a costume.
 *  **Concurrent.** Lightweight [fibers][] are how work gets scheduled. They
    live in the language.
 *  **A scripting language.** You embed it. The header is [pigeon.h][embedding].

## Quick start

### Building

CMake 3.15, a C11 compiler, and on Linux `liburing`. Sibling checkouts of
Memento, Suspenders, and swizz.h are used when they sit next door; otherwise
CMake fetches them.

```sh
cmake -B build -DCMAKE_BUILD_TYPE=Release
cmake --build build -j$(nproc)
```

You get:

- `build/lib/libpigeon.a` — static library
- `build/lib/libpigeon.so` — shared library (Unix)
- `build/bin/pigeon` — CLI: a REPL, or a file
- `build/bin/pigeon_test` — language and API harness

[BUILD.md](BUILD.md) has the knobs (`PIGEON_NAN_TAGGING`, local dep paths, and
the rest).

### Running

```sh
./build/bin/pigeon                    # REPL
./build/bin/pigeon example/hello.pg
./build/bin/pigeon --version
```

Scripts use `.pg`. The REPL is for poking at the language. It is not an IDE.

### Embedding

```c
#include "pigeon.h"

int main(void) {
  PigeonVM* vm = pigeonNewVM(NULL);
  pigeonInterpret(vm, "main", "System.print(\"hi\")");
  pigeonFreeVM(vm);
  return 0;
}
```

One VM, no process-global interpreter state. Create it, run code, free it.
The host still owns the process.

### Testing

```sh
python3 util/test.py
python3 util/test.py language
python3 util/test.py core
```

The runner looks for `pigeon_test` under `build/bin/` or `build-rel/bin/`.
If the binary is missing, you skipped the build.

## Where to look next

- [Syntax](doc/site/syntax.markdown)
- [Classes](doc/site/classes.markdown)
- [Concurrency](doc/site/concurrency.markdown)
- [Embedding](doc/site/embedding/)
- [BUILD.md](BUILD.md)
- [AUTHORS](AUTHORS)

The pages under `doc/site/` are the language docs. The headers are the C API.
Comments in `pigeon.h` beat a tour of the VM if you only need to embed.

## License

Pigeon is MIT. See [LICENSE](LICENSE). Keep the notice with redistributed
copies; the code is more useful when nobody has to guess what they are
allowed to do with it.

[syntax]: doc/site/syntax.markdown
[classes]: doc/site/classes.markdown
[fibers]: doc/site/concurrency.markdown
[embedding]: doc/site/embedding/
