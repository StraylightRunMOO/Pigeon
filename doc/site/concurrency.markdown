^title Concurrency

Fibers. Cooperative. You switch, the VM does not. No random preemption, no
OS thread per bird, no context-switch tax. A fiber is a stack and an
instruction pointer. GC collects it when nothing points at it. Make
thousands. A game entity each is fine. The REPL already makes one per line
you type.

They also stand in for exceptions. See [error handling](error-handling.html).

OS threads are still your problem. Suspenders is the host coroutine library
under the VM. Pigeon fibers are the language-level ones. Do not confuse
them at 2 a.m.

## Creating

All code already runs on a fiber. The main one is created for you. Spawn
more with `Fiber.new` and a [function][] of zero or one parameter.

<pre class="snippet">
var fiber = Fiber.new {
  System.print("This runs in a separate fiber.")
}
</pre>

Creating does not run it. It wraps the function and waits.

[function]: functions.html

## Calling

`fiber()` suspends the current fiber and runs the callee until it finishes
or yields. Same method as `fiber.call()`. Finished fibers are `isDone`.
Calling a done fiber is a runtime error. When the callee finishes, control
returns to the caller.

<pre class="snippet">
var fiber = Fiber.new {
  System.print("It's alive!")
}

System.print(fiber.isDone) //> false
fiber()                    //> It's alive!
System.print(fiber.isDone) //> true
</pre>

## Yielding

`Fiber.yield` suspends, remembers the place, and hands control back. The
next `fiber()` resumes there. That is the difference between a fiber and a
function.

<pre class="snippet">
var fiber = Fiber.new {
  System.print("Before yield")
  Fiber.yield()
  System.print("Resumed")
}

System.print("Before call")   //> Before call
fiber()                       //> Before yield
System.print("Calling again") //> Calling again
fiber()                       //> Resumed
</pre>

Deterministic. No scheduler rolling dice with your stack.

## Passing values

`fiber(value)` feeds the fiber. If the function takes a parameter, the first
call is that argument. After a yield, the next `fiber(value)` is the result
of `Fiber.yield`. Yield can send a value back as the result of `fiber()`.

<pre class="snippet">
var fiber = Fiber.new {|param|
  System.print(param)
  var result = Fiber.yield()
  System.print(result)
}

fiber("First")  //> First
fiber("Second") //> Second

var replies = Fiber.new {
  Fiber.yield("Reply")
}
System.print(replies()) //> Reply
</pre>

A function returns once. A fiber can return a sequence, one yield at a
time.

## Full coroutines

Generators suspend from the generator function. Fibers suspend from
*anywhere* on the call stack. `each` calling a block calling `yield`
suspends `each` too.

<pre class="snippet">
var fiber = Fiber.new {
  (1..10).each {|i|
    Fiber.yield(i)
  }
}
</pre>

## Transfer

`call` / `yield` are a stack. `transfer` is a goto. The previous fiber is
suspended and forgotten as the caller. Resume it by transferring back, or
by `call`. If you don't, execution ends when the last transferred fiber
returns. Use this to write a scheduler. Use `call` for everything else.

<br><hr>
<a class="right" href="error-handling.html">Error Handling &rarr;</a>
<a href="classes.html">&larr; Classes</a>
