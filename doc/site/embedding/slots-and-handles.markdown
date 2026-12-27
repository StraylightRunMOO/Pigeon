^title Slots and Handles

With `pigeonInterpret()`, we can execute code, but that code can't do anything
particularly interesting. By default, the VM is isolated from the rest of the
world, so pretty much all it can do is turn your laptop into a lap warmer.

To make our Pigeon code *useful*, the VM needs to communicate with the outside
world. Pigeon uses a single unified set of functions for passing data into and out
of the VM. These functions are based on two fundamental concepts: **slots** and
**handles**.

## The Slot Array

When you want to send data to Pigeon, read data from it, or generally monkey
around with Pigeon objects from C, you do so by going through an array of slots.
Think of it as a shared message board that both the VM and your C code leave
notes on for the other side to process.

The array is zero-based, and each slot can hold a value of any type. It is
dynamically sized, but it's your responsibility to ensure there are enough slots
*before* you use them. You do this by calling:

<pre class="snippet" data-lang="c">
pigeonEnsureSlots(PigeonVM* vm, int slotCount);
</pre>

This grows the slot array if needed to ensure that many slots are available. If
it's already big enough, this does nothing. You'll typically call this once
before populating the slots with data that you want to send to Pigeon.

<pre class="snippet" data-lang="c">
pigeonEnsureSlots(vm, 4);
// Can now use slots 0 through 3, inclusive.
</pre>

After you ensure an array of slots, you can only rely on them being there until
you pass control back to Pigeon. That includes calling `pigeonCall()` or
`pigeonInterpret()`, or returning from a [foreign method][].

[foreign method]: calling-c-from-pigeon.html

If you read or write from a slot that you haven't ensured is valid, Pigeon makes
no guarantees about what will happen. I've heard rumors of smoke and feathers
flying out of a user's computer.

If you want to see how big the slot array is, use:

<pre class="snippet" data-lang="c">
int pigeonGetSlotCount(PigeonVM* vm);
</pre>

It returns the number of slots in the array. Note that this may be higher than
the size you've ensured. Pigeon reuses the memory for this array when possible,
so you may get one bigger than you need if it happened to be laying around.

When Pigeon [calls your C code][] and passes data to you, it ensures there are
enough slots for the objects it is sending you.

[calls your c code]: calling-c-from-pigeon.html

### Writing slots

Once you have some slots, you store data in them using a number of functions all
named `pigeonSetSlot<type>()` where `<type>` is the kind of data. We'll start with
the simple ones:

<pre class="snippet" data-lang="c">
void pigeonSetSlotBool(PigeonVM* vm, int slot, bool value);
void pigeonSetSlotDouble(PigeonVM* vm, int slot, double value);
void pigeonSetSlotNull(PigeonVM* vm, int slot);
</pre>

Each of these takes a primitive C value and converts it to the corresponding
[Pigeon value][]. (Since Pigeon's [native number type][] *is* a double, there's not
really much *conversion* going on, but you get the idea.)

[pigeon value]: ../values.html
[native number type]: ../values.html#numbers

You can also pass string data to Pigeon:

<pre class="snippet" data-lang="c">
void pigeonSetSlotBytes(PigeonVM* vm, int slot,
                      const char* bytes, size_t length);

void pigeonSetSlotString(PigeonVM* vm, int slot,
                       const char* text);
</pre>

Both of these copy the bytes into a new [String][] object managed by Pigeon's
garbage collector, so you can free your copy of it after you call this. The
difference between the two is that `pigeonSetSlotBytes()` takes an explicit
length. Since Pigeon strings may contain arbitrary byte values, including the null
byte, this lets you pass those in. It's also a little faster to use this for
regular strings if you happen to know the length. The latter calculates the
length of the string using `strlen()`.

[string]: ../values.html#strings

### Reading slots

You can, of course, also pull data out of slots. Here are the simple ones:

<pre class="snippet" data-lang="c">
bool pigeonGetSlotBool(PigeonVM* vm, int slot);
double pigeonGetSlotDouble(PigeonVM* vm, int slot);
</pre>

These take a Pigeon value of the corresponding type and convert it to its raw C
representation. For strings, we have:

<pre class="snippet" data-lang="c">
const char* pigeonGetSlotString(PigeonVM* vm, int slot);
const char* pigeonGetSlotBytes(PigeonVM* vm, int slot,
                             int* length);
</pre>

These return a pointer to the first byte of the string. If you want to know the
length, the latter stores it in the variable pointed to by `length`. Both of
these return a direct pointer to the bytes managed by Pigeon. You should not hold
on to this pointer for long. Pigeon does not promise that it won't move or free
the data.

With these functions, you are going from dynamically typed Pigeon data to
statically typed C. It's up to *you* to ensure that you read a value as the
correct type. If you read a number from a slot that currently holds a string,
you're gonna have a bad time.

Fortunately, you usually know what type of data you have in a slot. If not, you
can ask:

<pre class="snippet" data-lang="c">
PigeonType pigeonGetSlotType(PigeonVM* vm, int slot);
</pre>

