^title Performance

Current timing sheet, 2026-12-27. ARM Cortex-A78AE, 6 cores @ 1.728 GHz,
Linux 5.15.148-tegra, Clang 22.1.3 `-O2 -DNDEBUG`. Pigeon 0.5 (`daf0b96`)
against Wren main (`99d2f0b`), Lua 5.4.4, LuaJIT 2.1.0-beta3 with the JIT
**off**, CPython 3.10.12, Ruby 3.0.2. Ten runs, best time kept.

Language benches do not use the host scheduler. Still, regenerate on a
typical x86_64 Linux box before quoting these as the garden-variety
numbers.

Pigeon adds numeric opcodes for `+ - * /` and comparisons, and a
monomorphic `CALL_*` cache. Those are in the bars below. Reproduce:

<pre class="snippet" data-lang="bash">
./util/setup_wren.sh
python3 util/compare_vms.py --markdown /tmp/vm-bench/vm.md
</pre>

Scripts live in [`test/benchmark/`](https://github.com/StraylightRunMOO/Pigeon/tree/master/test/benchmark).
Wren's copies come from the clone `setup_wren.sh` plants in `/tmp/vm-bench/wren`.

**Shorter bars are better.** LuaJIT with the JIT *on* is a different
bucket and is omitted from the charts.

<h3>Method Call</h3>
<table class="chart">
  <tr>
    <th>pigeon</th><td><div class="chart-bar pigeon" style="width: 20%;">0.20s&nbsp;</div></td>
  </tr>
  <tr>
    <th>wren</th><td><div class="chart-bar" style="width: 22%;">0.23s&nbsp;</div></td>
  </tr>
  <tr>
    <th>luajit (-joff)</th><td><div class="chart-bar" style="width: 30%;">0.31s&nbsp;</div></td>
  </tr>
  <tr>
    <th>ruby</th><td><div class="chart-bar" style="width: 30%;">0.31s&nbsp;</div></td>
  </tr>
  <tr>
    <th>lua</th><td><div class="chart-bar" style="width: 36%;">0.36s&nbsp;</div></td>
  </tr>
  <tr>
    <th>python3</th><td><div class="chart-bar" style="width: 100%;">1.02s&nbsp;</div></td>
  </tr>
</table>
<h3>DeltaBlue</h3>
<table class="chart">
  <tr>
    <th>pigeon</th><td><div class="chart-bar pigeon" style="width: 31%;">0.20s&nbsp;</div></td>
  </tr>
  <tr>
    <th>wren</th><td><div class="chart-bar" style="width: 36%;">0.23s&nbsp;</div></td>
  </tr>
  <tr>
    <th>python3</th><td><div class="chart-bar" style="width: 100%;">0.63s&nbsp;</div></td>
  </tr>
</table>
<h3>Binary Trees</h3>
<table class="chart">
  <tr>
    <th>luajit (-joff)</th><td><div class="chart-bar" style="width: 38%;">0.22s&nbsp;</div></td>
  </tr>
  <tr>
    <th>pigeon</th><td><div class="chart-bar pigeon" style="width: 49%;">0.28s&nbsp;</div></td>
  </tr>
  <tr>
    <th>ruby</th><td><div class="chart-bar" style="width: 51%;">0.30s&nbsp;</div></td>
  </tr>
  <tr>
    <th>wren</th><td><div class="chart-bar" style="width: 67%;">0.39s&nbsp;</div></td>
  </tr>
  <tr>
    <th>lua</th><td><div class="chart-bar" style="width: 67%;">0.39s&nbsp;</div></td>
  </tr>
  <tr>
    <th>python3</th><td><div class="chart-bar" style="width: 100%;">0.58s&nbsp;</div></td>
  </tr>
</table>
<h3>Recursive Fibonacci</h3>
<table class="chart">
  <tr>
    <th>luajit (-joff)</th><td><div class="chart-bar" style="width: 25%;">0.20s&nbsp;</div></td>
  </tr>
  <tr>
    <th>lua</th><td><div class="chart-bar" style="width: 35%;">0.27s&nbsp;</div></td>
  </tr>
  <tr>
    <th>ruby</th><td><div class="chart-bar" style="width: 39%;">0.30s&nbsp;</div></td>
  </tr>
  <tr>
    <th>pigeon</th><td><div class="chart-bar pigeon" style="width: 39%;">0.30s&nbsp;</div></td>
  </tr>
  <tr>
    <th>wren</th><td><div class="chart-bar" style="width: 58%;">0.45s&nbsp;</div></td>
  </tr>
  <tr>
    <th>python3</th><td><div class="chart-bar" style="width: 100%;">0.77s&nbsp;</div></td>
  </tr>
</table>

Pigeon is 1.13× Wren on method_call, 1.18× on DeltaBlue, 1.36× on binary
trees, 1.48× on fib. Numeric maps still belong to Lua.

## Versions

| Piece | Version |
| --- | --- |
| Compiler | Clang 22.1.3, `-O2 -DNDEBUG` |
| Pigeon | 0.5 `daf0b96` |
| Wren | main `99d2f0b` (latest tag is 0.4.0) |
| Lua | 5.4.4 |
| LuaJIT | 2.1.0-beta3 (`-joff` is the interpreter; unadorned `luajit` is the JIT) |
| CPython | 3.10.12 |
| Ruby | 3.0.2p107 |

Pigeon ran with NaN tagging and computed gotos.

## Pigeon vs Wren

Best of 10. Ratio is Wren time / Pigeon time (above 1.00× means Pigeon is
faster).

| Benchmark | Pigeon (s) | Wren (s) | Wren / Pigeon |
| --- | ---: | ---: | ---: |
| method_call | 0.2001 | 0.2266 | 1.13× |
| delta_blue | 0.1952 | 0.2294 | 1.18× |
| binary_trees | 0.2844 | 0.3867 | 1.36× |
| binary_trees_gc | 1.3216 | 1.3151 | 1.00× |
| fib | 0.3022 | 0.4461 | 1.48× |
| fibers | 0.0518 | 0.0726 | 1.40× |
| for | 0.1357 | 0.1382 | 1.02× |
| map_numeric | 2.4186 | 2.3778 | 0.98× |
| map_string | 0.2069 | 0.2159 | 1.04× |
| string_equals | 0.3086 | 0.3338 | 1.08× |
| api_call | 0.0785 | 0.1055 | 1.34× |
| api_foreign_method | 0.4598 | 0.5610 | 1.22× |

Pigeon is ahead on 10 of 12, tied on GC binary-trees, and 2% behind on
numeric maps. The method-call and DeltaBlue wins are the ones that matter
for object dispatch: numeric opcodes plus the monomorphic `CALL_*` cache
on top of the Wren object model.

## Interpreter bucket

LuaJIT **with the JIT on** is a different class (bucket 3). The tables
below keep `-joff` so Pigeon, Wren, Lua, CPython, and Ruby sit in the
same bytecode-interpreter bucket.

### method_call

| Runtime | Best (s) | vs pigeon | σ |
| --- | ---: | ---: | ---: |
| pigeon | 0.2001 | 1.00× | 0.0039 |
| wren | 0.2266 | 1.13× | 0.0022 |
| luajit (-joff) | 0.3060 | 1.53× | 0.0017 |
| ruby | 0.3103 | 1.55× | 0.0051 |
| lua | 0.3645 | 1.82× | 0.0094 |
| python3 | 1.0222 | 5.11× | 0.0053 |

### delta_blue

| Runtime | Best (s) | vs pigeon | σ |
| --- | ---: | ---: | ---: |
| pigeon | 0.1952 | 1.00× | 0.0006 |
| wren | 0.2294 | 1.18× | 0.0007 |
| python3 | 0.6326 | 3.24× | 0.0032 |

### binary_trees

| Runtime | Best (s) | vs pigeon | σ |
| --- | ---: | ---: | ---: |
| luajit (-joff) | 0.2185 | 0.77× | 0.0018 |
| pigeon | 0.2844 | 1.00× | 0.0014 |
| ruby | 0.2981 | 1.05× | 0.0016 |
| wren | 0.3867 | 1.36× | 0.0021 |
| lua | 0.3883 | 1.37× | 0.0035 |
| python3 | 0.5796 | 2.04× | 0.0013 |

### fib

| Runtime | Best (s) | vs pigeon | σ |
| --- | ---: | ---: | ---: |
| luajit (-joff) | 0.1952 | 0.65× | 0.0011 |
| lua | 0.2674 | 0.88× | 0.0089 |
| ruby | 0.2983 | 0.99× | 0.0066 |
| pigeon | 0.3022 | 1.00× | 0.0012 |
| wren | 0.4461 | 1.48× | 0.0019 |
| python3 | 0.7676 | 2.54× | 0.0023 |

### fibers, for, maps, strings, API

| Benchmark | pigeon | wren | lua | luajit (-joff) | python3 | ruby |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| fibers | 0.0518 | 0.0726 | — | — | — | — |
| for | 0.1357 | 0.1382 | 0.0789 | 0.0381 | 0.2632 | 0.1709 |
| map_numeric | 2.4186 | 2.3778 | 0.1123 | 0.1117 | 1.0656 | 3.2975 |
| map_string | 0.2069 | 0.2159 | 0.1914 | 0.1337 | 0.1339 | 0.3518 |
| string_equals | 0.3086 | 0.3338 | — | — | 0.6106 | — |
| binary_trees_gc | 1.3216 | 1.3151 | — | — | — | — |
| api_call | 0.0785 | 0.1055 | — | — | — | — |
| api_foreign_method | 0.4598 | 0.5610 | — | — | — | — |

Lua tables are still the map champion. Pigeon/Wren maps are object hash
tables, not Lua's array-part tables.

## LuaJIT with the JIT

Same scripts, `luajit` with the JIT enabled. This is the third performance
bucket, not an interpreter comparison.

| Benchmark | luajit (s) | vs pigeon |
| --- | ---: | ---: |
| method_call | 0.0180 | 0.09× |
| binary_trees | 0.1177 | 0.41× |
| fib | 0.0424 | 0.14× |
| for | 0.0243 | 0.18× |
| map_numeric | 0.0172 | 0.01× |
| map_string | 0.0912 | 0.44× |

## Why is Pigeon fast?

Languages come in four rough performance buckets, from slowest to fastest:

1.  Tree-walk interpreters: Ruby 1.8.7 and earlier, Io, that
    interpreter you wrote for a class in college.

2.  Bytecode interpreters: CPython,
    Ruby 1.9 and later, Lua, early JavaScript VMs.

3.  JIT compiled dynamically typed languages: Modern JavaScript VMs,
    LuaJIT, PyPy, some Lisp/Scheme implementations.

4.  Statically typed languages: C, C++, Java, C#, Haskell, etc.

Most languages in the first bucket aren't suitable for production use. (Servers
are one exception, because you can throw more hardware at a slow language
there.) Languages in the second bucket are fast enough for many use cases, even
on client hardware, as the success of the listed languages shows. Languages in
the third bucket are quite fast, but their implementations are breathtakingly
complex, often rivaling that of compilers for statically-typed languages.

