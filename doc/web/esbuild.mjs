#!/usr/bin/env node
import * as esbuild from 'esbuild'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const root = dirname(fileURLToPath(import.meta.url))
const watch = process.argv.includes('--watch')

const ctx = await esbuild.context({
  absWorkingDir: root,
  entryPoints: {
    site: 'src/docs.jsx',
    try: 'src/try.jsx'
  },
  bundle: true,
  minify: true,
  sourcemap: false,
  outdir: join(root, '../site/static'),
  entryNames: '[name]',
  jsx: 'automatic',
  jsxImportSource: 'preact',
  target: ['es2020'],
  format: 'iife',
  logLevel: 'info'
})

if (watch) {
  await ctx.watch()
  console.log('watching doc/web…')
} else {
  await ctx.rebuild()
  await ctx.dispose()
}
