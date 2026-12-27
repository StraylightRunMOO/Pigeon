^title Platform Class

Gone. Wren's CLI reported `Platform.name`, `Platform.isPosix`,
`Platform.isWindows`.

Pigeon does not ship a Platform class. If the host cares which OS it is
standing on, it already knows. Expose it as a foreign method if a script
needs the string.
