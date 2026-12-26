#!/bin/bash
# Takes the in-game pictures: ./shots.sh [mods|quartz|quartz-next|loader] [picture ...]
#   no argument: mods (Topaz and Sapphire), quartz and loader (Celestine's menu), every picture.
#   QUARTZ=<folder of a built Quartz mod> takes the place of the installed Quartz, in the quartz runs only.
#   quartz is the released menu, quartz-next the one on Quartz's facet-preview branch.
#   ./shots.sh restore   puts the player's files back after a run that was cut off (each run does it by itself)
# The player's Mods folder and loader settings are renamed into .docs-shots-aside and copies without settings take
# their place; saves and preferences are copied first and put back after. Nothing of the player's is deleted: what a
# run leaves behind is moved into WORK, which keeps the copies, the logs and the proof of the restore.
set -u
HERE="$(cd "$(dirname "$0")" >/dev/null && pwd)"
ROOT="$(cd "$HERE/../../../.." >/dev/null && pwd)"
G="${ADOFAI:-$HOME/Library/Application Support/Steam/steamapps/common/A Dance of Fire and Ice}"
WORK="${WORK:-${TMPDIR:-/tmp}/docs-shots}"
LAUNCH="$ROOT/.claude/skills/adofai-launch/launch.sh"
ASIDE="$G/.docs-shots-aside"; APP=com.7thbeat.adofai; SUPPORT="$HOME/Library/Application Support/$APP"
KEEP=(User UserData PrismStats Options "Save backups" .celestine-playtime celestine/mods-off.json celestine/load-report.json)
mkdir -p "$WORK"

prefs() { defaults export $APP - | plutil -convert xml1 -o - -; }
keys() { python3 -c 'import plistlib,sys; print("\n".join(sorted(plistlib.load(open(sys.argv[1],"rb")))))' "$1"; }

swap() {   # swap <now in place> <the copy from before> <where the run's version goes>
    diff -rq "$2" "$1" >/dev/null && return
    mkdir -p "$(dirname "$3")"; mv "$1" "$3" && cp -Rp "$2" "$1" && echo "put back: $1"
}

