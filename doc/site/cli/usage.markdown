^title Pigeon CLI Usage

<pre class="snippet" data-lang="bash">
cmake -B build
cmake --build build --target pigeon_cli
</pre>

The binary is `build/bin/pigeon` (`pigeon.exe` on Windows).

### REPL

No arguments. Type code. Ctrl-C or Ctrl-D to leave. Dot commands: `.help`,
`.quit`, `.clear`, `.reset`.

<pre class="snippet">
pigeon> 2 + 2
4
pigeon> var add = fn (a, b) { a + b }
pigeon> add(2, 3)
5
</pre>

### Scripts

Pass a `.pg` file. Arguments after the path are `os.args`.

<pre class="snippet">
import "os" for os
System.print(os.args)
</pre>

<pre class="snippet" data-lang="bash">
./build/bin/pigeon my_script.pg
./build/bin/pigeon my_script.pg -- extra
</pre>

Wren called this `Process.arguments`. That class is gone.

A tiny Mandelbrot, because every language needs one:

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
