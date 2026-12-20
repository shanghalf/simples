#!/usr/bin/env bash
# install-on-server.sh: run ONCE on the server, as the user who will own the site (not as root).
#
#   bash deploy/install-on-server.sh
#
# What it does, and nothing else:
#   1. (as root, through sudo) makes the folder /var/www/simples, owned by you, and the nginx site
#      "simples" for the address of the site, then checks nginx's files and reloads nginx;
#   2. copies deploy/simples-update.sh to ~/.local/bin/simples-update and runs it once: the newest
#      build comes down from GitHub;
#   3. adds one line to your crontab: that script every two minutes.
#
# It can be run again at any time (after a change of this folder, or of the address): it redoes only
# what differs. It touches no other site of the machine, no other line of the crontab, no key.
#
# Another address than simples.girafe.live:  SIMPLES_DOMAIN=plants.example.org bash deploy/install-on-server.sh
# (then change SITE at the top of .github/workflows/publish.yml too).
#
# When sudo needs a password, it asks for it itself if someone is at the keyboard. With nobody to type
# it (a script, an agent), it stops and prints the one command to run by hand.

set -euo pipefail

DOMAIN="${SIMPLES_DOMAIN:-simples.girafe.live}"
ROOT=/var/www/simples
SITE=/etc/nginx/sites-available/simples
LINK=/etc/nginx/sites-enabled/simples
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
SELF="$HERE/$(basename "${BASH_SOURCE[0]}")"

die() { printf '\nSTOPPED: %s\n' "$*" >&2; exit 1; }
step() { printf '\n== %s\n' "$*"; }

site_file() {
  cat <<EOF
# The site "Simples" (medicinal plants and mushrooms): plain files, no program behind it.
# Written by deploy/install-on-server.sh of github.com/shanghalf/simples. Changes made here by hand
# are lost when that script runs again.
server {
    listen 80;
    listen [::]:80;
    server_name $DOMAIN;

    root $ROOT/current;
    index index.html;

    gzip on;
    gzip_min_length 1024;
    gzip_types text/css application/javascript application/json image/svg+xml;

    add_header X-Content-Type-Options nosniff always;

    # Nothing whose name starts with a dot.
    location ~ /\\. {
        return 404;
    }

    # The built files carry a fingerprint in their name: they never change, so they can be kept.
    location /assets/ {
        try_files \$uri =404;
        add_header Cache-Control "public, max-age=31536000, immutable";
        add_header X-Content-Type-Options nosniff always;
    }

    # Everything else: the file when there is one, else the page itself (the site reads the address
    # and shows the right page). Asked again at each visit, so a new build shows at once.
    location / {
        try_files \$uri \$uri/ /index.html;
        add_header Cache-Control "no-cache";
        add_header X-Content-Type-Options nosniff always;
    }
}
EOF
}

# ---------------------------------------------------------------------------------------------
# The part that needs root: the folder and the nginx site.   sudo bash <this file> --root-part <user> <address>
# ---------------------------------------------------------------------------------------------
root_part() {
  local user="$1"
  [ "$(id -u)" = 0 ] || die "This part must be run as root (with sudo)."
  id "$user" > /dev/null 2>&1 || die "There is no user \"$user\" on this machine."
  [ -d /etc/nginx/sites-available ] && [ -d /etc/nginx/sites-enabled ] ||
    die "nginx with its folders sites-available and sites-enabled was not found in /etc/nginx."

  install -d -o "$user" -g "$(id -gn "$user")" -m 755 "$ROOT"
  echo "The folder $ROOT belongs to $user."

  local had=""
  if [ -f "$SITE" ]; then
    cp -p "$SITE" "$SITE.bak"
    had=1
  fi
  site_file > "$SITE"
  ln -sfn "$SITE" "$LINK"

  # nginx reads all its files again at a reload: check them first, and take ours back out if the
  # check fails, so that nothing broken is left for the machine's other sites.
  if ! nginx -t; then
    if [ -n "$had" ]; then cp -p "$SITE.bak" "$SITE"; else rm -f "$LINK" "$SITE"; fi
    die "nginx refused its files with the site \"simples\" in (see above). The site was taken out again and nginx was NOT reloaded: the other sites run as before."
  fi
  systemctl reload nginx 2> /dev/null || nginx -s reload ||
    die "nginx's files are right but nginx could not be reloaded. Is it running? (systemctl status nginx)"
  echo "nginx serves $DOMAIN from $ROOT/current."
}

