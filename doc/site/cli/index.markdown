^title Pigeon CLI

---

## What is it?

The **Pigeon Command-Line Interface** runs Pigeon files and provides an
interactive REPL. It is built from this repository as the `pigeon` executable
and links against `libpigeon`.

The CLI includes the Pigeon standard library, with modules for files, operating
system facilities, time, strings, math, and other scripting tasks. On Linux,
the standard library's asynchronous I/O support uses `liburing`.

## Building and running

<pre class="snippet" data-lang="bash">
cmake -B build
cmake --build build --target pigeon_cli
./build/bin/pigeon script.pg
</pre>

Run `./build/bin/pigeon` without a file to start the REPL. See [usage](usage.html)
for examples and the [module reference](modules) for library documentation.
