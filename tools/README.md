# Pigeon Tools

This directory contains useful tools for working with Pigeon.

## pigeon - Interactive REPL

A full-featured Read-Eval-Print Loop for experimenting with Pigeon code interactively.

### Building

The REPL is built automatically when you build the Pigeon project with CMake:

```bash
mkdir build && cd build
cmake ..
cmake --build .
```

The REPL binary will be located at `build/bin/pigeon`.

### Usage

#### Interactive Mode

Simply run the REPL:

```bash
./build/bin/pigeon
```

You'll see a welcome banner and prompt where you can enter Pigeon expressions and statements:

```
pigeon> 2 + 2
4

pigeon> var x = 10

pigeon> x * 5
50

pigeon> System.print("Hello!")
Hello!

pigeon> [1, 2, 3].map {|n| n * 2 }
```

#### Execute a File Then Enter REPL

You can execute a Pigeon file and then enter the REPL with that context:

```bash
./build/bin/pigeon my_script.pg
```

### Commands

The REPL supports several dot commands:

- `.help` - Show help message with all available commands
- `.quit` / `.exit` / `.q` - Exit the REPL
- `.clear` / `.cls` - Clear the screen
- `.reset` - Reset the VM and clear all state
- `.vars` - Show defined variables (not yet implemented)

### Features

**Expression Auto-Print**: Simple expressions without semicolons are automatically printed:
```
pigeon> 10 + 20
30
```

**Multi-line Input**: The REPL automatically detects incomplete blocks and allows multi-line input:
```
pigeon> class Point {
....>   construct new(x, y) {
....>     _x = x
....>     _y = y
....>   }
....> }
```

**Syntax Highlighting**: Output uses ANSI colors for better readability:
- Cyan prompts
- Green output
- Red errors
- Gray info messages

**Command History**: Previous commands are stored (up to 100 entries)

**Statement Support**: Both statements and expressions work:
```
pigeon> var x = 5         // Statement
pigeon> x + 10            // Expression - prints 15
pigeon> if (x > 3) System.print("yes")   // Statement
yes
```

### Tips

- Type expressions without semicolons to see their results
- Use curly braces `{}` for multi-line code blocks
- Use `.reset` to start fresh without restarting the REPL
- Press Ctrl+C (or Ctrl+D) to exit

### Examples

```bash
# Basic arithmetic
pigeon> 2 + 2 * 3
8

# Variables
pigeon> var name = "Pigeon"
pigeon> "Hello, " + name + "!"
Hello, Pigeon!

# Lists and functional operations
pigeon> var nums = [1, 2, 3, 4, 5]
pigeon> nums.map {|n| n * n }

# Classes
pigeon> class Greeter {
....>   construct new(name) { _name = name }
....>   greet() { System.print("Hello, " + _name) }
....> }
pigeon> var g = Greeter.new("World")
pigeon> g.greet()
Hello, World
```

### Future Enhancements

Potential improvements for the REPL:

- [ ] Variable inspection (`.vars` command)
- [ ] Command history with up/down arrow keys
- [ ] Tab completion for identifiers
- [ ] Syntax highlighting for input
- [ ] Save/load session state
- [ ] Better multi-line editing
- [ ] Help command with examples
