#!/bin/bash
# Draws the clean pictures of Celestine Client:  docs/images/client/render.sh
# Needs macOS with Xcode's tools and the CelestineClient checkout (CLIENT_WEB names its app/web folder).
set -euo pipefail
here="$(cd "$(dirname "$0")" >/dev/null && pwd)"
from="${CLIENT_WEB:-$here/../../../../CelestineClient/.claude/worktrees/main/app/web}"
work="$(mktemp -d)"
trap 'rm -rf "$work"' EXIT
cp -R "$from" "$work/web"
cat "$here/data.js" >> "$work/web/mock.js"
mkdir -p "$here/../clean/celestine"
swiftc -O -o "$work/shots" "$here/shots.swift"
"$work/shots" "$work/web" "$here/../clean/celestine"