Pigeon is in the second bucket. Fast enough for real use, simple enough to
read. A few extra tricks on top of the Wren baseline:

### A compact value representation

A core piece of a dynamic language implementation is the data structure used
for variables. It needs to be able to store (or reference) a value of any type,
while also being as compact as possible. Pigeon uses a technique called *[NaN
tagging][]* for this.

[nan tagging]: http://wingolog.org/archives/2011/05/18/value-representation-in-javascript-implementations

All values are stored internally in Pigeon as small, eight-byte double-precision
floats. Since that is also Pigeon's number type, in order to do arithmetic, no
conversion is needed before the "raw" number can be accessed: a value holding a
number *is* a valid double. This keeps arithmetic fast.

To store values of other types, it turns out there's a ton of unused bits in a
NaN double. You can stuff a pointer for heap-allocated objects, with room left
over for special values like `true`, `false`, and `null`. This means numbers,
bools, and null are unboxed. It also means an entire value is only eight bytes,
the native word size on 64-bit machines. Smaller = faster when you take into
account CPU caching and the cost of passing values around.

### Fixed object layout

Most dynamic languages treat objects as loose bags of named properties. You can
freely add and remove properties from an object after you've created it.
Languages like Lua and JavaScript don't even have a well-defined concept of a
"type" of object.

