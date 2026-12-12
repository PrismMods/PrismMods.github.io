#!/bin/sh
# Assembles the deployable site in pages/: the static pages as they are, plus
# each mod's docs built into <mod>/docs/. CI runs this, and so can you:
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
for mod in sapphire topaz; do
  (cd "docs/$mod" && "$z" build -s)
  mv "docs/$mod/site" "pages/$mod/docs"
  # A way back to the site's homepage, in every docs page's header. The theme has no slot for one.
  find "pages/$mod/docs" -name '*.html' -exec perl -0pi -e \
    's|(?=<form class="md-header__option" data-md-component="palette">)|<a class="prism-home" href="/" title="PrismMods homepage"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 7.5 8 3l5.5 4.5M4 6.5V13h8V6.5"/></svg>Home</a>|' {} +
  [ -z "$(find "pages/$mod/docs" -name '*.html' -exec grep -L prism-home {} +)" ] || { echo "a $mod docs page has no Home button: the theme's header changed" >&2; exit 1; }
done
