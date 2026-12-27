^title Functions

A function is a value. Store it, pass it, call it. Methods live on classes.
Functions float. Both are objects. Functions are instances of `Fn`.

Wren wrote `Fn.new { |a, b| a + b }`. Pigeon writes `fn (a, b) { a + b }`.
Same closure. Less punctuation.

## Creating one

`fn`, optional parenthesized parameters, a [block](syntax.html#blocks).

<pre class="snippet">
var sayHello = fn { System.print("hello") }
sayHello() //> hello

var sayMessage = fn (recipient, message) {
  System.print("message for %(recipient): %(message)")
}
sayMessage("Bob", "Good day!")
</pre>

Too few arguments is an error. Too many are ignored. `fn { body }` and
`fn () { body }` are the same arity. `fn (args) { body }` and
`fn { |args| body }` are the same function.

## Calling

`f()` is `f.call()`. Wren required `.call`. We don't.

<pre class="snippet">
var add = fn (a, b) { a + b }
System.print(add(2, 3))      //> 5
System.print(add.call(2, 3)) //> 5
</pre>

Any class that implements `call` can be invoked the same way. Handy for
callbacks.

<pre class="snippet">
class Callable {
  construct new() {}
  call(name, version) {
    System.print("called %(name) with version %(version)")
  }
}

var fn = Callable.new()
fn("pigeon", "0.5.0")
</pre>

## Returning

Single-expression body (no newline after `{` or the parameter list) returns
that expression. Otherwise the body returns `null` unless you `return`.

<pre class="snippet">
fn { "return value" }

fn {
  return "return value"
}
</pre>

## Closures

They capture. They keep capturing after the enclosing scope is gone.

<pre class="snippet">
class Counter {
  static create() {
    var i = 0
    return fn { i = i + 1 }
  }
}

var counter = Counter.create()
System.print(counter()) //> 1
System.print(counter()) //> 2
</pre>

`this` and `super` inside a function defined in a method still refer to the
method's instance. Wren got this wrong in some nested cases. Pigeon does not.

## Block arguments

Last argument to a method, and it is a function: drop the `fn` and pass a
bare block. Sugar. Nothing else.

<pre class="snippet">
var list = [1, 2, 3, 4, 5]
var filtered = list.where {|value| value > 3 }
System.print(filtered.toList) //> [4, 5]

numbers.map {|n| n * 2 }.where {|n| n < 100 }
</pre>

Other arguments stay in the parentheses. The block hangs off the end.

<pre class="snippet">
onClick(fn { System.print("clicked") })
onClick { System.print("clicked") }

contextMenu.onClick(1) {|button|
  System.print("right-clicked")
}
</pre>

<br><hr>
<a class="right" href="classes.html">Classes &rarr;</a>
<a href="variables.html">&larr; Variables</a>