Pigeon is strictly class-based. Every object is an instance of a class. Classes
in turn have a well-defined declarative syntax, and cannot be imperatively
modified. In addition, fields in Pigeon are private to the class&mdash;they can
only be accessed from methods defined directly on that class.

Put all of that together and it means you can determine at *compile* time
exactly how many fields an object has and what they are. In other languages,
when you create an object, you allocate some initial memory for it, but that
may have to be reallocated multiple times as fields are added and the object
grows. Pigeon just does a single allocation up front for exactly the right number
of fields.

Likewise, when you access a field in other languages, the interpreter has to
look it up by name in a hash table in the object, and then maybe walk its
inheritance chain if it can't find it. It must do this every time since fields
may be added freely. In Pigeon, field access is just accessing a slot in the
instance by an offset known at compile time: it's just adding a few pointers.

### Copy-down inheritance

When you call a method on an object, the method must be located. It could be
defined directly on the object's class, or it may be inheriting it from some
superclass. This means that in the worst case, you may have to walk the
inheritance chain to find it.

Advanced implementations do very smart things to optimize this, but it's made
more difficult by the mutable nature of the underlying language: if you can add
new methods to existing classes freely or change the inheritance hierarchy, the
lookup for a given method may actually change over time. You have to check for
that which costs CPU cycles.

