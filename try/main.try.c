// Browser sandbox host for the docs Try page.
// Compiles with Emscripten to pigeon_try.js / pigeon_try.wasm.
// The VM loads stdlib itself when loadModuleFn is NULL; this file only
// wires write/error and default/wildcard export resolvers.

#include "pigeon.h"

#include <stdio.h>

#ifdef __EMSCRIPTEN__
#include <emscripten.h>
#else
#define EMSCRIPTEN_KEEPALIVE
#endif

const char*  pigeonStdlibGetDefaultExport(const char* name);
const char** pigeonStdlibGetExports(const char* name);

static void writeFn(PigeonVM* vm, const char* text)
{
  (void)vm;
  fputs(text, stdout);
  fflush(stdout);
}

static void errorFn(PigeonVM* vm, PigeonErrorType errorType,
                    const char* module, const int line,
                    const char* msg)
{
  (void)vm;
  switch (errorType)
  {
    case PIGEON_ERROR_COMPILE:
      fprintf(stderr, "[%s line %d] Error: %s\n", module, line, msg);
      break;
    case PIGEON_ERROR_STACK_TRACE:
      fprintf(stderr, "[%s line %d] in %s\n", module, line, msg);
      break;
    case PIGEON_ERROR_RUNTIME:
      fprintf(stderr, "[Runtime Error] %s\n", msg);
      break;
  }
  fflush(stderr);
}

static const char* resolveDefaultExport(PigeonVM* vm, const char* name)
{
  (void)vm;
  return pigeonStdlibGetDefaultExport(name);
}

static const char** resolveExports(PigeonVM* vm, const char* name)
{
  (void)vm;
  return pigeonStdlibGetExports(name);
}

static PigeonVM* newSandboxVM(void)
{
  PigeonConfiguration config;
  pigeonInitConfiguration(&config);
  config.writeFn = writeFn;
  config.errorFn = errorFn;
  config.resolveDefaultExportFn = resolveDefaultExport;
  config.resolveExportsFn = resolveExports;
  // Browser tab, not a server. Grow from here via ALLOW_MEMORY_GROWTH.
  config.initialHeapSize = 2 * 1024 * 1024;
  config.minHeapSize = 512 * 1024;
  return pigeonNewVM(&config);
}

EMSCRIPTEN_KEEPALIVE
int pigeon_compile(const char* input)
{
  PigeonVM* vm = newSandboxVM();
  PigeonInterpretResult result = pigeonInterpret(vm, "try", input);
  pigeonFreeVM(vm);
  return (int)result;
}

int main(void)
{
  return 0;
}
