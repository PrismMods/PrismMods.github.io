#!/bin/bash
# Draws the clean pictures of one mod's menus for the docs:  docs/images/render.sh topaz 1.5.0
# Needs Unity 6000.3, ADOFAI and Celestine installed, and the mod built (Release) in the checkout beside this one.
# The Unity project is made in $DOCS_BENCH and runs without a window. Pictures go to docs/images/clean/<mod>/;
# callouts.py turns them into the ones the pages show.
set -euo pipefail
here="$(cd "$(dirname "$0")" >/dev/null && pwd)"
repos="$(cd "$here/../../.." >/dev/null && pwd)"
mod=$1 version=$2
bench="${DOCS_BENCH:-$HOME/Library/Caches/PrismDocsBench}"
unity="${UNITY_APP:-$(ls -d /Applications/Unity/Hub/Editor/6000.3.*/Unity.app | tail -1)/Contents/MacOS/Unity}"
game="${ADOFAI_ROOT:-$HOME/Library/Application Support/Steam/steamapps/common/A Dance of Fire and Ice}"
managed="$game/ADanceOfFireAndIce.app/Contents/Resources/Data/Managed"

mkdir -p "$bench"/{Assets/Bench,Packages,ProjectSettings,celestine} "$here/clean/$mod"
cp -p "$here"/*.cs "$repos/Facet/Facet/bin/Release/netstandard2.1/Facet.0.2.dll" "$bench/Assets/Bench/"
cp -R "$game/celestine/Fonts" "$bench/celestine/"   # the menus' own face, which the mods look for above the data folder
cat > "$bench/Assets/Bench/Bench.asmdef" <<'A'
{ "name": "DocsBench", "references": ["Unity.TextMeshPro", "UnityEngine.UI"], "autoReferenced": true }
A
[ -f "$bench/Packages/manifest.json" ] || cp "$here/bench-packages.json" "$bench/Packages/manifest.json"

if [ ! -d "$bench/Assets/TextMesh Pro" ]; then   # Unity's own text settings, without which TextMesh Pro throws
  "$unity" -batchmode -quit -projectPath "$bench" -logFile "$bench/import.log" -importPackage \
    "${unity%/MacOS/Unity}/Resources/PackageManager/BuiltInPackages/com.unity.ugui/Package Resources/TMP Essential Resources.unitypackage"
fi

rm -f "$bench/Assets/Bench/"{MyModSuite.cs,PrismLib.UI.dll,Newtonsoft.Json.dll}
[ "$mod" != prismlib ] || cp -p "$here/prismlib/MyModSuite.cs" "$repos/PrismLib/PrismLib.UI/bin/Release/PrismLib.UI.dll" "$managed/Newtonsoft.Json.dll" "$bench/Assets/Bench/"

case $mod in
  topaz) class=Topaz dirs="$repos/Topaz/Topaz/bin/Release:$repos/Topaz/lib" ;;
  prismlib) class=PrismLib dirs="$repos/PrismLib/PrismLib/bin/Release:$repos/PrismLib/PrismLib.UI/bin/Release:$repos/Topaz/Topaz/bin/Release:$repos/Topaz/lib" ;;
  facet) class=Facet dirs="$repos/Facet/Facet/bin/Release/netstandard2.1" ;;
  *) echo "no pictures for $mod"; exit 2 ;;
esac
export DOCS_OUT="$here/clean/$mod" DOCS_MOD=$class DOCS_VERSION=$version DOCS_LIBS="$dirs:$game/celestine:$managed"
log="$bench/render-$mod.log"
"$unity" -batchmode -projectPath "$bench" -executeMethod Bench.Run -logFile "$log" &
pid=$!
trap 'kill $pid 2>/dev/null' EXIT INT TERM
( sleep 240; kill $pid ) >/dev/null 2>&1 & guard=$!   # a compile error or a stuck window leaves the editor open
wait $pid || true
pkill -P $guard 2>/dev/null || true; kill $guard 2>/dev/null || true
grep -E '^BENCH |error CS' "$log" | sort -u | head -40 || true
echo "log: $log"
grep -q "^BENCH DONE failed=0" "$log"   # the editor's own exit code also reports faults of its services
