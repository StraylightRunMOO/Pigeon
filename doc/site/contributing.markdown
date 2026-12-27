^title Contributing

Pigeon's VM, standard library, CLI, tests, and documentation are developed
together in [the project repository][github]. Contributions and bug reports are
welcome.

## Building and testing

Follow the [getting started guide](getting-started.html#building-pigeon), then
run the complete test suite before and after your changes:

<pre class="snippet" data-lang="bash">
cmake -B build -DCMAKE_BUILD_TYPE=Debug
cmake --build build
python3 util/test.py
</pre>

The test executable is `build/bin/pigeon_test`. Tests use `.pg` files with
expectation comments; see the existing suites under `test/` for examples.

## Contributing code

Use focused changes and follow the surrounding style: C11, two-space
indentation, K&R braces, `pigeonCamelCase()` functions, `PascalCase` types, and
`PIGEON_UPPER_CASE` macros. Add or update tests for behavior changes. Public and
internal names use Pigeon terminology.

## Hacking on docs

Site sources live under `doc/site` and are written in Markdown and HTML
templates. Generate the static site with Python 3:

<pre class="snippet" data-lang="bash">
python3 util/generate_docs.py
</pre>

This generates the site in `build/docs/`. To preview it locally:

<pre class="snippet" data-lang="bash">
cd build/docs
python3 -m http.server
</pre>

The generator also supports `--watch` to rebuild when source files change.
Update links when renaming a page or active asset. Historical blog posts, RFCs,
and older changelog entries are preserved as an archive.

## Getting help

Use the [issue tracker][issue] for bugs and proposals, and open a [pull request][]
for changes. License and author attribution are in `LICENSE` and `AUTHORS`.

[github]: https://github.com/StraylightRunMOO/pigeon
[issue]: https://github.com/StraylightRunMOO/pigeon/issues
[pull request]: https://github.com/StraylightRunMOO/pigeon/pulls
