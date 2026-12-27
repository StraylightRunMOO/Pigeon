^title Variables

Named slots. You declare them. The language does not invent them for you.

<pre class="snippet">
var a = 1 + 2
var animal = "Slow Loris"
System.print(animal) //> Slow Loris
</pre>

## Scope

True block scope. A variable lives from its `var` to the end of the
[block](syntax.html#blocks) that holds it. Top-level names are the
[module](modularity.html) exports. Everything else is local.

<pre class="snippet">
{
  System.print(a) //! "a" doesn't exist yet.
  var a = 123
  System.print(a) //> 123
}
System.print(a) //! "a" doesn't exist anymore.
</pre>

Shadowing an outer name is legal. Redeclaring in the *same* scope is not.

<pre class="snippet">
var a = "outer"
{
  var a = "inner"
  System.print(a) //> inner
}
System.print(a) //> outer

var a = "again" //! "a" is already declared.
</pre>

## Assignment

`=` walks the scope stack. Undefined name is an error. Used as an
expression, assignment yields the assigned value.

<pre class="snippet">
var a = 123
a = 234
System.print(a = "after") //> after
</pre>

If the left-hand side is not a bare name, it is a [setter][].

[setter]: method-calls.html#setters

<br><hr>
<a class="right" href="functions.html">Functions &rarr;</a>
<a href="control-flow.html">&larr; Control Flow</a>
