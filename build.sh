#!/bin/sh
# Assembles the deployable site in pages/: the static pages as they are, each
# mod's docs built into <mod>/docs/, and the docs home (docs/index.html) with the
# libraries' docs built into docs/<library>/. CI runs this, and so can you:
#   sh build.sh && python3 -m http.server 8000 -d pages
set -e
cd "$(dirname "$0")"

# A local .venv (see README) wins over whatever is on PATH.
z=zensical
[ -x .venv/bin/zensical ] && z="$PWD/.venv/bin/zensical"

rm -rf pages
mkdir pages
rsync -a --exclude='.*' --exclude='/docs/' --exclude='/pages/' \
  --exclude='*.mjs' --exclude='*.sh' --exclude='README.md' ./ pages/

# Builds docs/<name> into <out>, with links back to the site's homepage and to the docs home in
# every page's header. The theme has no slot for either.
docs() {
  (cd "docs/$1" && "$z" build -s)
  mkdir -p "$(dirname "$2")"
  mv "docs/$1/site" "$2"
  find "$2" -name '*.html' -exec perl -0pi -e \
    's|(?=<form class="md-header__option" data-md-component="palette">)|<a class="prism-home" href="/" title="PrismMods homepage"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 7.5 8 3l5.5 4.5M4 6.5V13h8V6.5"/></svg>Home</a><a class="prism-home" href="/docs/" title="All PrismMods docs"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 4.5C6.5 3.4 4.5 3 2.5 3v9c2 0 4 .4 5.5 1.5 1.5-1.1 3.5-1.5 5.5-1.5V3c-2 0-4 .4-5.5 1.5Zm0 0v9"/></svg>Docs</a>|' {} +
  # A redirect from an old address has no header, and forwards at once.
  [ -z "$(find "$2" -name '*.html' ! -exec grep -q 'http-equiv="refresh"' {} \; -exec grep -L prism-home {} +)" ] || { echo "a $1 docs page has no Home button: the theme's header changed" >&2; exit 1; }
}

# A mod's docs live under its page; the libraries' under the docs home, which picks between them.
for mod in sapphire topaz celestine; do docs "$mod" "pages/$mod/docs"; done
mkdir -p pages/docs
cp docs/index.html pages/docs/
for lib in prismlib facet; do docs "$lib" "pages/docs/$lib"; done
