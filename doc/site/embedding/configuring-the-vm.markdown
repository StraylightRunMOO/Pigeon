^title Configuring the VM

One struct per VM. No globals. Call `pigeonInitConfiguration` first or a
new field will be garbage and you will debug it at 2 a.m.

The interesting fields:

<pre class="snippet" data-lang="c">
typedef struct
{
  PigeonReallocateFn reallocateFn;
  PigeonLoadModuleFn loadModuleFn;
  PigeonBindForeignMethodFn bindForeignMethodFn;
  PigeonBindForeignClassFn bindForeignClassFn;
  PigeonWriteFn writeFn;
  PigeonErrorFn errorFn;
  PigeonObjectNumberFn objectNumberFn;
  PigeonResolveDefaultExportFn resolveDefaultExportFn;
  PigeonResolveExportsFn resolveExportsFn;
  size_t initialHeapSize;
  size_t minHeapSize;
  int heapGrowthPercent;
} PigeonConfiguration;
</pre>

Most fields have useful defaults, which you can (and should) initialize by
calling:

<pre class="snippet" data-lang="c">
pigeonInitConfiguration(&configuration);
</pre>

Calling this ensures that your VM doesn't get uninitialized configuration when
new fields are added to PigeonConfiguration. Here is what each field does, roughly
categorized:

## Binding

The VM is isolated from the outside world. These callbacks let the VM request
access to imported code and foreign functionality.

### **`loadModuleFn`**

This is the callback Pigeon uses to load an imported module. The VM itself does
not know how to talk to the file system, so when an `import` statement is
executed, it relies on the host application to locate and read the source code
for a module.

The signature of this function is:

<pre class="snippet" data-lang="c">
PigeonLoadModuleResult loadModule(PigeonVM* vm, const char* name)
</pre>

When a module is imported, Pigeon calls this and passes in the module's name. The
host should return the source code for that module in a `PigeonLoadModuleResult` struct.

<pre class="snippet" data-lang="c">
PigeonLoadModuleResult myLoadModule(PigeonVM* vm, const char* name) {
  PigeonLoadModuleResult result = {0};
    result.source = getSourceForModule(name);
  return result;
}
</pre>

The module loader is only be called once for any given module name. Pigeon caches
the result internally so subsequent imports of the same module use the
previously loaded code.

If your host application isn't able to load a module with some name, it should
make sure the `source` value is `NULL` when returned. Pigeon will then report that as a runtime error.

If you don't use any `import` statements, you can leave the `loadModuleFn` field in
the configuration set to `NULL` (the default).

Additionally, the `PigeonLoadModuleResult` allows us to add a callback for when Pigeon is 
done with the `source`, so we can free the memory if needed.

<pre class="snippet" data-lang="c">

static void loadModuleComplete(PigeonVM* vm, 
                               const char* module,
                               PigeonLoadModuleResult result) 
{
  if(result.source) {
    //for example, if we used malloc to allocate
    //our source string, we use free to release it.
    free((void*)result.source);
  }
}

PigeonLoadModuleResult myLoadModule(PigeonVM* vm, const char* name) {
  PigeonLoadModuleResult result = {0};
    result.onComplete = loadModuleComplete;
    result.source = getSourceForModule(name);
  return result;
}
</pre>

### **`bindForeignMethodFn`**

The callback Pigeon uses to find a foreign method and bind it to a class. See
[this page][foreign method] for details. If your application defines no foreign
methods, you can leave this `NULL`.

[foreign method]: /embedding/calling-c-from-pigeon.html

### **`bindForeignClassFn`**

The callback Pigeon uses to find a foreign class and get its foreign methods. See
[this page][foreign class] for details. If your application defines no foreign
classes, you can leave this `NULL`.

[foreign class]: storing-c-data.html

### **`objectNumberFn`**

Wren did not have this. When the compiler sees `#123`, it calls:

<pre class="snippet" data-lang="c">
void objectNumber(PigeonVM* vm, int64_t value)
</pre>

Stuff the host object into slot 0. It is interned in the constant pool.
NULL callback, compile error. Use it to plant C objects in source without
a setter ritual.

### **`resolveDefaultExportFn`**

`import "math"` with no `for` clause. Wren loaded the module and bound
nothing. Pigeon asks the host which top-level name is the default export.