# ---------------------------------------------------------------------------------------------
# The whole install, as the user.
# ---------------------------------------------------------------------------------------------
main() {
  [ "$(id -u)" != 0 ] || die "Run this as the user who will own the site, not as root. It asks for sudo itself where needed."
  local me tool
  me="$(id -un)"
  for tool in git tar flock crontab curl timeout; do
    command -v "$tool" > /dev/null || die "The program \"$tool\" is missing on this machine."
  done
  [ -f "$HERE/simples-update.sh" ] || die "deploy/simples-update.sh is not next to this script."

  step "1. The folder and the nginx site (needs root)"
  if [ -w "$ROOT" ] && [ -L "$LINK" ] && [ -f "$SITE" ] && [ "$(site_file)" = "$(cat "$SITE")" ]; then
    echo "Already there and up to date."
  elif sudo -n true 2> /dev/null; then
    sudo bash "$SELF" --root-part "$me" "$DOMAIN"
  elif [ -t 0 ]; then
    # Someone is at the keyboard (a terminal, or "ssh -t" from another machine): sudo asks them itself.
    echo "This part needs root: sudo asks for your password now."
    sudo bash "$SELF" --root-part "$me" "$DOMAIN" || die "The part that needs root did not go through (see above). Nothing else was done."
  else
    cat <<EOF
sudo needs your password here. Run this one command yourself, in a terminal on this machine:

    sudo bash "$SELF" --root-part "$me" "$DOMAIN"

It makes the folder $ROOT and the nginx site "simples", checks nginx's files and reloads nginx.
Then run this script again: it goes on from here.
EOF
    exit 3
  fi

  step "2. The update script, and the newest build"
  install -D -m 755 "$HERE/simples-update.sh" "$HOME/.local/bin/simples-update"
  echo "Installed: $HOME/.local/bin/simples-update"
  "$HOME/.local/bin/simples-update" --say || echo "(The first update did not go through, see the line above. cron tries again every two minutes.)"

  step "3. Every two minutes"
  local line old
  line="*/2 * * * * $HOME/.local/bin/simples-update >> $ROOT/update.log 2>&1"
  old="$(crontab -l 2> /dev/null || true)"
  if printf '%s\n' "$old" | grep -Fx "$line" > /dev/null; then
    echo "The line is in your crontab already."
  else
    if [ -n "$old" ]; then printf '%s\n' "$old" > "$HOME/crontab-before-simples.txt"; fi
    {
      if [ -n "$old" ]; then printf '%s\n' "$old" | grep -v 'simples-update' || true; fi
      printf '%s\n' "$line"
    } | crontab -
    echo "Added to your crontab (the lines it had are kept; a copy of it as it was: ~/crontab-before-simples.txt)."
  fi
  cp "$SITE" "$HOME/simples-nginx.conf" 2> /dev/null || true

  step "4. Does it answer?"
  local said
  if [ ! -e "$ROOT/current/index.html" ]; then
    echo "No build is in place yet. Push to the branch main of the repository (or start the workflow"
    echo "\"Publish the site\" by hand); two minutes after it ends the site is here. Log: $ROOT/update.log"
  elif said="$(curl -fsS -m 10 -H "Host: $DOMAIN" http://127.0.0.1/version.json 2> /dev/null)" &&
    printf '%s' "$said" | grep '"commit"' > /dev/null; then
    echo "Yes. On this machine, http://127.0.0.1/ with the name $DOMAIN gives:"
    echo "  $said"
  else
    die "The files are in $ROOT/current but nginx does not hand them out under the name $DOMAIN on port 80 of this machine. Look at: sudo nginx -T | grep -n simples"
  fi

  cat <<EOF

Done on this machine. What is left is in Cloudflare (or wherever the address is managed): a record for
$DOMAIN that points at this machine, set up like the machine's other sites.
Then https://$DOMAIN/version.json must show the same line as above.
EOF
}

if [ "${1:-}" = "--root-part" ]; then
  [ $# -eq 3 ] || die "Usage: sudo bash install-on-server.sh --root-part <user> <address>"
  DOMAIN="$3"
fi
[[ "$DOMAIN" =~ ^[a-z0-9]([a-z0-9.-]{0,250}[a-z0-9])?$ ]] || die "\"$DOMAIN\" is not the name of a site."

if [ "${1:-}" = "--root-part" ]; then
  root_part "$2"
else
  main
fi
