^title Syntax

C-like enough that your fingers will not revolt. Smaller than the languages
it is stealing from.

Scripts are `.pg` files. Wren used `.wren`. The VM compiles to bytecode on
the way in; you do not babysit a compile step. Point the CLI at a file. It
runs top to bottom.

[efficiency]: performance.html

## Comments

Line comments start with `//` and die at newline:

<pre class="snippet">
// This is a comment.
</pre>

Block comments start with `/*` and end with `*/`. They nest. That is the
whole point: you can comment out a block that already has comments in it.

<pre class="snippet">
/* This is /* a nested */ comment. */
</pre>

## Reserved words

<pre class="snippet">
as break class construct continue else false fn for foreign if import
in is null return static super this true var while
</pre>

`fn` is new. Wren spelled closures `Fn.new { |args| ... }`. We got tired of
that.

## Identifiers

Letter or underscore, then letters, digits, underscores. Case-sensitive.
Leading `_` is a [field](classes.html#fields). Two underscores is a static
field.

<pre class="snippet">
hi
camelCase
PascalCase
_under_score
abc123
ALL_CAPS
</pre>

## Newlines

Newlines separate statements. A newline after a token that cannot end a
statement is ignored, so you can wrap a call without a backslash religion.

<pre class="snippet">
System.print("hi")
System.print( // this newline is noise
    "hi")
</pre>

## Blocks

Curly braces. Methods, functions, `if`, `while`, `for`. Two shapes:

A block with a newline after `{` is a statement list. Method and function
bodies of this form return `null` unless you `return` something.

<pre class="snippet">
{
  System.print("one")
  System.print("two")
}
</pre>

No newline after `{` (or after the parameter list) means a single expression,
returned automatically:

<pre class="snippet">
{ "single expression" }
</pre>

Same as `{ return "single expression" }`. Statements are not allowed in this
form. Want a one-statement body? Put a newline in.

The explicit closer is why chaining does not need `=>`:

<pre class="snippet">
numbers.map {|n| n * 2 }.where {|n| n < 100 }
</pre>

## Precedence and Associativity

Mostly C, with the bitwise operators in the order they should have been.
Tightest to loosest:

<table class="precedence">
  <tbody>
    <tr>
      <th>Prec</th>
      <th>Operator</th>
      <th>Description</th>
      <th>Associates</th>
    </tr>
    <tr>
      <td>1</td>
      <td><code>()</code> <code>{}</code> <code>[]</code></td>
      <td>Call, Block argument, Subscript</td>
      <td>Left</td>
    </tr>
    <tr>
      <td>2</td>
      <td><code>.</code></td>
      <td>Method call</td>
      <td>Left</td>
    </tr>
    <tr>
      <td>3</td>
      <td><code>-</code> <code>!</code> <code>~</code></td>
      <td><a href="method-calls.html#operators">Negate, Not, Complement</a></td>
      <td>Right</td>
    </tr>
    <tr>
      <td>4</td>
      <td><code>*</code> <code>/</code> <code>%</code></td>
      <td><a href="method-calls.html#operators">Multiply, Divide, Modulo</a></td>
      <td>Left</td>
    </tr>
    <tr>
      <td>5</td>
      <td><code>+</code> <code>-</code></td>
      <td><a href="method-calls.html#operators">Add, Subtract</a></td>
      <td>Left</td>
    </tr>
    <tr>
      <td>6</td>
      <td><code>..</code> <code>...</code></td>
      <td><a href="method-calls.html#operators">Inclusive range, Exclusive range</a></td>
      <td>Left</td>
    </tr>
    <tr>
      <td>7</td>
      <td><code>&lt;&lt;</code> <code>&gt;&gt;</code></td>
      <td><a href="method-calls.html#operators">Left shift, Right shift</a></td>
      <td>Left</td>
    </tr>
    <tr>
      <td>8</td>
      <td><code>&amp;</code></td>
      <td><a href="method-calls.html#operators">Bitwise and</a></td>
      <td>Left</td>
    </tr>
    <tr>
      <td>9</td>
      <td><code>^</code></td>
      <td><a href="method-calls.html#operators">Bitwise xor</a></td>
      <td>Left</td>
    </tr>
    <tr>
      <td>10</td>
      <td><code>|</code></td>
      <td><a href="method-calls.html#operators">Bitwise or</a></td>
      <td>Left</td>
    </tr>
    <tr>
      <td>11</td>
      <td><code>&lt;</code> <code>&lt;=</code> <code>&gt;</code> <code>&gt;=</code></td>
      <td><a href="method-calls.html#operators">Comparison</a></td>
      <td>Left</td>
    </tr>
    <tr>
      <td>12</td>
      <td><code>is</code></td>
      <td><a href="method-calls.html#operators">Type test</a></td>
      <td>Left</td>
    </tr>
    <tr>
      <td>13</td>
      <td><code>==</code> <code>!=</code></td>
      <td><a href="method-calls.html#operators">Equals, Not equal</a></td>
      <td>Left</td>
    </tr>
    <tr>
      <td>14</td>
      <td><code>&amp;&amp;</code></td>
      <td><a href="control-flow.html#logical-operators">Logical and</a></td>
      <td>Left</td>
    </tr>
    <tr>
      <td>15</td>
      <td><code>||</code></td>
      <td><a href="control-flow.html#logical-operators">Logical or</a></td>
      <td>Left</td>
    </tr>
    <tr>
      <td>16</td>
      <td><code>?:</code></td>
      <td><a href="control-flow.html#the-conditional-operator-">Conditional</a></td>
      <td>Right</td>
    </tr>
    <tr>
      <td>17</td>
      <td><code>=</code></td>
      <td><a href="variables.html#assignment">Assignment</a>, <a href="method-calls.html#setters">Setter</a></td>
      <td>Right</td>
    </tr>
  </tbody>
</table>

On `Num`, `+ - * /` and comparisons are opcodes first, methods if the types
do not cooperate. Everything else is a method call. Always was.

<br><hr>
<a class="right" href="values.html">Values &rarr;</a>
<a href="getting-started.html">&larr; Getting Started</a>
