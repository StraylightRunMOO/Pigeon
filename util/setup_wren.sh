#!/usr/bin/env bash
# Clone current Wren and build Release Pigeon + wren_test for util/compare_vms.py.
#
# Wren's stock Linux makefile passes -m64, which is x86-only. This script
# strips that flag so the 64-bit release config builds on aarch64 too.
set -euo pipefail

HERE="$(cd "$(dirname "$0")" && pwd)"
PIGEON_SRC="${PIGEON_SRC:-$(cd "$HERE/.." && pwd)}"
ROOT="${VM_BENCH_ROOT:-/tmp/vm-bench}"
if [[ -z "${CC:-}" ]]; then
  if command -v clang-22 >/dev/null 2>&1; then
    CC=clang-22
  else
    CC=clang
  fi
fi
CFLAGS_RELEASE="${CFLAGS_RELEASE:--O2 -DNDEBUG}"
JOBS="${JOBS:-$(nproc)}"

mkdir -p "$ROOT"

if [[ ! -d "$ROOT/wren/.git" ]]; then
  git clone --depth 1 https://github.com/wren-lang/wren.git "$ROOT/wren"
fi
# Drop the x86-only -m64 so release_64bit links on aarch64.
sed -i 's/ -m64 / /g; s/-m64 //g' "$ROOT/wren/projects/make/"*.make
make -C "$ROOT/wren/projects/make" config=release_64bit CC="$CC" wren_test -j"$JOBS"

cmake -B "$ROOT/pigeon-rel" -S "$PIGEON_SRC" \
  -DCMAKE_BUILD_TYPE=Release \
  -DCMAKE_C_COMPILER="$CC" \
  -DCMAKE_C_FLAGS_RELEASE="$CFLAGS_RELEASE"
cmake --build "$ROOT/pigeon-rel" -j"$JOBS"

echo
echo "pigeon_test: $ROOT/pigeon-rel/bin/pigeon_test"
echo "wren_test:   $ROOT/wren/bin/wren_test"
echo "wren HEAD:   $(git -C "$ROOT/wren" rev-parse HEAD)"
echo "pigeon HEAD: $(git -C "$PIGEON_SRC" rev-parse HEAD)"
