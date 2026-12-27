# Try Pigeon implementation

This is the code to build the WebAssembly component used by the Pigeon site's Try page.

### How to build

- Install the Emscripten SDK from https://emscripten.org/.
- Make the emsdk available to your terminal/PATH, for example:
  - `source ~/dev/emsdk/emsdk_env.sh`
- Run `emmake make`.

This builds the JavaScript and WebAssembly files for the page.

### How does the page work?

The page is at `doc/site/try/template.html`.

It loads `pigeon_try.js`, which loads `pigeon_try.wasm`. The page uses the
Emscripten API to call the `pigeon_compile` C function found in `main.try.c`,
and hooks up `printf` logging to the console for display.

### Notes

- The binaries land in `bin/pigeon_try.wasm` and `bin/pigeon_try.js` when building.
- The default HTML output from Emscripten is not used; `doc/site/try/template.html` is.
- The `pigeon_try.js` and `pigeon_try.wasm` files are copied to `doc/site/static`.
- The make project is a modified version of `projects/make`.
- The code relies on code in `test/`.
