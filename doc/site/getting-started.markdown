^title Getting Started

## Trying out the language

 * **In your browser.** Try Pigeon [right here](./try/).
 * **On your computer.** Build the [Pigeon CLI](cli) to run scripts and use the
   standard library.
 * **Embedded in your code.** Build the VM as a library and read the
   [embedding guide](embedding).

Once you have somewhere to explore, [learn the language](syntax.html).

---

## Building Pigeon

Pigeon requires CMake 3.15 or later and a C11 compiler. Linux builds of the
standard library also require `liburing`.

<pre class="snippet" data-lang="bash">
cmake -B build -DCMAKE_BUILD_TYPE=Release
cmake --build build
</pre>

Build outputs are written below `build/`:

* **Static library:** `lib/libpigeon.a` (`pigeon.lib` on Windows).
* **Shared library:** `lib/libpigeon.so` on Linux, `lib/libpigeon.dylib` on
  macOS, or the platform-equivalent DLL on Windows.
* **CLI:** `bin/pigeon`.
* **Test harness:** `bin/pigeon_test`.

Run a script or start the interactive interpreter:

<pre class="snippet" data-lang="bash">
./build/bin/pigeon example/hello.pg
./build/bin/pigeon
</pre>

Run the test suite with:

<pre class="snippet" data-lang="bash">
python3 util/test.py
</pre>

## Embed the VM

The Pigeon Virtual Machine executes Pigeon source code and is designed to be
[embedded](embedding) in a larger host application. Link against the static or
shared library, add `src/include` to your include path, and include `pigeon.h`.
CMake consumers can use `find_package(Pigeon)` and link to `Pigeon::pigeon`.

You can also compile the VM sources from `src/vm` directly into your application.
For an amalgamated source build, generate `build/pigeon.c`:

<pre class="snippet" data-lang="bash">
python3 util/generate_amalgamation.py > build/pigeon.c
</pre>

See [BUILD.md](../../BUILD.md) for build options, installation, and platform
notes.
