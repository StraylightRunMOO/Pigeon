^title CLI Modules

The Pigeon CLI includes the standard library modules for file and stream I/O,
operating system facilities, scheduling, and timers. These modules run in the
CLI host and may rely on platform services such as `liburing` on Linux.

Scripts using these APIs require a host that provides the same modules. A minimal
embedded Pigeon VM does not automatically provide every CLI facility unless the
host builds and registers the standard library.
