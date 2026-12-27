# Try Pigeon

WebAssembly build of the VM for the docs playground at `doc/site/try/`.
Live: https://straylightrunmoo.github.io/Pigeon/try/

## Build

Emscripten 3+ (`emcc`, `emcmake`). Then:

```bash
source /path/to/emsdk_env.sh
emcmake cmake -B build-wasm -DCMAKE_BUILD_TYPE=Release
cmake --build build-wasm -j$(nproc)
```

That writes `build-wasm/bin/pigeon_try.js` and `pigeon_try.wasm`, and copies
both into `doc/site/static/` so `python3 util/generate_docs.py` ships them.

Linux `liburing` is skipped under Emscripten. Shared library, tests, and the
CLI are also skipped; the only extra target is `pigeon_try`.

## How the page works

`doc/site/try/template.html` loads `pigeon_try.js`, which fetches
`pigeon_try.wasm`. The page calls `pigeon_compile` in `main.try.c` through
Emscripten's `cwrap`. `System.print` lands in `Module.print`; compile and
runtime errors go through `Module.printErr`.

Each run constructs a fresh VM, so one snippet cannot leak into the next.
Stdlib modules load from the baked-in sources. `fs` / `os` talk to
Emscripten's stubs, not a real disk.

## Notes

- Host code lives in `main.try.c`. It does not pull in `test/`.
- Emscripten's default HTML shell is unused; the Try template is the page.
- A longer Go-style tour can grow from the lesson list in `doc/site/static/pigeon.js`.
