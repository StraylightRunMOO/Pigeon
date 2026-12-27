This contains the automated validation suite for the VM and built-in libraries.

* `benchmark/` - Performance tests. These aren't strictly pass/fail, but let us
  compare performance both against other languages and against previous builds
  of Pigeon itself.

* `core/` - Tests for the built in core library, mainly methods on the core
  classes. If a bug is in `pigeon_core.c` or `pigeon_value.c`, it will most likely
  break one of these tests.

* `language/` - Tests of the language itself, its grammar and runtime
  semantics. If a bug is in `pigeon_compiler.c` or `pigeon_vm.c`, it will most
  likely break one of these tests. This includes tests for the syntax for the
  literal forms of the core classes.

* `limit/` - Tests for various hardcoded limits. The language doesn't
  officially *specify* these limits, but the Pigeon implementation has them.
  These tests ensure that limit behavior is well-defined and tested.