# Putting the site on the server

A note for whoever does the install on the machine: the owner, or Claude Code running **on that
machine**. Read it to the end before running anything. No key, password or machine address is in
this file or anywhere in this repository (it is public): keep it that way.

## What this is

Simples is a site of plain files. On the server it needs a folder and an nginx site, and nothing
else: no program that keeps running, no database, no Node. The machine already runs other sites;
this install touches none of them.

## How a change reaches the server

1. Someone pushes to `main`.
2. The workflow **Publish the site** builds the site on GitHub and pushes the built files to the
   branch `site` of this repository. GitHub never connects to the server and holds no key for it.
3. On the server, cron starts `~/.local/bin/simples-update` every two minutes. It looks at the
   branch `site`; when the build there is new, it fetches it, checks it (plain files only, an
   `index.html`, a sane size), unpacks it into a new folder and switches the link
   `/var/www/simples/current` to it in one step.
4. The workflow waits until `https://simples.girafe.live/version.json` shows the new build, and
   says so. Usually two to three minutes after the push.

What comes from GitHub is only files that nginx hands out. Nothing fetched is ever run on the
server, and the update script does not replace itself.

## Install (once)

On the server, as the user who will own the site (not root):

```
git clone --depth 1 https://github.com/shanghalf/simples.git ~/simples-setup
bash ~/simples-setup/deploy/install-on-server.sh
```

Or the same in one line from another computer, with nothing to type on the server but passwords
(`-t` lets `sudo` ask for its password through the connection):

```
ssh -t <user>@<machine> "rm -rf ~/simples-setup && git clone --depth 1 https://github.com/shanghalf/simples.git ~/simples-setup && bash ~/simples-setup/deploy/install-on-server.sh"
```

The script says what it does at each step:

1. **Needs root** (through `sudo`): makes `/var/www/simples`, owned by the user, and the nginx site
   `/etc/nginx/sites-available/simples` (linked in `sites-enabled`). It runs `nginx -t` before
   reloading; if that check fails it takes its site out again and does **not** reload, so the other
   sites keep running as they were.
   If `sudo` needs a password, it asks for it itself when someone is at the keyboard. When nobody
   can type it (an agent runs the script), the script stops and prints one command for the owner to
   run by hand; then run the script again.
2. Installs `~/.local/bin/simples-update` and runs it once: the newest build comes down.
3. Adds one line to the user's crontab (the other lines are kept; the crontab as it was is saved in
   `~/crontab-before-simples.txt`).
4. Asks nginx on the machine itself for the site, and prints the answer.

It can be run again at any time; it redoes only what differs. `~/simples-setup` can be deleted
afterwards, or kept and updated with `git pull` to run the install again after a change of
`deploy/`.

**It does not touch**: the machine's other nginx sites, pm2 or any running program, any SSH key or
`authorized_keys`, the system's Node, any other line of the crontab.

## The address

The site answers to `simples.girafe.live`. In the DNS of that zone (Cloudflare), the owner adds a
record `simples` that points at this machine, set up like the records of the machine's other sites
(proxied, so that Cloudflare gives the HTTPS). That is the owner's click, not the script's.

For another address: `SIMPLES_DOMAIN=<address> bash deploy/install-on-server.sh`, and change `SITE`
at the top of `.github/workflows/publish.yml`.

## Check that it works

- On the machine: `curl -s -H "Host: simples.girafe.live" http://127.0.0.1/version.json` gives a
  line with `"commit"`.
- From anywhere, once the address exists: https://simples.girafe.live/version.json gives the same
  line, and https://simples.girafe.live shows the site.
- On GitHub: Actions > Publish the site. The job "Wait for the server to show it" is green and
  says "Live".

## Day to day

| What | Where |
| --- | --- |
| The site as served | `/var/www/simples/current` (a link to the newest folder of `releases/`) |
| The last five builds | `/var/www/simples/releases/` |
| One line per update, and any refusal | `/var/www/simples/update.log` |
| Ask now instead of waiting two minutes | `~/.local/bin/simples-update --say` |
| The nginx site (a copy, for reading) | `~/simples-nginx.conf` |

**To go back to an earlier version**: revert the change on `main` and push. The server follows the
branch `site`, so a link switched by hand would be switched back two minutes later.

**A build was refused** (the log says why): fix the cause and push again. The site keeps showing
the build before it meanwhile.

## The job "Try the server's scripts here"

Each publish also runs the install on a throwaway GitHub machine: the same `install-on-server.sh`,
a real nginx, then questions to it (the home page, a deep address, a missing file, the build's
number, a second run that must change nothing, a build with a link in it that must be refused).
A mistake in `deploy/` shows there before it reaches the server.

## Take it off the server

```
crontab -l | grep -v simples-update | crontab -
sudo rm /etc/nginx/sites-enabled/simples /etc/nginx/sites-available/simples
sudo nginx -t && sudo systemctl reload nginx
sudo rm -rf /var/www/simples
rm -f ~/.local/bin/simples-update ~/simples-nginx.conf
```

Then remove the DNS record.

## Before real visitors

Two points from the main README still stand: the map tiles (`src/components/RangeMap.tsx`) need a
provider whose terms cover a public site, and the medicinal text and the Vietnamese need a
qualified reader.
