^title Method Calls

Most of the language is sending a message to an object.

<pre class="snippet">
System.print("Heyoo!") //> Heyoo!
list.insert(3, "item")
</pre>

Receiver, dot, name, arguments. Evaluate left to right. Look the method up
on the receiver's [class][]. Run it. Repeat until the loft is empty.

[class]: classes.html

## Signature

Name plus arity. You can overload by argument count. Two methods named
`int` with different arities are two methods, not one method with a pile of
`if`s.

<pre class="snippet">
import "math/random" for Random
var random = Random.new()
random.int(3, 10)
random.int(4)
</pre>

The compiler sees the argument count. It emits a call to `int(_,_)` or
`int(_)`. No runtime "did they pass min" branch. Wren did this. We kept it.

## Zero-arg calls

Wren wanted empty `()` on methods that do work and a bare name on getters.
Pigeon house style: skip the empty pair. Define the method as a getter.

<pre class="snippet">
class Loft {
  open { "doors open" }
}

System.print(Loft.new().open) //> doors open
</pre>

`obj.method` and `obj.method()` are still different signatures. `count` is
not `count()`. Core still has a few Wren-era `clear()` primitives that want
the parens. New code should not.

## Setters

`name=(_)` is a method. The `=` is in the signature, so a getter and a
setter can share a name.

<pre class="snippet">
person.height = 74
</pre>

## Operators

Prefix: `! ~ -`. Infix:

<pre class="snippet">
* / % + - .. ... << >> < <= > >= == != & ^ | is
</pre>

They are method calls. `a + b` means `a.+(_)(b)`. `-` is both prefix and
infix (`-` vs `-(_)`). `..` and `...` build [ranges][]. `is` is a type test;
[Object][] implements it, you can override it for mocks.

On `Num`, `+ - * /` and `< > <= >=` are dedicated opcodes with a Num/Num
fast path. Anything else falls back to the method. Wren always paid for the
method.

[ranges]: values.html#ranges
[object]: modules/core/object.html

## Subscripts

`[_]` and `[_]=(_)`. Multiple indexes are legal.

<pre class="snippet">
list[0]
map["key"] = "value"
matrix[3, 5]
</pre>

## Calling a function

`f()` is `f.call()`. Wren made you type `.call` every time. We didn't.

<pre class="snippet">
var add = fn (a, b) { a + b }
System.print(add(2, 3))      //> 5
System.print(add.call(2, 3)) //> 5
</pre>

Any class that implements `call` can be invoked the same way.

<br><hr>
<a class="right" href="control-flow.html">Control Flow &rarr;</a>
<a href="maps.html">&larr; Maps</a>
