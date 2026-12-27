^title Values

The atoms. Immutable. The number `3` is always `3`. The string `"frozen"`
does not grow a new character behind your back.

## Booleans

`true` and `false`. Class [Bool][].

[bool]: modules/core/bool.html

## Numbers

One numeric type: IEEE double. Looks like C. Hex works.

<pre class="snippet">
0
1234
-5678
3.14159
0.0314159e+02
314.159e-02
0xcaffe2
</pre>

Class [Num][]. Zero is a number. In boolean context it is also **falsy**.
Wren treated `0` as true. We don't. Empty strings and empty collections stay
true. Zero is a quantity. Empty is a box.

[num]: modules/core/num.html

## Strings

A byte array. Usually UTF-8. You can put anything in there, including NULs
and garbage. Printing garbage to a terminal is your problem.

Double quotes. Newlines inside a literal become `\n` (`\r\n` is normalized).

<pre class="snippet">
"hi there"
"hi
there"
</pre>

### Escaping

<pre class="snippet">
"\0" // NUL
"\"" // quote
"\\" // backslash
"\%" // percent
"\a" // bell, if you still have one
"\b" "\e" "\f" "\n" "\r" "\t" "\v"

"\x48"        // one raw byte, two hex digits
"\u0041"      // Unicode, four hex digits
"\U0001F64A"  // Unicode, eight hex digits
</pre>

<pre class="snippet">
System.print("\x48\x69\x2e")           //> Hi.
System.print("\u0041\u0b83\u00DE")     //> AஃÞ
System.print("\U0001F64A\U0001F680")   //> 🙊🚀
</pre>

Class [String][].

[string]: modules/core/string.html

### Interpolation

`%(` expression `)`. The expression is evaluated, `toString` is called, the
result is spliced in.

<pre class="snippet">
System.print("Math %(3 + 4 * 5) is fun!") //> Math 23 is fun!
System.print("wow %((1..3).map {|n| n * n}.join())") //> wow 149
</pre>

You can nest interpolations. You will regret it.

### Raw strings

Triple quotes. No escapes. No interpolation. What you typed is what you get.

<pre class="snippet">
"""hi there"""
</pre>

A triple quote on its own line, whitespace only, is not part of the string.
Indentation in front of the content is kept.

<pre class="snippet">
  """
    Hello world
  """
</pre>

Useful for JSON, markdown, or a hunk of Pigeon you do not want the lexer
to eat.

## Ranges

No dedicated literal. `Num` implements `..` and `...`. Inclusive and
exclusive, in that order.

<pre class="snippet">
3..8    // 3 through 8
4...6   // 4, 5
</pre>

Walk them with `for`. Slice a [list](lists.html) or a string with them.

<pre class="snippet">
var list = ["a", "b", "c", "d", "e"]
System.print(list[1..3])          //> [b, c, d]

var string = "hello pigeon"
System.print(string[-6..-1])      //> pigeon
</pre>

Class [Range][].

[range]: modules/core/range.html

## Null

`null` is the only instance of [Null][]. Methods that return nothing return
this. Absence, not a crash.

[null]: modules/core/null.html

## Object numbers

`#123` is a host object baked into source. At compile time the VM calls
`objectNumberFn` with the integer. The host stuffs a value in slot 0. That
value lives in the constant pool.

No callback, compile error. This is how a C program hands pre-built objects
to a script without a ceremony of setters. Wren did not have this.

<pre class="snippet">
var entity = #42   // host decides what 42 means
</pre>

<br><hr>
<a class="right" href="lists.html">Lists &rarr;</a>
<a href="syntax.html">&larr; Syntax</a>