restore() {
    [ -d "$ASIDE" ] || return 0
    local back d; back="$(cat "$ASIDE/backup.txt")"
    if pgrep -x ADanceOfFireAndIce >/dev/null; then "$LAUNCH" quit; fi
    if pgrep -x ADanceOfFireAndIce >/dev/null; then echo "a game is still running: nothing restored, run '$0 restore' after it exits"; return 1; fi
    sleep 12   # Steam copies the saves to its cloud right after the exit
    mkdir -p "$back/after/celestine"
    for d in Mods celestine/Settings; do
        [ -e "$ASIDE/$d" ] || continue
        [ ! -e "$G/$d" ] || mv "$G/$d" "$back/after/$d"
        mv "$ASIDE/$d" "$G/$d"
    done
    for d in "${KEEP[@]}"; do swap "$G/$d" "$back/before/$d" "$back/after/$d"; done
    touch "$G/User"/*.sav "$G/User"/*.sav.old   # newer than the run's, so Steam keeps these and not its cloud copy
    swap "$SUPPORT" "$back/before/support" "$back/after/support"
    prefs > "$back/after/prefs.plist"
    defaults import $APP "$back/before/prefs.plist"
    # import leaves the keys that only the run wrote
    comm -13 <(keys "$back/before/prefs.plist") <(keys "$back/after/prefs.plist") | while IFS= read -r k; do defaults delete $APP "$k"; done
    mv "$ASIDE/backup.txt" "$back/after/"; rmdir "$ASIDE/celestine" "$ASIDE"
    prove "$back"
}

sums() { (cd "$1" >/dev/null && find "${@:2}" -type f -exec shasum -a 256 {} + | sort -k2); }

prove() {   # the player's files against the copy made before the run
    local back="$1" bad=0
    sums "$back/before" Mods celestine/Settings "${KEEP[@]}" > "$back/before.sums"
    sums "$G" Mods celestine/Settings "${KEEP[@]}" > "$back/now.sums"
    diff "$back/before.sums" "$back/now.sums" > "$back/difference.txt" || bad=1
    diff -r "$back/before/support" "$SUPPORT" >> "$back/difference.txt" || bad=1
    prefs | diff "$back/before/prefs.plist" - >> "$back/difference.txt" || bad=1
    if [ $bad = 0 ]; then echo "RESTORED: $(wc -l < "$back/now.sums" | tr -d ' ') files and the preferences are identical to $back/before"
    else echo "DIFFERENCES after the restore:"; cat "$back/difference.txt"; return 1; fi
}

build() {
    local m="$G/ADanceOfFireAndIce.app/Contents/Resources/Data/Managed" refs=() d
    for d in "$m"/*.dll; do refs+=("-r:$d"); done
    csc -nologo -nostdlib -noconfig -langversion:latest -target:library -nowarn:0618,0436,1701,1702 -out:"$WORK/DocsShots.dll" \
        "${refs[@]}" "-r:$G/celestine/UnityModManager.dll" "-r:$G/celestine/0Harmony.dll" "$HERE/GameShots.cs" "$HERE/../Bench.cs" || exit 1
    echo 'public static class Broken { public static bool Load(object entry) { throw new System.Exception("This example fails on purpose"); } }' > "$WORK/Broken.cs"
    csc -nologo -nostdlib -noconfig -target:library -out:"$WORK/BrokenExample.dll" "-r:$m/mscorlib.dll" "$WORK/Broken.cs" || exit 1
    python3 "$HERE/level.py" "$WORK/level" || exit 1
}

run() {   # run <mods|quartz|quartz-next|loader> [picture ...]
    local name="$1" d; shift
    if pgrep -fl 'target/(debug|release)/cp-'; then echo "another game is open: try again later"; return 1; fi
    "$LAUNCH" check || return $?
    local back="$WORK/$name-$(date +%H%M%S)" m="$G/Mods" code
    mkdir -p "$back/before/celestine"
    for d in Mods celestine/Settings "${KEEP[@]}"; do cp -Rp "$G/$d" "$back/before/$d" || return 1; done
    cp -Rp "$SUPPORT" "$back/before/support" || return 1
    prefs > "$back/before/prefs.plist"
    cmp -s <(sums "$back/before" Mods) <(sums "$G" Mods) || { echo "the copy of Mods differs"; return 1; }

    mkdir -p "$ASIDE/celestine"; echo "$back" > "$ASIDE/backup.txt"
    trap restore EXIT; trap 'exit 1' INT TERM
    mv "$m" "$ASIDE/Mods"; mv "$G/celestine/Settings" "$ASIDE/celestine/Settings"; mkdir "$G/celestine/Settings"
    # Without the webcam mod, the play counter and an unrelated mod, and with everyone's defaults.
    local out=(--exclude=/CamDisplay --exclude=/Stats --exclude=/EnhancedEffectRemover.dll --exclude='/Quartz/UserData/*.json' --exclude='/Quartz/UserData/*.log'
        --exclude=/Quartz/UserData/Profiles --exclude=/Quartz/UserData/TUF --exclude=/Quartz/UserData/Temp)
    for d in Topaz Sapphire PrismLib; do out+=("--exclude=/$d/*.xml" "--exclude=/$d/*.txt"); done
    [ "$name" != mods ] || out+=(--exclude=/Quartz)
    case "$name" in quartz*) out+=(--exclude=/Topaz --exclude=/Sapphire); [ -z "${QUARTZ:-}" ] || out+=(--exclude=/Quartz) ;; esac
    rsync -a "${out[@]}" "$ASIDE/Mods/" "$m/"
    case "$name" in quartz*) [ -z "${QUARTZ:-}" ] || rsync -a "$QUARTZ/" "$m/Quartz/" ;; esac
    [ ! -d "$m/Sapphire" ] || echo '<?xml version="1.0"?><Settings><AutoCheckUpdates>false</AutoCheckUpdates></Settings>' > "$m/Sapphire/Settings.xml"
    [ ! -d "$m/Quartz" ] || echo '{"IsFirstRun":false,"TourDone":true,"PageTips":false,"Language":"en-US","LanguageAutoDetected":true}' > "$m/Quartz/UserData/Settings.json"
    if [ "$name" = loader ]; then   # and a mod that fails, for the list of those
        mkdir "$m/BrokenExample"; cp "$WORK/BrokenExample.dll" "$m/BrokenExample/"
        echo '{"Id":"BrokenExample","DisplayName":"Broken example","Author":"Example","Version":"1.0.0","ManagerVersion":"0.27.0","AssemblyName":"BrokenExample.dll","EntryMethod":"Broken.Load"}' > "$m/BrokenExample/Info.json"
    else echo '{"openOnStart":false}' > "$G/celestine/Settings/client.json"; fi
    mkdir "$m/DocsShots"; cp "$WORK/DocsShots.dll" "$m/DocsShots/"
    echo '{"Id":"DocsShots","DisplayName":"Example mod","Author":"Example","Version":"1.0.0","ManagerVersion":"0.27.0","AssemblyName":"DocsShots.dll","EntryMethod":"DocsShots.Main.Load"}' > "$m/DocsShots/Info.json"
    { echo "${OUT:-$HERE/../clean}"; echo "$back/shots.log"; echo "$WORK/level/example.adofai"; echo "$name"; [ $# = 0 ] || printf '%s\n' "$@"; } > "$m/DocsShots/run.txt"
    defaults write $APP language English

    "$LAUNCH"; code=$?
    if [ $code = 0 ]; then
        for d in $(seq 100); do pgrep -x ADanceOfFireAndIce >/dev/null || break; sleep 3; done
    else echo "launch: exit $code"; fi
    cp "$G/celestine/Logs"/*.log "$back/" 2>/dev/null
    restore || code=1
    trap - EXIT
    cat "$back/shots.log" 2>/dev/null
    return $code
}

case "${1:-all}" in
restore) restore ;;
all) build; run mods && run quartz && run loader ;;
mods|quartz|quartz-next|loader) build; run "$@" ;;
*) sed -n '2,9p' "$0"; exit 1 ;;
esac
