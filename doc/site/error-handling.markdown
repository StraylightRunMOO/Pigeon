^title Error Handling

Three flavors. None of them are exceptions.

## Syntax errors

The grammar said no. The VM said no before a single instruction ran.
Undefined names, duplicate locals, `1 + * 2` — compile errors.

<pre class="snippet">
1 + * 2
</pre>

    [main line 1] Error on '*': Unexpected token for expression.

<pre class="snippet">
var a = "once"
var a = "twice"
</pre>

    [main line 2] Error on 'a': Top-level variable is already defined.

If it starts running, you do not have a syntax or scope error. That is the
contract.

## Runtime errors

The VM cannot do what you asked. Method missing. Wrong type. Out of bounds.
Too few arguments to a function. It prints a stack trace and stops. It does
not keep limping.

<pre class="snippet">
class Foo {
  construct new() {}
}

var foo = Foo.new()
foo.someRandomMethod
</pre>

    Foo does not implement method 'someRandomMethod'.

<pre class="snippet">
var list = ["a", "b", "c"]
list["1"]
</pre>

    Subscript must be a number or a range.
    [main line 2] in (script)

## Catching them

No `try/catch`. You `try` a [fiber][]. If the fiber blows up, `try` returns
the error string. The fiber is dead. Other fibers keep going.

[fiber]: concurrency.html

<pre class="snippet">
var fiber = Fiber.new {
  123.badMethod
}

var error = fiber.try()
System.print("Caught error: " + error)
System.print(fiber.error)
</pre>

    Caught error: Num does not implement method 'badMethod'.

A chain of `call`s walks back looking for `try`. That is the catch radius.

## Raising them

<pre class="snippet">
Fiber.abort("Something bad happened")
</pre>

The message must be a string. `null` means "never mind" and does not abort.

## Failures

Bugs abort. Expected failure returns a value. Parse a number, get a number
or `null`. Dynamically typed on purpose. Fibers are too coarse for "the
user typed garbage".

<br><hr>
<a class="right" href="modularity.html">Modularity &rarr;</a>
<a href="concurrency.html">&larr; Concurrency</a>