This returns an enum defining what type of value is in the slot. It only covers
the primitive values that are supported by the C API. Things like ranges and
instances of classes come back as `PIGEON_TYPE_UNKNOWN`. If you want to move that
kind of data between Pigeon and C, you'll have to pull the object apart into
simple primitive values first or use a [foreign class][].

[foreign class]: storing-c-data.html

### Looking up variables

There are a few other utility functions that move data into and out of slots.
Here's the first:

<pre class="snippet" data-lang="c">
void pigeonGetVariable(PigeonVM* vm, const char* module,
                     const char* name, int slot);
</pre>

This looks up a top level variable with the given name in the module with the
given name and stores its value in the given slot. Note that classes are just
objects stored in variables too, so you can use this to look up a class by its
name. Handy for calling static methods on it.

Like any method that works with strings, this one is a bit slow. It has to hash
the name and look it up in the module's string table. You might want to avoid
calling this in the middle of a hot loop where performance is critical. Instead,
it's faster to look up the variable once outside the loop and store a reference
to the object using a [handle](#handles).

### Working with lists

The slot array is fine for moving a fixed number of objects between Pigeon and
C, but sometimes you need to shuttle a larger or dynamically-sized ball of
stuff. [List objects][lists] work well for that, so the C API lets you work
with them directly.

[lists]: ../lists.html

You can create a new empty list from C using:

<pre class="snippet" data-lang="c">
void pigeonSetSlotNewList(PigeonVM* vm, int slot);
</pre>

It stores the resulting list in the given slot. If you have a list in a
slot&mdash;either one you created from C or from Pigeon&mdash;you can add elements
to it using:

<pre class="snippet" data-lang="c">
void pigeonInsertInList(PigeonVM* vm, int listSlot, int index,
                      int elementSlot);
</pre>

That's a lot of int parameters:

* `listSlot` is the slot where the list object is stored. That's the list you'll
  be modifying. If you created the list from C, it will be the slot you passed
  to `pigeonSetSlotNewList()`.

* `index` is the index within the list where you want to insert the element.
  Just like from within Pigeon, you can use a negative number to count back from
  the end, so `-1` appends to the list.

* `elementSlot` identifies the slot where the value you want to insert in the
  list can be found.

This API means getting a value from C into a list is a two step operation. First
you move the value into a slot, then you take it from the slot and insert it in
the list. This is kind of tedious, but it lets us use the same set of functions
for moving values into slots of each primitive type. Otherwise, we'd need
`pigeonInsertInListDouble()`, `pigeonInsertInListBool()`, etc.

## Handles

Slots are pretty good for shuttling primitive data between C and Pigeon, but they
have two limitations:

1. **They are short-lived.** As soon as you execute some more Pigeon code, the
    slot array is invalidated. You can't use a slot to persistently keep track
    of some object.

2. **They only support primitive types.** A slot can hold a value of any type,
    but the C API we've seen so far doesn't let you *do* anything with values
    that aren't simple primitive ones. If you want to grab a reference to,
    say, an instance of some class, how do you do it?

To address those, we have handles. A handle wraps a reference to an object of
any kind&mdash;strings, numbers, instances of classes, collections, whatever.
You create a handle using this:

<pre class="snippet" data-lang="c">
PigeonHandle* pigeonGetSlotHandle(PigeonVM* vm, int slot);
</pre>

This takes the object stored in the given slot, creates a new PigeonHandle to wrap
it, and returns a pointer to it back to you. You can send that wrapped object
back to Pigeon by calling:

<pre class="snippet" data-lang="c">
void pigeonSetSlotHandle(PigeonVM* vm, int slot, PigeonHandle* handle);
</pre>

Note that this doesn't invalidate your PigeonHandle. You can still keep using it.

### Retaining and releasing handles

A handle is an opaque wrapper around an object of any type, but just as
important, it's a *persistent* one. When Pigeon gives you a pointer to a
PigeonHandle, it guarantees that that pointer remains valid. You can keep it
around as long as you want. Even if a garbage collection occurs, Pigeon will
ensure the handle and the object it wraps are kept safely in memory.

Internally, Pigeon keeps a list of all of the PigeonHandles that have been created.
That way, during garbage collection, it can find them all and make sure their
objects aren't freed. But what if you don't want it to be kept around any more?
Since C relies on manual memory management, PigeonHandle does too. When you are
done with one, you must explicitly release it by calling:

<pre class="snippet" data-lang="c">
void pigeonReleaseHandle(PigeonVM* vm, PigeonHandle* handle);
</pre>

This does not immediately delete the wrapped object&mdash;after all, there may
be other references to the same object in the program. It just invalidates the
PigeonHandle wrapper itself. After you call this, you cannot use that pointer
again.

You must release every PigeonHandle you've created before shutting down the VM.
Pigeon warns you if you don't, since it implies you've probably leaked a resource
somewhere.

Now we know how to pass values between Pigeon and C, but we don't know how to
actually *do* anything with them. Next, we'll learn how to use slots to pass
parameters to a Pigeon method from C...

<a class="right" href="calling-pigeon-from-c.html">Calling Pigeon from C &rarr;</a>
<a href="index.html">&larr; Introduction</a>
