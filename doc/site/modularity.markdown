^title Modularity

A file is a module. A module has its own top-level scope. Two modules may
both define `Coffee`. They will not fight. Break a program into files.
Reuse a file across programs. That is the whole system.

## Import

<pre class="snippet">
import "beverages" for Coffee, Tea
import "liquids" for Water
import "beverages" for Water as H2O
import "math"
import "math" for *
</pre>

`for` binds top-level names from the other module into this one. `as`
renames. No `for` binds the module's **default export** — Wren just loaded
the file and bound nothing. `for *` binds every public export the host
reports.

Legal anywhere a `var` is legal, including inside a block.

## Locating a module

The import string is an opaque name. The host turns it into source. When
you create the VM you set `loadModuleFn`:

<pre class="snippet" data-lang="c">
PigeonLoadModuleResult loadModule(PigeonVM* vm, const char* name);
</pre>

Return source in `PigeonLoadModuleResult`. `source == NULL` means "not
found" and becomes a runtime error. The VM caches the result. The loader
is called once per name.

Leave `loadModuleFn` NULL and you still get the built-in optional modules
and the stdlib the host registered. Relative files are yours to invent
with `resolveModuleFn`.

### The CLI loader

The [CLI](cli) appends `.pg` to the name, relative to the directory of the
main module. Wren appended `.wren`. Same idea, different extension.

    $ pigeon code/my_program.pg

<pre class="snippet">
import "some/module"
</pre>

looks for `code/some/module.pg`. Use forward slashes even on Windows.

Stdlib names are bare: `"fs"`, not `"pigeon/fs"`. Lowercase path, PascalCase
types.

<pre class="snippet">
import "fs" for File
import "encoding/json" for Json
File.write("out.json", Json.encode({"ok": true}))
</pre>

## Executing

The importing fiber pauses. A new module object (fresh top-level scope)
and a new fiber run the imported source. When that fiber finishes, the
importer resumes. Nested imports nest the pause. One module runs at a
time.

## Binding

Top-level `var`s are the exports. After the imported module finishes,
each name in `for` is looked up there and copied here. Snapshot, not a
live binding. Later assignment on either side is invisible to the other.

Missing name is a runtime error.

Default export (`import "math"`) asks the host's
`resolveDefaultExportFn` which top-level name to bind. Wildcard
(`import "math" for *`) asks `resolveExportsFn` for the list. NULL
callbacks make those forms compile errors. The CLI and any host that
registers the stdlib wire these up.

## Shared imports

A module runs once. The VM keeps a map. Second import reuses the first
instance. Shared top-level state is actually shared.

## Cycles

The module is registered *before* it runs, so a cycle finds it already
there. Binding is the sharp edge: you can only import a name that has
already been defined. Declare first, import second, and cycles work.
Declare second, and you get a runtime error. Cyclic dependencies are
hairy. The VM will not pretend otherwise.

## Early exit

`return` at module top-level stops the module. A value is discarded. There
is no caller to receive it.

<pre class="snippet">
for (i in 1..2) {
  if (i == 2) return
  System.print(i)  //> 1
}
System.print(3)    // not reached
</pre>

<br><hr>
<a href="error-handling.html">&larr; Error Handling</a>
