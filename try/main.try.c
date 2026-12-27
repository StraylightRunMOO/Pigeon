#include "../test/test.h"

#include <stdio.h>
#include <string.h>

static PigeonVM* vm = NULL;

// This is a simple program that exposes Pigeon to the browser
// Try page and runs scripts.

static PigeonVM* initVM()
{
  PigeonConfiguration config;
  pigeonInitConfiguration(&config);

  config.resolveModuleFn = resolveModule;
  config.loadModuleFn = readModule;
  config.writeFn = vm_write;
  config.errorFn = reportError;

  // Might be a more reasonable value, 
  // but since this is simple, keep it simple.
  config.initialHeapSize = 1024 * 1024 * 100;
  return pigeonNewVM(&config);
}

//The endpoint we call from the browser
int pigeon_compile(const char* input) {
  PigeonVM* vm = initVM();
  PigeonInterpretResult result = pigeonInterpret(vm, "compile", input);
  pigeonFreeVM(vm);
  return (int)result;
}

//Main not used, but required. We call pigeon_compile directly.
int main(int argc, const char* argv[]) {
  return 0;
}

