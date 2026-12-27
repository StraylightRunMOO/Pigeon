## Pigeon is a small, fast, class-based concurrent scripting language

Pigeon is a small, fast, class-based concurrent scripting language — think
Smalltalk in a Lua-sized package, with fibers for concurrency and a familiar,
modern [syntax][syntax]. The public name, C API, and CLI are Pigeon 0.5.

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

 *  **Pigeon is small.** The VM is a compact, readable C11 bytecode interpreter.
 *  **Pigeon is fast.** A single-pass compiler, NaN-tagged values, numeric
    opcodes, and a monomorphic call cache keep it competitive with other
    dynamic languages.
 *  **Pigeon is class-based.** [Classes][] sit at the center of the object model.
 *  **Pigeon is concurrent.** Lightweight [fibers][] are core to execution.
 *  **Pigeon is a scripting language.** Embed it with [pigeon.h][embedding].

See [LICENSE](LICENSE) and [AUTHORS](AUTHORS) for copyright and contributors.

## Quick Start

### Building

CMake 3.15+, a C11 compiler, and (on Linux) `liburing`.

```bash
cmake -B build -DCMAKE_BUILD_TYPE=Release
cmake --build build -j$(nproc)
```

This creates:
- `build/lib/libpigeon.a` — static library
- `build/lib/libpigeon.so` — shared library (Unix)
- `build/bin/pigeon` — CLI (REPL, or run a file)
- `build/bin/pigeon_test` — language / API test harness

See [BUILD.md](BUILD.md) for options (`PIGEON_NAN_TAGGING`, sibling Memento /
Suspenders trees, etc.).

### Running

```bash
# Interactive REPL
./build/bin/pigeon

# Run a source file
./build/bin/pigeon example/hello.pg

# Version
./build/bin/pigeon --version
```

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

### Testing

```bash
python3 util/test.py
python3 util/test.py language
python3 util/test.py core
```

[syntax]: doc/site/syntax.markdown
[classes]: doc/site/classes.markdown
[fibers]: doc/site/concurrency.markdown
[embedding]: doc/site/embedding/
