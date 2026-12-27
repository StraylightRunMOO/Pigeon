^title Timer Class

Wren CLI: `Timer.sleep(milliseconds)` paused the current fiber.

Pigeon:

<pre class="snippet">
import "time" for Time, Duration, Timer
Time.sleep(0.25)   // seconds, including fractions
</pre>

`time.Timer` is a stdlib type for measuring elapsed time, not a sleep
primitive. See `src/std/time/time.pg`.
