^title Lists

A growable array. Heterogeneous. Indexes from zero. Square brackets.

<pre class="snippet">
[1, "banana", true]
</pre>

## Access

[Subscript][] with an integer. Negative counts from the end. Out of range is
a runtime error. `count` is the length.

[subscript]: method-calls.html#subscripts

<pre class="snippet">
var trees = ["cedar", "birch", "oak", "willow"]
System.print(trees[0])    //> cedar
System.print(trees[-1])   //> willow
System.print(trees.count) //> 4
</pre>

## Slices

Pass a [range](values.html#ranges). You get a new list. Inclusive and
exclusive ranges both work. Negative bounds too. Copy:

<pre class="snippet">
System.print(trees[1..2]) //> [birch, oak]
trees[0..-1]
</pre>

## Mutation

Lists change. Subscript setter replaces. Out of range is still an error.
Grow with `add`. Insert with `insert`. The insert index may be the new end;
negative insert counts from the size *after* the list has grown by one.

<pre class="snippet">
trees[1] = "spruce"
trees.add("maple")
trees.insert(2, "hickory")

var letters = ["a", "b", "c"]
letters.insert(3, "d")
System.print(letters)      //> [a, b, c, d]
letters.insert(-2, "e")
System.print(letters)      //> [a, b, c, e, d]
</pre>

`+` concatenates and returns a new list.

<pre class="snippet">
System.print(["a", "b"] + ["c"]) //> [a, b, c]
</pre>

## Removal

`removeAt(index)` by position. `remove(value)` by equality, first match.
Both return the removed item. `remove` returns `null` if the value was not
there. `clear()` empties the list — empty `()` on purpose; that is how the
primitive is bound.

<pre class="snippet">
var letters = ["a", "b", "c", "d"]
letters.removeAt(1)
System.print(letters)                 //> [a, c, d]
System.print(letters.remove("a"))     //> a
System.print(letters.remove("nope"))  //> null
letters.clear()
System.print(letters)                 //> []
</pre>

An empty list is still **truthy**. `0` is falsy. `[]` is not.

<br><hr>
<a class="right" href="maps.html">Maps &rarr;</a>
<a href="values.html">&larr; Values</a>
