^title Pigeon CLI Usage

---

Build the CLI with CMake:

<pre class="snippet" data-lang="bash">
cmake -B build
cmake --build build --target pigeon_cli
</pre>

The resulting executable is `build/bin/pigeon` (`pigeon.exe` on Windows).

### Interactive mode

Run `pigeon` without arguments to start the interactive interpreter. Enter code
at the prompt and use Ctrl-C or Ctrl-D to exit.

<pre class="snippet">
System.print("Hello, world!")
</pre>

Or try a loop:

<pre class="snippet">
for (i in 1..10) System.print("Counting up %(i)")
</pre>

### Running scripts

Pass a `.pg` source file to the executable. Create `my_script.pg`:

<pre class="snippet">
for (yPixel in 0...24) {
  var y = yPixel / 12 - 1
  for (xPixel in 0...80) {
    var x = xPixel / 30 - 2
    var x0 = x
    var y0 = y
    var iter = 0
    while (iter < 11 && x0 * x0 + y0 * y0 <= 4) {
      var x1 = (x0 * x0) - (y0 * y0) + x
      var y1 = 2 * x0 * y0 + y
      x0 = x1
      y0 = y1
      iter = iter + 1
    }
    System.write(" .-:;+=xX$& "[iter])
  }
  System.print("")
}
</pre>

Now run:

<pre class="snippet" data-lang="bash">
./build/bin/pigeon my_script.pg
</pre>

Arguments after the script path are available through the `Process` class.
