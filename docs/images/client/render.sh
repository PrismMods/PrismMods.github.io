#!/bin/bash
# Draws the clean pictures of Celestine Client:  docs/images/client/render.sh
# With "page": those of the Celestine page, into clean/page. Its tour (celestine/index.html) points at places in them.
# Needs macOS with Xcode's tools and the CelestineClient checkout (CLIENT_WEB names its app/web folder).
set -euo pipefail
here="$(cd "$(dirname "$0")" >/dev/null && pwd)"
from="${CLIENT_WEB:-$here/../../../../CelestineClient/.claude/worktrees/main/app/web}"
work="$(mktemp -d)"
trap 'rm -rf "$work"' EXIT
cp -R "$from" "$work/web"
set=${1:-docs} out="$here/../clean/celestine"
[ "$set" != page ] || { cat "$here/page.js" >> "$work/web/mock.js"; out="$here/../clean/page"; }
cat "$here/data.js" >> "$work/web/mock.js"
mkdir -p "$out"
swiftc -O -o "$work/shots" "$here/shots.swift"
"$work/shots" "$work/web" "$out" "$set"
