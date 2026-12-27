^title Getting Started

Three doors. Pick one.

 * **Browser.** The [playground](./try/) compiles in WASM. No install, no
   excuses.
 * **Machine.** Build the [CLI](cli). Run `.pg` files. Import the stdlib.
 * **Host.** Link `libpigeon`, include `pigeon.h`, read the
   [embedding guide](embedding).

Then [learn the language](syntax.html). It is not large.

---

## Build

CMake 3.15+, a C11 compiler. Linux also wants `liburing` (`liburing-dev`).

<pre class="snippet" data-lang="bash">
git clone https://github.com/StraylightRunMOO/pigeon.git
cd pigeon
cmake -B build -DCMAKE_BUILD_TYPE=Release
cmake --build build -j$(nproc)
</pre>

What falls out of `build/`:

* **Static library:** `lib/libpigeon.a` (`pigeon.lib` on Windows).
* **Shared library:** `lib/libpigeon.so`, `.dylib`, or the local DLL dialect.
* **CLI:** `bin/pigeon`.
* **Test harness:** `bin/pigeon_test`.

Run a script or sit down at the REPL:

<pre class="snippet" data-lang="bash">
./build/bin/pigeon example/hello.pg
./build/bin/pigeon
</pre>

If `example/hello.pg` prints `Hello, world!`, the bird left the loft.

The suite:

<pre class="snippet" data-lang="bash">
python3 util/test.py
</pre>

The runner looks for `pigeon_test` under `build/bin/` or `build-rel/bin/`.
Missing binary means you skipped the build.

Library-only tree:

<pre class="snippet" data-lang="bash">
cmake -B build -DCMAKE_BUILD_TYPE=Release -DBUILD_TESTS=OFF
cmake --build build -j$(nproc)
</pre>

Wren used Premake. We don't.

## Embed the VM

Link the static or shared library, put `src/include` on the include path,
`#include "pigeon.h"`. CMake consumers:

<pre class="snippet" data-lang="cmake">
find_package(Pigeon REQUIRED)
target_link_libraries(my_app PRIVATE Pigeon::pigeon)
</pre>

Or compile `src/vm` into the host. For one file to throw at the compiler:

<pre class="snippet" data-lang="bash">
python3 util/generate_amalgamation.py > build/pigeon.c
</pre>

[BUILD.md](https://github.com/StraylightRunMOO/pigeon/blob/master/BUILD.md)
has the knobs, the install layout, and the Windows generators. The
[embedding guide](embedding) is the rest of the tour.
