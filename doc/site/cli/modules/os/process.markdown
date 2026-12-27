^title Process Class

Gone. Wren's CLI exposed `Process.arguments` and `Process.allArguments`.

Pigeon:

<pre class="snippet">
import "os" for os
System.print(os.args)
os.exit(0)
</pre>

`os.args` is the argument list the host passed in, including the executable
name. Environment is `os.env(key)` (`null` if unset). Termination is
`os.exit(code)`.
