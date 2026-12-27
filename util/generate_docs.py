#!/usr/bin/env python3
"""Build the Pigeon docs site.

Markdown under doc/site/ becomes HTML. The chrome is a Preact + JSS
bundle from doc/web, compiled with esbuild into doc/site/static/.
"""

import codecs
import fnmatch
import json
import os
import posixpath
import re
import shutil
import subprocess
import sys
import time
import urllib.parse
from datetime import datetime
from http.server import HTTPServer, SimpleHTTPRequestHandler

import markdown

MARKDOWN_HEADER = re.compile(r'#+ ')
FORMAT_ANCHOR = re.compile(r'\?|!|:|/|\*|`')
HEADER_ANCHOR = re.compile(
    r'<h([23])>([\s\S]*?)<a href="#([^"]+)" name="[^"]*" class="header-anchor">#</a>\s*</h\1>'
)

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = os.path.join(ROOT, 'doc', 'site')
WEB = os.path.join(ROOT, 'doc', 'web')
OUT = os.path.join(ROOT, 'build', 'docs')
DOCS_TEMPLATE = os.path.join(WEB, 'template.html')
TRY_TEMPLATE = os.path.join(WEB, 'try.html')
TOKENS_CSS = os.path.join(WEB, 'src', 'tokens.css')


class RootedHTTPServer(HTTPServer):
  def __init__(self, base_path, *args, **kwargs):
    HTTPServer.__init__(self, *args, **kwargs)
    self.RequestHandlerClass.base_path = base_path


class RootedHTTPRequestHandler(SimpleHTTPRequestHandler):
  def translate_path(self, path):
    format_files(True)
    path = posixpath.normpath(urllib.parse.unquote(path))
    words = filter(None, path.split('/'))
    path = self.base_path
    for word in words:
      drive, word = os.path.splitdrive(word)
      head, word = os.path.split(word)
      if word in (os.curdir, os.pardir):
        continue
      path = os.path.join(path, word)
    return path


def ensure_dir(path):
  os.makedirs(path, exist_ok=True)


def is_up_to_date(path, out_path):
  if not os.path.exists(out_path):
    return False
  return os.path.getmtime(path) < os.path.getmtime(out_path)


def prefix_for(rel_path):
  depth = rel_path.count('/')
  if depth == 0:
    return './'
  return '../' * depth


def fill(template, fields):
  out = template
  for key, value in fields.items():
    out = out.replace('{{' + key + '}}', value)
  return out


def load_theme_css():
  with codecs.open(TOKENS_CSS, encoding='utf-8') as f:
    return f.read()


def build_frontend():
  if not os.path.exists(os.path.join(WEB, 'package.json')):
    return
  npm = shutil.which('npm')
  if not npm:
    print('npm not found; skip frontend bundle')
    return
  node_modules = os.path.join(WEB, 'node_modules')
  if not os.path.exists(node_modules):
    subprocess.check_call([npm, 'ci'], cwd=WEB)
  subprocess.check_call([npm, 'run', 'build'], cwd=WEB)


def format_file(rel_path, skip_up_to_date):
  in_path = os.path.join(SITE, rel_path)
  out_rel = os.path.splitext(rel_path)[0] + '.html'
  out_path = os.path.join(OUT, out_rel)
  is_try = rel_path.startswith('try' + os.sep) or rel_path == 'try.markdown'
  template_path = TRY_TEMPLATE if is_try else DOCS_TEMPLATE

  if (skip_up_to_date and
      is_up_to_date(in_path, out_path) and
      is_up_to_date(template_path, out_path) and
      is_up_to_date(TOKENS_CSS, out_path)):
    return

  title = ''
  contents = ''
  with codecs.open(in_path, 'r', encoding='utf-8') as input:
    for line in input:
      stripped = line.lstrip()
      indentation = line[:len(line) - len(stripped)]
      if stripped.startswith('^'):
        command, _, args = stripped.rstrip('\n').lstrip('^').partition(' ')
        args = args.strip()
        if command == 'title':
          title = args
        else:
          print('UNKNOWN COMMAND:', command, args)
      elif MARKDOWN_HEADER.match(stripped):
        index = stripped.find(' ')
        headertype = stripped[:index]
        header = stripped[index:].strip()
        anchor = FORMAT_ANCHOR.sub('', header.lower().replace(' ', '-'))
        contents += indentation + headertype
        contents += '{1} <a href="#{0}" name="{0}" class="header-anchor">#</a>\n'.format(
            anchor, header)
      else:
        contents += line

  html = markdown.markdown(contents, extensions=['def_list', 'smarty', 'tables'])
  html = html.replace('<span class="c1">//&gt; ', '<span class="output">')
  html = html.replace('<span class="c1">//&amp;gt; ', '<span class="output">')
  html = html.replace('<span class="c1">//! ', '<span class="error">')
  html = HEADER_ANCHOR.sub(
      r'<h\1 id="\3">\2<a href="#\3" class="header-anchor">#</a></h\1>',
      html)

  prefix = prefix_for(rel_path.replace('\\', '/'))
  page_path = out_rel.replace('\\', '/')
  meta = json.dumps({
    'prefix': prefix,
    'path': page_path,
    'title': title,
  }, ensure_ascii=False)

  with codecs.open(template_path, encoding='utf-8') as f:
    page_template = f.read()

  page_title = title if title else 'Pigeon'
  html_out = fill(page_template, {
    'TITLE': page_title,
    'PREFIX': prefix,
    'META': meta,
    'HTML': html,
    'THEME_CSS': load_theme_css(),
  })

  ensure_dir(os.path.dirname(out_path))
  with codecs.open(out_path, 'w', encoding='utf-8') as out:
    out.write(html_out)
  print('Built', rel_path)


def copy_static():
  rss_src = os.path.join(SITE, 'blog', 'rss.xml')
  if os.path.exists(rss_src):
    ensure_dir(os.path.join(OUT, 'blog'))
    shutil.copy2(rss_src, os.path.join(OUT, 'blog', 'rss.xml'))

  static = os.path.join(SITE, 'static')
  for root, dirnames, filenames in os.walk(static):
    for filename in filenames:
      source = os.path.join(root, filename)
      dest = os.path.join(OUT, filename)
      if os.path.exists(dest) and os.path.getmtime(source) < os.path.getmtime(dest):
        continue
      shutil.copy2(source, dest)
      print('Copied', filename)


def format_files(skip_up_to_date):
  for root, dirnames, filenames in os.walk(SITE):
    for filename in fnmatch.filter(filenames, '*.markdown'):
      rel = os.path.relpath(os.path.join(root, filename), SITE)
      format_file(rel, skip_up_to_date)
  copy_static()


def run_server():
  port = 8000
  server = RootedHTTPServer(OUT, ('localhost', port), RootedHTTPRequestHandler)
  print('Serving at port', port)
  server.serve_forever()


def main():
  os.chdir(ROOT)
  build_frontend()
  if os.path.exists(OUT):
    shutil.rmtree(OUT)
  ensure_dir(OUT)
  format_files(False)
  open(os.path.join(OUT, '.nojekyll'), 'a').close()

  if len(sys.argv) == 2 and sys.argv[1] == '--serve':
    run_server()
  if len(sys.argv) == 2 and sys.argv[1] == '--watch':
    while True:
      format_files(True)
      time.sleep(0.3)


if __name__ == '__main__':
  main()
