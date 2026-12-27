^title Module "io"

Wren's CLI `io` module was File, Directory, Stat, Stdin, Stdout.

Pigeon `io` is readers, writers, and pipes over raw file descriptors.
Files live in `fs`. Standard streams live in `os` as integer fds.

<pre class="snippet">
import "io" for io, Pipe, Reader, Writer
import "os" for os
import "fs" for File

io.writer(os.stdout).writeln("hi")

var p = Pipe.create()
p.write("hello")
p.closeWrite()
System.print(p.readAll())
p.close()
</pre>

The pages under this directory that still describe Directory, Stat, and
Wren `File` are an archive of that older host. Use `fs` and `io`.