Pigeon's inheritance hierarchy is static and fixed at class definition time. This
means that we can copy down all inherited methods in the subclass when it's
created since we know those will never change. Method dispatch then just
requires locating the method in the class of the receiver.

### Method signatures

Pigeon supports overloading by arity using its concept of [signatures]. This makes
the language more expressive, but also faster. When a method is called, we look
it up on the receiver's class. If we succeed in finding it, we also know it has
the right number of parameters.

This lets Pigeon avoid the extra checking most languages need to do at runtime to
handle too few or too many arguments being passed to a method. In Pigeon, it's not
*syntactically* possible to call a method with the wrong number of arguments.

[signatures]: method-calls.html#signature

### Computed gotos

On compilers that support it, Pigeon's core bytecode interpreter loop uses
something called [*computed gotos*][goto]. The hot core of a bytecode
interpreter is effectively a giant `switch` on the instruction being executed.

[goto]: http://eli.thegreenplace.net/2012/07/12/computed-goto-for-efficient-dispatch-tables/

Doing that using an actual `switch` confounds the CPU's [branch
predictor][]&mdash;there is basically a single branch point for the entire
interpreter. That quickly saturates the predictor and it just gets confused and
fails to predict anything, which leads to more CPU stalls and pipeline flushes.

[branch predictor]: http://en.wikipedia.org/wiki/Branch_predictor

Using computed gotos gives you a separate branch point at the end of each
instruction. Each gets its own branch prediction, which often succeeds since
some instruction pairs are more common than others. In my rough testing, this
makes a 5-10% performance difference.

### Numeric opcodes

Wren implemented `+ - * /` and comparisons as method calls every time.
Pigeon emits dedicated opcodes. Num/Num stays on a fast path. Anything else
falls back to `+(_)`, `*(_)`, and friends. Arithmetic in a loop stops
looking up `+` on `Num`.

### Monomorphic call cache

`CALL_*` remembers the last class that landed there. Same class next time,
skip the lookup. Different class, pay for the miss and remember the new
one. Polymorphic call sites still work. They just do not get a fancy
inline cache. Yet.

### A single-pass compiler

Compile time is a relatively small component of a language's performance: code
only has to be compiled once but a given line of code may be run many times.
However, fast compilation helps with *startup* speed&mdash;the time it takes to
get anything up and running. For that, Pigeon's compiler is quite fast.

It's modeled after Lua's compiler. Instead of tokenizing and then parsing to
create a bunch of AST structures which are then consumed and deallocated by
later phases, it emits code directly during parsing. This means it does minimal
memory allocation during a parse and has very little overhead.

## Why don't other languages do this?

Most of Pigeon's performance comes from language design decisions. While it's
dynamically *typed* and *dispatched*, classes are relatively statically
*defined*. That makes a lot of things much easier. Other languages have a much
more mutable object model, and cannot change that without breaking lots of
existing code.

Pigeon's closest sibling, by far, is Lua. Lua is more dynamic than Pigeon which
makes its job harder. Lua also tries very hard to be compatible across a wide
range of hardware and compilers. If you have a C89 compiler for it, odds are
very good that you can run Lua on it.

Pigeon requires a C11 compiler and IEEE double-precision floats. These
requirements make techniques like NaN tagging and computed gotos possible while
keeping the VM portable across supported platforms.

<script src="script.js"></script>
