---
title: Docker compose
---

Install TekStacks Community with its Docker compose stack: one image runs TekStacks, its queue worker, its scheduler and its websocket server, with MariaDB and Redis in the same stack or on servers you already have.

## Requirements

- A Linux server with Docker Engine and the Compose plugin.
- Where sign in to sudo is protected, for example by multi factor, run `docker` with `sudo` and leave your account out of the `docker` group: membership in the `docker` group is root without a password.
- Ports 80 and 443 free on the server, for HTTPS, and port 8080 for the installer. Each can be another port you choose (see [Settings](#settings)). Behind a proxy that holds 80 and 443 on the same server, TekStacks leaves them alone: see [HTTPS and certificates](https.md#none-behind-a-proxy).

## Start the stack

The install is three files from the [latest release](https://github.com/TekStacks/TekStacks/releases/latest): `compose.yaml`, the stack, `compose.https.yaml`, which publishes ports 80 and 443 for TekStacks' own HTTPS, and `compose.env.example`, a template of its settings. Nothing else is needed on the server: no git and no build.

This guide keeps the stack's files in `/opt/tekstacks` and the data in `/srv/tekstacks`, so code and data are apart and the data folder is the one to back up. Make the stack's folder, download the three files into it and copy the template to `.env`:

```sh
sudo mkdir -p /opt/tekstacks
sudo chown "$USER" /opt/tekstacks
cd /opt/tekstacks
curl -fsSLO https://github.com/TekStacks/TekStacks/releases/latest/download/compose.yaml
curl -fsSLO https://github.com/TekStacks/TekStacks/releases/latest/download/compose.https.yaml
curl -fsSLO https://github.com/TekStacks/TekStacks/releases/latest/download/compose.env.example
cp compose.env.example .env
```

To keep the stack's files owned by root and the data with a user of its own, follow [A service user for the data root](#a-service-user-for-the-data-root) instead.

Open `.env` and set the data root:

```sh
TEKSTACKS_DATA=/srv/tekstacks
```

The stack makes the folder on its first start. To try TekStacks out quickly, leave `TEKSTACKS_DATA` unset: the data goes in a `data` folder beside `compose.yaml`.

Then start the stack:

```sh
docker compose up -d
```

The first start downloads the image, `ghcr.io/tekstacks/tekstacks` at the version of the release the files came from. `compose.yaml` names that version, so nothing changes on your server until you download a newer release's `compose.yaml`. To install an older release, download its files from `https://github.com/TekStacks/TekStacks/releases/download/v<version>/` instead.

Read the app's log:

```sh
docker compose logs app
```

It ends with the address to open and an **install token**:

```
Open http://localhost:8080 in a browser and paste this install token when it asks. It is shown
only this once and expires in 24 hours, at 2026-11-19 09:00 UTC. Keep it private:

  aB3xK9pQRn...
```

On another computer, use the server's address instead of `localhost`, with the same port.

To skip the plain HTTP step, set `TEKSTACKS_URL` in `.env` before the first start: TekStacks then answers on that address with HTTPS from the first request, and the log prints it instead. [HTTPS and certificates](https.md) explains both ways.

### A service user for the data root

Instead of the steps above, the data root can belong to a system user with no home and no shell, so the containers run as a user nothing else signs in as, and the stack's own files in `/opt/tekstacks` stay owned by root:

```sh
sudo useradd --system --no-create-home --shell /usr/sbin/nologin tekstacks
sudo mkdir -p /opt/tekstacks /srv/tekstacks
sudo chown tekstacks:tekstacks /srv/tekstacks
cd /opt/tekstacks
sudo curl -fsSLO https://github.com/TekStacks/TekStacks/releases/latest/download/compose.yaml
sudo curl -fsSLO https://github.com/TekStacks/TekStacks/releases/latest/download/compose.https.yaml
sudo curl -fsSLO https://github.com/TekStacks/TekStacks/releases/latest/download/compose.env.example
sudo cp compose.env.example .env
printf 'TEKSTACKS_DATA=/srv/tekstacks\nPUID=%s\nPGID=%s\n' "$(id -u tekstacks)" "$(id -g tekstacks)" | sudo tee -a .env
sudo docker compose up -d
```

The `printf` line adds the data root and the user's ids, as `PUID` and `PGID`, to the end of `.env`, so the containers run as `tekstacks` and every file in the data root is its own ([Who owns the files](#who-owns-the-files)). Edit `.env` with `sudo` from then on, and run each `docker compose` command with `sudo`. Then read the app's log as below.

## Finish in the browser

Open the address, paste the token and choose **New install**, **Restore a backup** to bring back an archive (the [Backup and restore](backup-and-restore.md) guide explains it), or **Start from a TekStacks export** to bring a company from TekStacks Cloud or another TekStacks ([Install from a TekStacks export](start-from-an-export.md)). The stack has already connected the bundled MariaDB and Redis and set up the database, so the installer shows both as connected and asks for TekStacks' address and how it gets its HTTPS certificate: Let's Encrypt for a public name, a private certificate authority for an IP address or a `.lan`, `.local` or `.test` name, your own certificate, or none when a proxy in front of TekStacks handles HTTPS. For your own certificate, put the certificate (with its chain) at `caddy/certificate.pem` and its key at `caddy/key.pem` in the data root. When you save the address, TekStacks restarts its web server on it with HTTPS, stops answering on port 8080 and sends your browser to the new address, where you may need to paste the same token again. With None (behind a proxy), TekStacks serves no HTTPS itself and port 8080 keeps answering, as the port your proxy forwards to; [HTTPS and certificates](https.md) covers each mode. Next it asks for your mail server, which you may skip, then where files go (the data root's `storage/` folder, or an S3 compatible bucket), then for your company's name and its first admin. To use another database or Redis server instead, choose **Change** beside it and enter that server's details. Choose **Finish installing** and you are signed in. The [Bare metal](bare-metal.md) guide explains each step in more detail; the browser part is the same.

Until the install is finished, the queue worker, the scheduler and the websocket server wait, and their logs say so. They start by themselves once you are signed in.

Live updates work out of the box: the stack turns them on through its websocket server, so notifications and lists update without a reload, on whichever address and port you open TekStacks on.

The token is printed each time the app container starts while TekStacks is not installed yet, and each new one replaces the last. If you lose it, restart the app container (`docker compose restart app`) and read the log again. Once TekStacks is installed, no token is printed and the installer stays closed.

## Where your data lives

Everything TekStacks keeps is in one folder, the **data root**: the `data` folder in the TekStacks folder unless you set `TEKSTACKS_DATA`. The image holds code only, so removing and recreating the containers, or building a new image, keeps your install.

| Folder | What it holds |
| --- | --- |
| `config/` | TekStacks' `.env`: its settings, its keys (`APP_KEY`, `VAULT_KEY` and Reverb's) and the bundled MariaDB's and Redis's passwords. Readable by its owner only. |
| `storage/` | Uploaded files, logos and attachments, and the logs. |
| `caddy/` | The web server's certificates and state. |
| `backups/` | The archives the nightly backup and `tekstacks:backup` write. |
| `mysql/` | The bundled MariaDB's database files. |
| `redis/` | The bundled Redis's data. |

The first start generates every key and password, different on each install, and later starts never change one that is set. `config/` holds the keys every encrypted field and the Vault need. Keep a copy of `config/.env` somewhere safe, apart from your backups.

Copying the whole data root while the stack is stopped (`docker compose stop`) is a valid backup too. The [Backup and restore](backup-and-restore.md) guide covers the backup archive.

## Settings

The stack's settings go in `.env`, beside `compose.yaml`. It starts as a copy of `compose.env.example`, which lists each one commented out. Uncomment a line and change it, then run `docker compose up -d` again. Without `.env`, `COMPOSE_PROFILES` and `COMPOSE_FILE` are unset, so the stack starts with no bundled MariaDB, Redis or websocket server, and does not publish ports 80 and 443.

- `TEKSTACKS_DATA`, default `./data`: The data root, relative to the TekStacks folder or an absolute path.
- `TEKSTACKS_DB`, default `<data root>/mysql`: Where the bundled MariaDB keeps its files.
- `TEKSTACKS_BACKUPS`, default `<data root>/backups`: Where backup archives go, for example a NAS share.
- `PUID` and `PGID`, default `1000`: The user and group that own every file in the data root.
- `TEKSTACKS_URL`, unset by default: The address TekStacks answers on with HTTPS from the first start. Unset, the installer asks for it. Only read until an address is saved.
- `TEKSTACKS_HTTP_PORT`, default `8080`: The port the installer answers on, on plain HTTP, until the address is saved. With None (behind a proxy), TekStacks keeps answering on it, so it is the port your proxy forwards to: set `127.0.0.1:8080` to publish it on the loopback only, or firewall it so only the proxy reaches it.
- `TEKSTACKS_TRUSTED_PROXIES`, unset by default: Until the address is saved, and with None (behind a proxy), the addresses or CIDR ranges your proxy reaches TekStacks from, comma separated. Only they may tell TekStacks the visitor's address and that the visit used HTTPS. Unset, any loopback or private network address may. [HTTPS and certificates](https.md#none-behind-a-proxy) explains it.
- `TEKSTACKS_HOST_HTTPS_PORT`, default `443`: The server's port for HTTPS once the address is saved. An address without a port gets this one, and the installer refuses an address on any other.
- `TEKSTACKS_HOST_HTTP_PORT`, default `80`: The server's port for plain HTTP once the address is saved, which redirects to HTTPS.
- `COMPOSE_FILE`, `compose.yaml:compose.https.yaml` in the template: The compose files the stack runs. `compose.https.yaml` publishes ports 80 and 443; behind a proxy that holds them on the same server, set `COMPOSE_FILE=compose.yaml` ([HTTPS and certificates](https.md#none-behind-a-proxy)). In a source checkout, adding `compose.build.yaml` builds the image instead of downloading it: see [Build from source](#build-from-source).
- `COMPOSE_PROFILES`, `mariadb,redis,reverb` in the template: Which bundled servers and the websocket server run. `lite` runs MariaDB alone: see [Lite profile](lite-profile.md).

### Who owns the files

The containers run as the user and group `PUID` and `PGID` name, 1000 unless you change them, and every file they write is theirs, including what a command you run with `docker compose exec` writes. On a NAS share, set them to the user and group the share expects. On each start the stack gives the data root's folders to that user and group where anything is owned otherwise; if a share refuses (an NFS export that squashes root, say), the log says so and you set the share's owner yourself.

### MariaDB on local disk only

Keep MariaDB's files on a local disk. **Never put `TEKSTACKS_DB` on an NFS or SMB share**: MariaDB relies on file locking and synced writes that network shares do not keep reliably, and a database on one can corrupt with no warning. Backups are the thing to send to a NAS: set `TEKSTACKS_BACKUPS` to the share and leave `TEKSTACKS_DB` local.

### Your own MariaDB or Redis

MariaDB and Redis run in the stack because `COMPOSE_PROFILES` names them. To use a server you already have, take its name out before the first start, for example `COMPOSE_PROFILES=redis` to keep the bundled Redis and use your own MariaDB. Nothing is generated for a server the stack does not run: the installer asks for its details. Without Redis, the installer's Redis step lets you skip it. Neither bundled server is reachable from outside the stack: they publish no port on the server.

### Your own changes to the stack

Keep changes to the stack, such as binding its ports to one address, in a `compose.override.yaml` of your own beside `compose.yaml`, never in `compose.yaml` itself: an update replaces `compose.yaml` and leaves your file alone. With `COMPOSE_FILE` set, Compose reads only the files it lists, so add yours at the end:

```ini
COMPOSE_FILE=compose.yaml:compose.https.yaml:compose.override.yaml
```

Then run `docker compose up -d`. [Sharing a server with other sites](sharing-a-server.md#a-private-ip-address-per-site) has an example.

### A small machine

On a small VM or LXC container, the [lite profile](lite-profile.md) runs TekStacks with no Redis and no websocket server: `docker compose --profile lite up -d`.

## Build from source

To run your own build instead of the published image, for example to change the code, start from a source checkout. Building needs the buildx plugin (the `docker-buildx-plugin` package from Docker, or `docker-buildx` from your distribution); without it, Compose warns `Docker Compose is configured to build using Bake, but buildx isn't installed` and builds the older way.

```sh
git clone --recurse-submodules https://github.com/TekStacks/TekStacks.git tekstacks
cd tekstacks
cp compose.env.example .env
echo COMPOSE_FILE=compose.yaml:compose.https.yaml:compose.build.yaml >> .env
docker compose up -d --build
```

The second `COMPOSE_FILE` line replaces the template's and adds `compose.build.yaml`, which builds the image from the checkout and keeps Compose from downloading it. The first build takes a few minutes; then read the app's log and finish in the browser as above. After changing the code, `docker compose up -d --build` builds and starts it again.

## Run a command

Run every command from the TekStacks folder, where `compose.yaml` is: Compose reads `.env`, and the files `COMPOSE_FILE` lists, from the folder you run it in. From anywhere else, change to it first: `cd /path/to/tekstacks && docker compose exec app ...`.

TekStacks' commands run inside the app container:

```sh
docker compose exec app artisan <command>
```

`artisan` is short for `php artisan` in the app's folder, and `docker compose exec app php artisan <command>` works the same. Either way the command runs as `PUID` and `PGID`, so what it writes is owned like the rest of the data root, never by root.

The everyday ones:

```sh
# Set a new password for someone who cannot sign in
docker compose exec app artisan user:reset-password you@example.com

# Turn password, passkey and authenticator app sign in back on, when your OIDC provider is the only way in and is down
docker compose exec app artisan tekstacks:sign-in --allow-local

# Make a backup now
docker compose exec app artisan tekstacks:backup

# Turn mail on or off, or change the SMTP server
docker compose exec app artisan mail:setup

# Get a new install token, before TekStacks is installed
docker compose restart app

# Find the install token in the log
docker compose logs app | grep -A6 "install token"

# Follow the app's log
docker compose logs -f app

# Open a shell in the app container
docker compose exec app sh
```

The [Mail](mail.md) guide covers `mail:setup` and the other ways to change mail.
