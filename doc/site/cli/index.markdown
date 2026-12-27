^title Pigeon CLI

The binary is `pigeon`. REPL if you give it nothing. Script runner if you
give it a `.pg` file. It links `libpigeon` and registers the stdlib.

Wren shipped `wren_cli` with its own `io` / `os` / `scheduler` / `timer`
modules. Pigeon ships one CLI and the importable stdlib: `fs`, `io`, `os`,
`time`, `math`, `encoding/json`, and friends. Linux async I/O uses
`liburing`. A naked embedded VM does not get those modules unless the host
registers them.

## Build and run

<pre class="snippet" data-lang="bash">
cmake -B build
cmake --build build --target pigeon_cli
./build/bin/pigeon script.pg
./build/bin/pigeon
</pre>

[Usage](usage.html) is short. [Modules](../modules) is the library.
