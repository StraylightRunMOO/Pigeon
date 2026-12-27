// For more details, see doc/site/embedding/.

#include <stdio.h>
#include "pigeon.h"

static void writeFn(PigeonVM* vm, const char* text)
{
  printf("%s", text);
}

void errorFn(PigeonVM* vm, PigeonErrorType errorType,
             const char* module, const int line,
             const char* msg)
{
  switch (errorType)
  {
    case PIGEON_ERROR_COMPILE:
    {
      printf("[%s line %d] [Error] %s\n", module, line, msg);
    } break;
    case PIGEON_ERROR_STACK_TRACE:
    {
      printf("[%s line %d] in %s\n", module, line, msg);
    } break;
    case PIGEON_ERROR_RUNTIME:
    {
      printf("[Runtime Error] %s\n", msg);
    } break;
  }
}

int main()
{

  PigeonConfiguration config;
  pigeonInitConfiguration(&config);
    config.writeFn = &writeFn;
    config.errorFn = &errorFn;
  PigeonVM* vm = pigeonNewVM(&config);

  const char* module = "main";
  const char* script = "System.print(\"I am running in a VM!\")";

  PigeonInterpretResult result = pigeonInterpret(vm, module, script);

  switch (result)
  {
    case PIGEON_RESULT_COMPILE_ERROR:
      { printf("Compile Error!\n"); } break;
    case PIGEON_RESULT_RUNTIME_ERROR:
      { printf("Runtime Error!\n"); } break;
    case PIGEON_RESULT_SUCCESS:
      { printf("Success!\n"); } break;
  }

  pigeonFreeVM(vm);

}