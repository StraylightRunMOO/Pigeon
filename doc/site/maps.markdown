^title Maps

Hash table. Key to value. Other languages call this a dictionary and then
argue about insertion order. We do not promise order.

<pre class="snippet">
{
  "maple":  "Sugar Maple (Acer Saccharum)",
  "larch":  "Alpine Larch (Larix Lyallii)",
  "oak":    "Red Oak (Quercus Rubra)"
}
</pre>

In a literal, a key is a literal, a name, or a parenthesized expression.
A value is any expression.

Values can be anything. Keys cannot. Keys must be an immutable built-in:
number, string, range, bool, `null`, or a class object (the class, not an
instance). We only know how to hash those. That is the deal.

## Write and read

[Subscript][] to insert or replace. Subscript to look up. Missing key
returns `null`. `null` is also a legal value, so use `containsKey` when you
need to know.

[subscript]: method-calls.html#subscripts

<pre class="snippet">
var capitals = {}
capitals["Georgia"] = "Atlanta"
capitals["Idaho"] = "Boise"

System.print(capitals["Idaho"])              //> Boise
System.print(capitals.containsKey("Idaho"))  //> true
System.print(capitals.count)                 //> 2
</pre>

## Removal

`remove(key)` deletes and returns the old value, or `null` if the key was
never there. `clear()` wipes the map.

<pre class="snippet">
System.print(capitals.remove("Georgia")) //> Atlanta
capitals.clear()
System.print(capitals.count)             //> 0
</pre>

Empty maps are **truthy**. Same rule as lists.

## Iteration

`for` yields entries with `.key` and `.value`. `keys` and `values` are
[sequences][]. Order is undefined. Every entry appears once. That is the
contract.

[sequences]: modules/core/sequence.html

<pre class="snippet">
var birds = {
  "Arizona": "Cactus wren",
  "Hawaii": "Nēnē",
  "Ohio": "Northern Cardinal"
}

for (bird in birds) {
  System.print("The state bird of %(bird.key) is %(bird.value)")
}

for (state in birds.keys) {
  System.print("The state bird of %(state) is " + birds[state])
}
</pre>

<br><hr>
<a class="right" href="method-calls.html">Method Calls &rarr;</a>
<a href="lists.html">&larr; Lists</a>
