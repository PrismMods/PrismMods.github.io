#!/bin/bash
# Draws the clean pictures of Celestine's own screens:  docs/images/loader/render.sh 1.0.1.0
# Loading screen, menu and crash notice for the Celestine page (clean/page), and the menu alone for its docs (clean/celestine).
# Needs Unity 6000.3, ADOFAI and Celestine installed, and Celestine built once (build.sh) in the checkout beside this one.
# Its Core is built here with the version given; a small window opens twice for a few seconds.
set -euo pipefail
here="$(cd "$(dirname "$0")" >/dev/null && pwd)"
core="$(cd "$here/../../../../Celestine" >/dev/null && pwd)"
bench="${DOCS_BENCH:-$HOME/Library/Caches/PrismDocsBench}-loader"
unity="${UNITY_APP:-$(ls -d /Applications/Unity/Hub/Editor/6000.3.*/Unity.app | tail -1)/Contents/MacOS/Unity}"
game="${ADOFAI_ROOT:-$HOME/Library/Application Support/Steam/steamapps/common/A Dance of Fire and Ice}"
mkdir -p "$bench"/{core/src,core/dist,Assets/Lib,Packages} "$here/../clean/page"

rsync -a --delete --exclude bin --exclude obj "$core/src/Celestine.Core" "$bench/core/src/"
rsync -a "$core/dist/harmonyx" "$bench/core/dist/"
cp -p "$core/Directory.Build.props" "$bench/core/"
styles="$bench/core/src/Celestine.Core/Menu/MenuStyles.cs"
# twice as sharp for the page; the docs menu as on a 1440p screen, where it reads 100%
sed -i '' -E 's/(float ScaleFor\(int screenHeight\) => ).*/\1System.Environment.GetEnvironmentVariable("DOCS_SET") == "docs" ? 1.25f : 2f;/' "$styles"
grep -q 'ScaleFor(int screenHeight) => System.Environment' "$styles"
dotnet build "$bench/core/src/Celestine.Core" -c Release -v q -nologo -p:Version="$1" -o "$bench/core/out" >"$bench/core.log" || { grep error "$bench/core.log"; exit 1; }

cp -p "$bench/core/out/Celestine.Core.dll" "$bench/Assets/Lib/"
cp -p "$game"/celestine/{0HarmonyX,Mono.Cecil,MonoMod.RuntimeDetour,MonoMod.Utils}.dll "$bench/Assets/Lib/"
cp -p "$game/ADanceOfFireAndIce.app/Contents/Resources/Data/Managed/Newtonsoft.Json.dll" "$bench/Assets/Lib/"
cp -p "$here"/*.cs "$bench/Assets/"
cp "$here/../bench-packages.json" "$bench/Packages/manifest.json"
echo '{ "name": "Celestine.Tests" }' > "$bench/Assets/Shots.asmdef"

"$unity" -batchmode -projectPath "$bench" -executeMethod LoaderBuild.Run -logFile "$bench/build.log" ||
  { grep -E 'error CS|Error building|Exception' "$bench/build.log" | sort -u | head -20; exit 1; }
shoot() {   # shoot <set> <folder in clean>: a fresh stand-in for the game's folder each time
  rm -rf "$bench/home"; mkdir -p "$bench/home/celestine/Settings"; cp -R "$game/celestine/Fonts" "$bench/home/celestine/"
  DOCS_SET=$1 DOCS_OUT="$here/../clean/$2" DOCS_HOME="$bench/home" "$bench/Player/Shots.app/Contents/MacOS/"* \
    -screen-fullscreen 0 -screen-width 1920 -screen-height 1200 -logFile "$bench/player.log" >/dev/null &
  local pid=$!
  for _ in $(seq 80); do kill -0 $pid 2>/dev/null || break; sleep 0.5; done
  kill $pid 2>/dev/null || true
  grep -E '^SHOTS |Exception|Error' "$bench/player.log" | head -20
  grep -q '^SHOTS DONE' "$bench/player.log"
}
shoot page page
shoot docs celestine
