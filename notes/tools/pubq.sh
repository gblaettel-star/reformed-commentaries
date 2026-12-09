#!/bin/bash
# usage: notes/tools/pubq.sh "Title" "description" editfile [editfile...]
# Pulls, applies the edit files (a *.raw.py file is run as plain Python), then publishes once with publish.sh.
# Lines in $TRAILER (e.g. Co-Authored-By) are added to the end of the commit message.
# If an edit file fails, the data folder is restored and nothing is published.
T="$(cd "$(dirname "$0")" && pwd)"; cd "$T/../.." || exit 1
Title="$1"; Desc="$2"; shift 2
git pull -q || { echo "PULL FAILED"; exit 1; }
for f in "$@"; do case "$f" in *.raw.py) R="python3 $f";; *) R="python3 $T/apply.py $f";; esac; $R >/dev/null || { echo "APPLY FAILED $f"; git checkout -- data; exit 1; }; done
M=$(mktemp); printf '%s ({SW})\n\n%s\n' "$Title" "$Desc" > "$M"; [ -n "$TRAILER" ] && printf '\n%s\n' "$TRAILER" >> "$M"
./publish.sh "$M" 2>&1 | grep -E 'commit:|pushed:|clash|CONFLICT|rror'
