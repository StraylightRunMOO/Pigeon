^title Contributing

The VM, stdlib, CLI, tests, and this site live in
[one repository][github]. Bugs and patches welcome. Credit goes in
`AUTHORS`, not in the commit trailer.

## Build and test

[Get it building](getting-started.html), then run the suite before and after
you touch anything:

<pre class="snippet" data-lang="bash">
cmake -B build -DCMAKE_BUILD_TYPE=Debug
cmake --build build
python3 util/test.py
</pre>

The harness is `build/bin/pigeon_test`. Tests are `.pg` files with
`// expect:` comments. Copy an existing one. Do not invent a framework.

Language benches vs current Wren:

<pre class="snippet" data-lang="bash">
./util/setup_wren.sh
python3 util/compare_vms.py
</pre>

Ten trials, best time kept. The published sheet is
[performance.html](performance.html).

## Code

Focused diffs. C11, two-space indent, K&R braces, `pigeonCamelCase()`,
`PascalCase` types, `PIGEON_UPPER_CASE` macros. Names are Pigeon names.
Wren compatibility shims are gone; do not put them back. Add tests for
behavior you change.

## Docs

Markdown and HTML templates under `doc/site`. Build:

<pre class="snippet" data-lang="bash">
python3 util/generate_docs.py
</pre>

Output lands in `build/docs/`. Preview with `python3 -m http.server` from
there. `--watch` rebuilds on save. Historical blog posts, RFCs, and the
pre-0.5 changelog are an archive. Leave them labeled as such.

Stdlib `.pg.inc` files are generated. Never edit them by hand:

<pre class="snippet" data-lang="bash">
python3 util/pigeon_to_c_string.py src/std/io/io.pg.inc src/std/io/io.pg
</pre>

Output path first. Input path second.

## Help

[Issues][issue] for bugs and proposals. [Pull requests][] for code.
`LICENSE` and `AUTHORS` are the legal roost.

[github]: https://github.com/StraylightRunMOO/pigeon
[issue]: https://github.com/StraylightRunMOO/pigeon/issues
[pull request]: https://github.com/StraylightRunMOO/pigeon/pulls
