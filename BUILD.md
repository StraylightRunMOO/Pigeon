# Building Pigeon with CMake

Pigeon uses CMake as its build system for cross-platform compilation.

## Quick Start

```bash
# Configure the build
cmake -B build

# Build the project
cmake --build build

# Run a file / start the REPL
./build/bin/pigeon example/hello.pg

# Language test harness
./build/bin/pigeon_test
```

## Dependencies

Header-only libraries, fetched by tag when no sibling tree is present:

| Library | Tag | Override |
|---|---|---|
| [Memento](https://github.com/StraylightRunMOO/memento) | `v3.1.1` | `-DPIGEON_MEMENTO_SOURCE=` |
| [suspenders.h](https://github.com/StraylightRunMOO/suspenders.h) | `v1.2.2` | `-DPIGEON_SUSPENDERS_SOURCE=` |
| [swizz.h](https://github.com/StraylightRunMOO/swizz.h) | `v1.1.3` | `-DPIGEON_SWIZZ_SOURCE=` |

If `../memento`, `../suspenders.h`, or `../swizz.h` exist, CMake uses those instead of FetchContent.

Linux also needs `liburing` (`liburing-dev`).

## Build Targets

The CMake configuration generates the following targets:

- **pigeon** — static library (`lib/libpigeon.a`)
- **pigeon_shared** — shared library (`lib/libpigeon.so`)
- **pigeon_cli** — CLI (`bin/pigeon`)
- **pigeon_test** — test harness (`bin/pigeon_test`)
- **pigeon_try** — WASM playground (`bin/pigeon_try.js`, Emscripten only)

`find_package(Pigeon)` exports `Pigeon::pigeon`.

## Build Options

You can customize the build with these CMake options:

### BUILD_TESTS
Build the test executable (default: ON)

```bash
cmake -B build -DBUILD_TESTS=OFF
```

### PIGEON_NAN_TAGGING
Enable NaN tagging optimization for performance (default: ON)

```bash
# Disable NaN tagging
cmake -B build -DPIGEON_NAN_TAGGING=OFF
```

### CMAKE_BUILD_TYPE
Set the build configuration (Release or Debug)

```bash
# Release build (optimized)
cmake -B build -DCMAKE_BUILD_TYPE=Release

# Debug build (with symbols)
cmake -B build -DCMAKE_BUILD_TYPE=Debug
```

## Platform-Specific Builds

### Linux/macOS
```bash
cmake -B build -DCMAKE_BUILD_TYPE=Release
cmake --build build -j$(nproc)
```

### Windows (Visual Studio)
```bash
cmake -B build -G "Visual Studio 17 2022"
cmake --build build --config Release
```

### Windows (MinGW)
```bash
cmake -B build -G "MinGW Makefiles"
cmake --build build
```

### WebAssembly (docs playground)

The Try page runs the VM in the browser. Emscripten (`emcc` / `emcmake`)
skips `liburing`, the shared library, tests, and the CLI, and builds
`pigeon_try`:

```bash
source /path/to/emsdk_env.sh
emcmake cmake -B build-wasm -DCMAKE_BUILD_TYPE=Release
cmake --build build-wasm -j$(nproc)
python3 util/generate_docs.py
```

Outputs land in `build-wasm/bin/` and are copied to `doc/site/static/` as
`pigeon_try.js` and `pigeon_try.wasm`. The docs chrome is Preact + JSS in
`doc/web/`; `generate_docs.py` runs esbuild, then writes HTML to `build/docs`.
Details: `try/readme.md`.

The public site is
[straylightrunmoo.github.io/Pigeon](https://straylightrunmoo.github.io/Pigeon/).
GitHub Actions generates `build/docs` and deploys Pages on push to `master`.

## Installation

Install Pigeon to your system:

```bash
# Configure with install prefix
cmake -B build -DCMAKE_INSTALL_PREFIX=/usr/local

# Build
cmake --build build

# Install (may require sudo)
sudo cmake --install build
```

This installs:
- Headers to `<prefix>/include/`
- Libraries to `<prefix>/lib/`
- CMake config files to `<prefix>/lib/cmake/Pigeon/`

## Using Pigeon in Your CMake Project

After installation, you can use Pigeon in your CMake project:

```cmake
find_package(Pigeon REQUIRED)

add_executable(my_app main.c)
target_link_libraries(my_app PRIVATE Pigeon::pigeon)
```

## Advanced Options

### 32-bit Build
```bash
cmake -B build -DCMAKE_C_FLAGS="-m32"
```

### Custom Compiler
```bash
cmake -B build -DCMAKE_C_COMPILER=clang
```

### Parallel Build
```bash
cmake --build build -j8  # Use 8 cores
```

### Clean Build
```bash
rm -rf build
cmake -B build
cmake --build build
```

## Migrating from Old Build System

The old Premake5/Make-based build system has been replaced with CMake. Key differences:

| Old System | CMake Equivalent |
|------------|------------------|
| `premake5 gmake2 && make` | `cmake -B build && cmake --build build` |
| `projects/make/` | `build/` |
| `lib/` output | `build/lib/` |
| `bin/` output | `build/bin/` |

## Troubleshooting

### "CMake not found"
Install CMake 3.15 or later from your package manager or [cmake.org](https://cmake.org/download/)

### Build failures
Clean the build directory and try again:
```bash
rm -rf build
cmake -B build
cmake --build build
```

### Missing math library (Unix)
This is handled automatically by CMake on Unix-like systems.
