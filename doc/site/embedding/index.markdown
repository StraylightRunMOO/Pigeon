^title Embedding

Pigeon is a C library that runs scripts. The embedding API is half the
product. `pigeon.h`, not `wren.h`. Compatibility shims are gone.

Four constraints, in this order:

1. **Pigeon is dynamically typed. C is not.** Values cross the border through
   slots. No variant type for you to invent.
2. **Pigeon has a GC. C does not.** Handles keep objects alive. Do not hold
   a raw pointer to a heap object and hope.
3. **It has to be fast.** This is the bottom of the stack. There is no
   lower API to optimize against.
4. **It should not be miserable.** Last because it is the softest.

If you know [Lua's C API][lua], you will not get lost.

[lua]: https://www.lua.org/pil/24.html

Inside the VM, method calls are checked and fibers can catch errors. On
this side of `pigeon.h`, the host is C. Debug builds assert. Release
builds trust you. Take care. You get speed back.

## Including Pigeon

1. **Link the library.** CMake writes `build/lib`. Installed packages
   export `Pigeon::pigeon`.
2. **Compile `src/vm` into the host.** C11. Linux stdlib wants `liburing`.

[build]: ../getting-started.html

<pre class="snippet" data-lang="c">
#include "pigeon.h"
</pre>

C++ hosts can include `pigeon.hpp`. Unix may need `libm`.

## Creating a VM

<pre class="snippet" data-lang="c">
PigeonConfiguration config;
pigeonInitConfiguration(&config);
config.writeFn = writeFn;
config.errorFn = errorFn;
PigeonVM* vm = pigeonNewVM(&config);
</pre>

Always call `pigeonInitConfiguration` first. New fields appear. Uninitialized
function pointers are how you get to enjoy a random crash.

No global interpreter state. Multiple VMs are fine, including on different
threads, as long as you do not share one VM across threads.

`writeFn` is what `System.print` talks to. It does not add a newline.

## Running code

<pre class="snippet" data-lang="c">
PigeonInterpretResult result = pigeonInterpret(
    vm,
    "my_module",
    "System.print(\"I am running in a VM!\")");
</pre>

Compile, then run on a new [fiber][]. `PIGEON_RESULT_COMPILE_ERROR` if the
source is junk. `PIGEON_RESULT_RUNTIME_ERROR` if a fiber blows up and
nobody `try`s it. `PIGEON_RESULT_SUCCESS` otherwise.

[fiber]: ../concurrency.html

All `pigeonInterpret` calls share a main module, like a REPL session.
Top-level names stick around.

## Shutting down

<pre class="snippet" data-lang="c">
pigeonFreeVM(vm);
</pre>

Live [handles][handle] at free time make the VM yell. That is a leak
detector. Listen to it.

## A complete example

Also in `example/embedding/main.c`.

<pre class="snippet" data-lang="c">
#include &lt;stdio.h&gt;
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

  switch (result) {
    case PIGEON_RESULT_COMPILE_ERROR:
      { printf("Compile Error!\n"); } break;
    case PIGEON_RESULT_RUNTIME_ERROR:
      { printf("Runtime Error!\n"); } break;
    case PIGEON_RESULT_SUCCESS:
      { printf("Success!\n"); } break;
  }

  pigeonFreeVM(vm);
}
</pre>

[handle]: slots-and-handles.html#handles

Next: slots, handles, calling both directions, foreign bytes,
[configuring the VM](configuring-the-vm.html) — including `objectNumberFn`
for `#123` and the default-export callbacks.

<a class="right" href="slots-and-handles.html">Slots and Handles &rarr;</a>
