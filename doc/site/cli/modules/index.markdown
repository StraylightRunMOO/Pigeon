^title CLI Modules

The CLI registers the Pigeon stdlib. Import it. Do not look for Wren's
`Process`, `Scheduler`, or CLI-only `File`.

See the [module index](../../modules) for the table. Short version:

<pre class="snippet">
import "os" for os
import "fs" for File
import "io" for io
import "time" for Time, Duration

System.print(os.args)
io.writer(os.stdout).writeln("hello")
File.write("out.txt", "hello")
Time.sleep(0.01)
</pre>

Pages under this directory that still name Directory, Stat, Process, or
Scheduler are leftovers from Wren's CLI host. The types they describe are
not in Pigeon. Use `fs`, `os`, `io`, and `time`.
