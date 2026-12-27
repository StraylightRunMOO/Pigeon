^title Classes

Every value is an object. Every object is an instance of a class. `true` is
a [Bool][]. Classes define methods (behavior) and fields (state).

[bool]: modules/core/bool.html

## Defining a class

<pre class="snippet">
class Unicorn {}
</pre>

Empty. Legal. Useless until you give it methods.

## Methods

Name, parameter list, body. Arity is part of the [signature][], so
`prance()`, `prance(where)`, and `prance(where, when)` are three methods.

[signature]: method-calls.html#signature

<pre class="snippet">
class Unicorn {
  prance() {
    System.print("The unicorn prances in a fancy manner!")
  }

  prance(where) {
    System.print("The unicorn prances in %(where).")
  }
}
</pre>

House style for zero arguments: skip the empty `()`. Write a getter.

### Getters

No parameter list, no parens.

<pre class="snippet">
class Unicorn {
  isFancy { true }
}
</pre>

### Setters

`=` and one parenthesized parameter. Convention is `value`. Convention is
not law.

<pre class="snippet">
class Unicorn {
  rider=(value) {
    System.print("I am being ridden by %(value).")
  }
}
</pre>

### Operators

Prefix operators take no list. Infix take one parenthesized operand.
Subscripts put the indexes in `[]`. Subscript setters add `=(value)`.

<pre class="snippet">
class Unicorn {
  - { System.print("Negating a unicorn is weird.") }
  -(other) { System.print("Subtracting %(other) is weirder.") }
  [index] { System.print("Not a list.") }
  [index]=(value) { System.print("Still not a list.") }
}
</pre>

## Method scope and `this`

`.` looks up a method on an object. Inside a method, `this` is that object.

<pre class="snippet">
class Unicorn {
  name { "Francis" }

  printName() {
    System.print(this.name) //> Francis
  }
}
</pre>

`this` outside a method is an error. `this` inside a function *declared in*
a method still refers to the instance. Lua and JavaScript forget. We don't.
A function's closure includes `this`. That is why methods and functions are
different things.

<pre class="snippet">
class Unicorn {
  name { "Francis" }

  printNameThrice() {
    (1..3).each {
      System.print(this.name) //> Francis
    }
  }
}
</pre>

### Implicit `this`

Skip `this.` for a self-send. Name lookup inside a method:

1. Local variable wins.
2. Else, if the name starts lowercase, treat it as a method on `this`.
3. Else, look in the surrounding lexical scope.

Method names are lowercase. Class names are capitalized. That is why the
rule works.

<pre class="snippet">
var shadowed = "surrounding"
var lowercase = "surrounding"
var Capitalized = "surrounding"

class Scope {
  shadowed { "object" }
  lowercase { "object" }
  Capitalized { "object" }

  test() {
    var shadowed = "local"
    System.print(shadowed)     //> local
    System.print(lowercase)    //> object
    System.print(Capitalized)  //> surrounding
  }
}
</pre>

Ruby does something in this neighborhood. We are not sorry.

## Constructors

`construct`, then a name, then a parameter list. `"new"` is not magic. It
is just a popular name. No default constructor. Abstract bases stay
unconstructable until you say otherwise.

<pre class="snippet">
class Unicorn {
  construct new(name, color) {
    System.print("My name is " + name + " and I am " + color + ".")
  }

  construct brown(name) {
    System.print("My name is " + name + " and I am brown.")
  }
}

var fred = Unicorn.new("Fred", "palomino")
var dave = Unicorn.brown("Dave")
</pre>

A constructor is two methods: one on the class that allocates, one
initializer on the instance that runs your body. Inside the body you have
`this`, fields, `super`. The constructor returns the instance. Bare
`return` is fine. `return this` is not. `return` with a value is not.

## Fields

Leading underscore. Implicitly declared by assignment. Read before write
and you get `null`. Looked up on the enclosing class's instance, even
inside a nested function.

<pre class="snippet">
class Rectangle {
  construct new(width, height) {
    _width = width
    _height = height
  }

  area { _width * _height }
  width { _width }
  height { _height }
  width=(value) { _width = value }
}
</pre>

All fields are private. No reading a base class's fields. No reading
another instance's fields, even of your own class. Want it public, write a
getter. Want it writable, write a setter. Forty years of software said
encapsulation helps. We listened.

## Static fields

Two underscores. One slot on the class, shared by every instance. Usable
from instance methods and static methods. Starts as `null`.

<pre class="snippet">
class Foo {
  construct new() {}
  static setFromStatic(a) { __a = a }
  setFromInstance(a) { __a = a }
  static printFromStatic() { System.print(__a) }
}

Foo.printFromStatic()          //> null
Foo.setFromStatic("first")
Foo.printFromStatic()          //> first
</pre>

## Inheritance

Default parent is `Object`. Write `is Superclass` to pick another. Do not
inherit from Bool, Num, String, Range, List. Their bit patterns are not a
suggestion.

Static methods are not inherited. Constructors are not inherited. Each
class decides how it is built. Initializer *bodies* are instance methods,
so `super(...)` inside a constructor works.

<pre class="snippet">
class Unicorn {
  construct new(name) {
    System.print("My name is " + name + ".")
  }
}

class Pegasus is Unicorn {
  construct new(name) {
    super(name)
  }
}

Pegasus.new("Fred") //> My name is Fred
</pre>

## Super

`super.method(...)` calls the superclass implementation. Bare `super(...)`
inside a constructor calls a superclass constructor.

<pre class="snippet">
class Base {
  method() { System.print("base method") }
}

class Derived is Base {
  method() { super.method() }
}
</pre>

## Attributes

<small>experimental. subject to change. currently none of them mean
anything to the VM.</small>

Metadata on a class or method. `#key`, `#key = value`, or
`#group(a, b = true)`. Keys are names. Values are `Name`, `String`, `Bool`,
or `Num`. No expressions. No compile-time evaluation.

Compiled out by default. Bang it for runtime: `#!key`. Then
`YourClass.attributes` is an object with `.self` (class) and `.methods`
(by signature). Ungrouped keys live under `null`. Duplicate keys become a
list, in source order.

<pre class="snippet">
#!key
#ignored
#!group(key=value, key=32, key=false)
class Example {
  #!getter
  getter {}

  #!isStatic = true
  static other() {}
}
</pre>

<br><hr>
<a class="right" href="concurrency.html">Concurrency &rarr;</a>
<a href="functions.html">&larr; Functions</a>
