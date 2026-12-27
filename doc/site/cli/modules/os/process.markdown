^title Process Class

The Process class lets you work with operating system processes, including the
currently running one.

## Static Methods

### **allArguments**

The list of command-line arguments that were passed when the Pigeon process was
spawned. This includes the Pigeon executable itself, the path to the file being
run (if any), and any other options passed to Pigeon itself.

If you run:

    $ pigeon file.pg arg

This returns:

<pre class="snippet">
System.print(Process.allArguments) //> ["pigeon", "file.pg", "arg"]
</pre>

### **arguments**

The list of command-line arguments that were passed to your program when the
Pigeon process was spawned. This does not include arguments handled by Pigeon
itself.

If you run:

    $ pigeon file.pg arg

This returns:

<pre class="snippet">
System.print(Process.arguments) //> ["arg"]
</pre>