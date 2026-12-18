#!/usr/bin/env bash
# simples-update: puts the newest build of the site in place on the server.
#
# The workflow "Publish the site" builds the site on GitHub and pushes the built files to the branch
# "site" of the repository. This script, started every two minutes by cron, looks at that branch. When
# it holds a build the server does not have, the script fetches it, checks it, unpacks it into a new
# folder and switches the link "current" to it in one step. nginx serves "current".
#
# What comes from GitHub is only ever files that nginx hands out. Nothing fetched is run, and this
# script never replaces itself: to change it, run deploy/install-on-server.sh again.
#
# It prints nothing when there is nothing new, so the log holds one line per update.
#
# For a trial run in another place: SIMPLES_ROOT=<folder> SIMPLES_REPO=<repository address>.

set -euo pipefail
export PATH=/usr/local/bin:/usr/bin:/bin
export GIT_TERMINAL_PROMPT=0
umask 022       # nginx, another user, must be able to read what is unpacked

ROOT="${SIMPLES_ROOT:-/var/www/simples}"
REPO="${SIMPLES_REPO:-https://github.com/shanghalf/simples.git}"
BRANCH="site"
KEEP=5          # how many builds stay on the disk
MAX_MB=500      # a build larger than this is refused

say() { printf '%s  %s\n' "$(date -u +%Y-%m-%dT%H:%M:%SZ)" "$*"; }

[ -d "$ROOT" ] && [ -w "$ROOT" ] || { say "The folder $ROOT is missing or not mine to write in. Run install-on-server.sh."; exit 1; }

# One run at a time.
exec 9>"$ROOT/.lock"
flock -n 9 || exit 0

# What GitHub has. No answer (no network, GitHub down): try again at the next run, silently.
there="$(timeout 60 git ls-remote "$REPO" "refs/heads/$BRANCH" 2>/dev/null | cut -f1)" || exit 0
[ -n "$there" ] || { [ "${1:-}" = "--say" ] && say "No build on GitHub yet (the branch \"$BRANCH\" does not exist)."; exit 0; }
[[ "$there" =~ ^[0-9a-f]{40}$ ]] || exit 0

# What the server has: the folder "current" points at ends with the commit of its build.
here="$(readlink "$ROOT/current" 2>/dev/null || true)"
here="${here##*-}"
if [ "$there" = "$here" ]; then
  [ "${1:-}" = "--say" ] && say "Nothing new: the server has build ${there:0:7}."
  exit 0
fi

# A build that was refused is not looked at again every two minutes.
if [ "$there" = "$(cat "$ROOT/refused" 2>/dev/null || true)" ]; then
  [ "${1:-}" = "--say" ] && say "Build ${there:0:7} was refused earlier (see the log). Publish again to replace it."
  exit 0
fi

refuse() {
  say "Build ${there:0:7} refused: $*. The site stays as it is."
  printf '%s\n' "$there" > "$ROOT/refused"
  exit 1
}

# Fetch it into a small repository kept for that.
store="$ROOT/repo.git"
[ -d "$store" ] || git init -q --bare "$store"
if ! timeout 300 git -C "$store" fetch -q --depth 1 --force "$REPO" "+refs/heads/$BRANCH:refs/heads/$BRANCH" 2>/dev/null; then
  say "Could not fetch build ${there:0:7} from GitHub. Trying again at the next run."
  exit 1
fi
commit="$(git -C "$store" rev-parse "refs/heads/$BRANCH")"
# GitHub moved on between the two questions: the next run takes the newer one.
[ "$commit" = "$there" ] || exit 0

# Checks before anything is unpacked: plain files only (no link, no nested repository), the two files a
# build always has, and a sane size.
listing="$(git -C "$store" ls-tree -r -l "$commit")"
if printf '%s\n' "$listing" | awk '$1 != "100644" && $1 != "100755" { bad = 1 } END { exit bad ? 0 : 1 }'; then
  refuse "it holds something that is not a plain file"
fi
# (grep reads the whole list, without -q: with "pipefail" a grep that stops early would read as a failure.)
printf '%s\n' "$listing" | cut -f2 | grep -x 'index.html' > /dev/null || refuse "it has no index.html"
printf '%s\n' "$listing" | cut -f2 | grep -x 'version.json' > /dev/null || refuse "it has no version.json"
bytes="$(printf '%s\n' "$listing" | awk '{ sum += $4 } END { printf "%d", sum }')"
[ "$bytes" -le $((MAX_MB * 1024 * 1024)) ] || refuse "it is larger than $MAX_MB MB"

# Unpack next to the builds already there, then switch the link in one step.
mkdir -p "$ROOT/releases"
new="$ROOT/releases/$(date -u +%Y%m%dT%H%M%SZ)-$commit"
rm -rf -- "$new.part"
mkdir "$new.part"
git -C "$store" archive "$commit" | tar -x -C "$new.part"
chmod -R a+rX "$new.part"
mv -T "$new.part" "$new"
ln -s "$new" "$ROOT/current.next"
mv -T "$ROOT/current.next" "$ROOT/current"
rm -f "$ROOT/refused"

# Keep the last builds, drop the older ones.
find "$ROOT/releases" -mindepth 1 -maxdepth 1 -type d | sort | head -n -"$KEEP" | while IFS= read -r old; do
  case "$old" in "$ROOT"/releases/?*) rm -rf -- "$old" ;; esac
done
git -C "$store" gc -q --prune=now 2>/dev/null || true

files="$(printf '%s\n' "$listing" | wc -l)"
say "Build ${commit:0:7} is live ($files files, $((bytes / 1024)) KB)."
