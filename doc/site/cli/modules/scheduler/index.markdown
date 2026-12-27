^title Module "scheduler"

Gone. Wren's CLI had a `Scheduler` that waited on async I/O.

Pigeon has fibers in the language and `time` in the stdlib. There is no
scheduler module. If you need to wait, `Time.sleep` or yield a fiber. If
you need a run loop, write one. The VM will not invent one for you.
