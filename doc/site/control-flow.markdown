^title Control Flow

Branch or loop. Everything else is a method call.

## Truth

`false` is false. `null` is false. **`0` is false.** Everything else is
true.

Wren followed Ruby and treated `0` as true. Pigeon does not. Empty strings,
empty lists, empty maps stay true. Zero is a quantity. Empty is a box.

<pre class="snippet">
System.print(0 || "loft")   //> loft
System.print([] || "loft")  //> []
System.print("" || "loft")  //> 
</pre>

## If

Parenthesized condition. Statement or block. Optional `else`, including
`else if`.

<pre class="snippet">
if (ready) System.print("go!")

if (ready) {
  System.print("go!")
} else {
  System.print("not ready!")
}
</pre>

## Logical operators

`&&` and `||` short-circuit. They are not methods. Left side false (for
`&&`) or true (for `||`) and the right side is not even looked at.

<pre class="snippet">
System.print(false && 1)  //> false
System.print(0 && "no")   //> 0
System.print(1 && 2)      //> 2
System.print(false || 1)  //> 1
System.print(1 || 2)      //> 1
</pre>

## `?:`

The ternary you already know.

<pre class="snippet">
System.print(1 != 2 ? "math is sane" : "math is not sane!")
</pre>

## While

Condition in parens. Body is a block or a single statement. Loops while the
condition is true. `0` will not loop.

<pre class="snippet">
var n = 27
while (n != 1) {
  if (n % 2 == 0) n = n / 2 else n = 3 * n + 1
}
</pre>

## For

Bind a name, walk a sequence, run a body. The sequence is evaluated once.

<pre class="snippet">
for (beatle in ["george", "john", "paul", "ringo"]) {
  System.print(beatle)
}

for (i in 1..100) System.print(i)
</pre>

`..` includes the end. `...` does not. They are operators on `Num`, not
special `for` syntax.

## Break and continue

`break` leaves the nearest `while` or `for`. `continue` skips the rest of
this iteration.

<pre class="snippet">
for (i in [1, 2, 3, 4]) {
  if (i == 2) continue
  if (i == 4) break
  System.print(i)
}
</pre>

## The iterator protocol

`for` does not know about lists. It knows two methods. This loop:

<pre class="snippet">
for (i in 1..100) {
  System.print(i)
}
</pre>

is this loop:

<pre class="snippet">
var iter_ = null
var seq_ = 1..100
while (iter_ = seq_.iterate(iter_)) {
  var i = seq_.iteratorValue(iter_)
  System.print(i)
}
</pre>

`iterate(null)` starts. `iterate(iter)` advances. Return `false` when done,
anything else as the next iterator. `iteratorValue` turns that into an
element. Implement those two methods and `for` will walk your type.

<br><hr>
<a class="right" href="variables.html">Variables &rarr;</a>
<a href="method-calls.html">&larr; Method Calls</a>