<pre class="snippet" data-lang="c">
const char* resolveDefaultExport(PigeonVM* vm, const char* name)
</pre>

Return `"math"` or `"File"` or whatever the module's default is. NULL
means the form is a compile error. The CLI wires this for the stdlib.

### **`resolveExportsFn`**

`import "math" for *`. Return a NULL-terminated array of public names.
Keep it alive for the duration of the import. NULL callback, compile
error.

## Diagnostics

These let you wire up some minimal output so you can tell if your code is doing
what you expect.

### **`writeFn`**

This is the callback Pigeon uses to output text when `System.print()` or the other
related functions are called. This is the minimal connection the VM has with the
outside world and lets you do rudimentary "printf debugging". Its signature is:

<pre class="snippet" data-lang="c">
void write(PigeonVM* vm, const char* text)
</pre>

Pigeon does *not* have a default implementation for this. It's up to you to wire
it up to `printf()` or some other way to show the text. If you leave it `NULL`,
calls to `System.print()` and others silently do nothing.

### **`errorFn`**

Pigeon uses this callback to report compile time and runtime errors. Its signature
is:

<pre class="snippet" data-lang="c">
void error(
      PigeonVM* vm, 
      PigeonErrorType type,
      const char* module,
      int line,
      const char* message)
</pre>

The `type` parameter is one of:

<pre class="snippet" data-lang="c">
typedef enum
{
  // A syntax or resolution error detected at compile time.
  PIGEON_ERROR_COMPILE,

  // The error message for a runtime error.
  PIGEON_ERROR_RUNTIME,

  // One entry of a runtime error's stack trace.
  PIGEON_ERROR_STACK_TRACE
} PigeonErrorType;
</pre>

When a compile error occurs, `errorFn` is called once with type
`PIGEON_ERROR_COMPILE`, the name of the module and line where the error occurs,
and the error message.

Runtime errors include stack traces. To handle this, Pigeon first calls `errorFn`
with `PIGEON_ERROR_RUNTIME`, no module or line, and the runtime error's message.
After that, it calls `errorFn` again using type `PIGEON_ERROR_STACK_TRACE`, once
for each line in the stack trace. Each of those calls has the module and line
where the method or function is defined and `message` is the name of the method
or function.

If you leave this `NULL`, Pigeon does not report any errors.

## Memory Management

These fields control how the VM allocates and manages memory.

### **`reallocateFn`**

This lets you provide a custom memory allocation function. Its signature is:

<pre class="snippet" data-lang="c">
void* reallocate(void* memory, size_t newSize, void* userData)
</pre>

Pigeon uses this one function to allocate, grow, shrink, and deallocate memory.
When called, `memory` is the existing pointer to the block of memory if an
allocation is being changed or freed. If Pigeon is requesting new memory, then
`memory` is `NULL`.

`newSize` is the number of bytes of memory being requested. If memory is being
freed, this is zero. Your callback should allocate the proper amount of memory
and return it.

If you don't provide a custom allocator, the VM uses a default one that relies
on `realloc` and `free`.

### **`initialHeapSize`**

This defines the total number of bytes of memory the VM will allocate before
triggering the first garbage collection. Setting this to a smaller number
reduces the amount of memory Pigeon will have allocated at one time, but causes it
to collect garbage more frequently.

If you set this to zero, Pigeon uses a default size of 10MB.

### **`minHeapSize`**

After a garbage collection occurs, the threshold for the *next* collection is
determined based on the number of bytes remaining in use. This allows Pigeon to
grow or shrink its memory usage automatically based on how much memory is
actually needed.

This can be used to ensure that the heap does not get *too* small, which can
in turn lead to a large number of collections afterwards as the heap grows
back to a usable size.

If zero, this defaults to 1MB.

### **`heapGrowthPercent`**

Pigeon tunes the rate of garbage collection based on how much memory is still in
use after a collection. This number controls that. It determines the amount of
additional memory Pigeon will use after a collection, as a percentage of the
current heap size.

For example, say that this is 50. After a garbage collection, there are 400
bytes of memory still in use. That means the next collection will be triggered
after a total of 600 bytes are allocated (including the 400 already in use.)

Setting this to a smaller number wastes less memory, but triggers more
frequent garbage collections.

If set to zero, the VM uses a default of 50.

<a href="storing-c-data.html">&larr; Storing C Data</a>
