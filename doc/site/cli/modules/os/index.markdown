^title Module "os"

Wren's CLI `os` module was `Platform` and `Process`.

Pigeon `os` is standard fds, arguments, environment, and exit.

<pre class="snippet">
import "os" for os

System.print(os.args)
System.print(os.env("HOME"))
io.writer(os.stdout).writeln("fd %(os.stdout)")
</pre>

`Stdin`, `Stdout`, `Stderr` are the integers 0, 1, 2. Wrap them with
`io.reader` / `io.writer`. There is no `Process` class and no `Platform`
class. Probe the host from C if you need the OS name.
