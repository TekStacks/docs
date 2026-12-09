---
title: Moving to another server
---

Move TekStacks Community to a new server: take a backup on the old one, point your address at the new one, install on the new one with **Restore a backup**, check it, then retire the old server. Everything your company keeps comes across, and people sign in on the same address as before.

To take your company's records out as spreadsheet files instead, for another tool or for your own records, use [Data export](../getting-started/data-export.md).

## Before you start

- **Keep the same address.** People's bookmarks, links in mail, your OIDC provider's redirect URI and the API all use it. A new address works too, but then each of those changes with it.
- **Install the same release on the new server, or a newer one.** A restore refuses an archive from a newer version of TekStacks than the server runs. For a Docker compose install from the release files, the old server's version is in the `image:` line of its `compose.yaml`. For any install from a clone or a tarball, Docker compose or bare metal, it is in the `VERSION` file in its TekStacks folder.
- **Note the settings a backup does not hold.** The archive holds no address, HTTPS, mail or file storage settings, so the installer asks for them again. Write down the address, how it gets its certificate, the SMTP server and its login, and the S3 bucket and its keys if your files are on S3.
- **Lower your DNS record's time to live** (TTL) to a few minutes a day ahead, so the change in [Point DNS at the new server](#point-dns-at-the-new-server) reaches everyone quickly.
- **Pick a quiet time.** TekStacks is down from the backup until the new server answers, and anything changed on the old server after the backup does not move.

## Back up the old server

On the old server, from the TekStacks folder, take a backup. With Docker compose:

```sh
docker compose exec app artisan tekstacks:backup
```

On bare metal:

```sh
php artisan tekstacks:backup
```

It writes one `tekstacks-<date>-<time>.tar.gz` archive into the backups folder: with Docker compose the data root's `backups/` folder (or `TEKSTACKS_BACKUPS`), on bare metal `storage/app/backups` (or `BACKUP_PATH`). The archive holds:

- `database.sql.gz`: the whole database.
- `attachments/`: every uploaded file, when your files are on the server's own disk. Files on S3 stay in the bucket: point the new server at the same one.
- `keys.env`: `APP_KEY` and `VAULT_KEY`, which every encrypted field and the Vault need.
- `manifest.json`: the TekStacks version, when the backup was taken and where your files are.

[Backup and restore](backup-and-restore.md) explains each part.

### The archive is a secret

Because it holds `APP_KEY` and `VAULT_KEY`, anyone who has the archive can read every encrypted field and open the Vault. Copy it to the new server over an encrypted connection, for example with `scp`, and keep it where only you can read it.

### Stop the old server

Right after the backup, stop the old server, so nobody changes anything the archive does not hold. With Docker compose:

```sh
docker compose stop
```

A stopped stack stays stopped after a reboot. On bare metal, put TekStacks in maintenance mode, so every page answers that it is down for maintenance, then stop the services:

```sh
php artisan down
sudo systemctl stop tekstacks-queue tekstacks-scheduler
# If you run Reverb, which is optional
sudo systemctl stop tekstacks-reverb
```

If the move goes wrong, start the old server again and point DNS back at it: with Docker compose `docker compose up -d`; on bare metal `php artisan up`, then `sudo systemctl start tekstacks-queue tekstacks-scheduler`. If you run Reverb, also `sudo systemctl start tekstacks-reverb`.

## Point DNS at the new server

Change your address's DNS record (the `A` record, and the `AAAA` record if you have one) to the new server's IP address, and wait for the old time to live to pass. Do it before the install: with Let's Encrypt, the new server only gets its certificate once the name points at it, and the installer sends your browser to the address when you save it.

## Install on the new server

### With Docker compose

Install as the [Docker compose](docker-compose.md) guide says, with the files of the old server's release, or a newer one:

```sh
sudo mkdir -p /opt/tekstacks
sudo chown "$USER" /opt/tekstacks
cd /opt/tekstacks
curl -fsSLO https://github.com/TekStacks/TekStacks/releases/download/v<version>/compose.yaml
curl -fsSLO https://github.com/TekStacks/TekStacks/releases/download/v<version>/compose.https.yaml
curl -fsSLO https://github.com/TekStacks/TekStacks/releases/download/v<version>/compose.env.example
```

Releases carry these files from release 1.23.0 on. When the old server runs an older release, install 1.23.0 or later on the new server instead: the restore accepts an archive from an older version and runs its database updates.

Copy `.env` from the old server's TekStacks folder beside the new `compose.yaml`. It holds the stack's settings (the data root, ports, `PUID` and `PGID`, `COMPOSE_PROFILES`, `COMPOSE_FILE`) and none of the keys, which the restore brings. When the old server has a `compose.override.yaml` of your own changes, copy its `compose.override.yaml` too. Then, in the copied `.env`:

- Leave `TEKSTACKS_URL` out, so the installer asks for the address.
- Set `COMPOSE_FILE` as the [Docker compose](docker-compose.md#settings) template does: `COMPOSE_FILE=compose.yaml:compose.https.yaml`, or `COMPOSE_FILE=compose.yaml:compose.https.yaml:compose.override.yaml` when you copied an override, or `COMPOSE_FILE=compose.yaml` (with the override after it when you have one) behind a proxy that holds ports 80 and 443 on this server. A line naming `compose.build.yaml`, from a source checkout, goes: the release has no such file. An older `.env` with no `COMPOSE_FILE` line at all would leave ports 80 and 443 unpublished.
- Set `TEKSTACKS_DATA` to where the new server keeps its data. The examples on this page use `TEKSTACKS_DATA=/srv/tekstacks`.

With a private certificate authority or your own certificate, copy its files over now, as [The address and certificate](#the-address-and-certificate) says.

Start the stack and read the install token from the app's log:

```sh
docker compose up -d
docker compose logs app
```

Open the address the log names, paste the token and choose **Restore a backup**. The bundled MariaDB and Redis show as connected; go through the address, mail and file storage steps with the settings you noted, choosing the same file storage the backup came from, then upload the archive. The installer restores it, closes, and you sign in with your existing account.

### On bare metal

Set the new server up as the [Bare metal](bare-metal.md) guide says: unpack the old server's release, or a newer one, give it a web server site with a certificate and the queue worker and scheduler services, then start the installer:

```sh
php artisan tekstacks:install
```

Open TekStacks at its address, paste the token and choose **Restore a backup**. Connect an empty database, go through the address, Redis, mail and file storage steps with the settings you noted, choosing the same file storage the backup came from, then upload the archive. The installer restores it, closes, and you sign in with your existing account.

### An archive over 2 GB

The installer takes archives up to 2 GB. For a larger one, restore with the command instead, as [Backup and restore](backup-and-restore.md#restore) explains.

## The address and certificate

Enter the same address in the installer's address step, and the same way of getting its certificate:

- **Let's Encrypt.** Nothing to copy: the new server gets its own certificate once DNS points at it. Ports 80 and 443 must be reachable from the internet, as on the old server.
- **A private certificate authority.** The new server makes its own, which every computer would have to trust again. To keep the old one, copy the old data root's `caddy/data/caddy/pki/authorities/local/` folder to the same place in the new data root before the first start. Otherwise, trust the new root certificate as [HTTPS and certificates](https.md#trust-the-internal-certificate) says.
- **Your own certificate.** Copy `caddy/certificate.pem` and `caddy/key.pem` from the old data root to the new one before you save the address. The key is a secret too.
- **None (behind a proxy).** Point your proxy at the new server's port 8080, or set the proxy up on the new server as [HTTPS and certificates](https.md#none-behind-a-proxy) says, with the same `TEKSTACKS_TRUSTED_PROXIES`.
- **Bare metal.** Give the new web server site a certificate for the address, the same way you did on the old server.

If the address changes, change the redirect URI at your [OIDC provider](oidc-sign-in.md) to the new address too.

### Copying certificate files

With Docker compose, before the first start the new data root has no `caddy/` folder yet, so make the folders before you copy, and give what you copied to `PUID` and `PGID` afterwards, or TekStacks cannot read it. The examples have the data root in `/srv/tekstacks` and the default `PUID` and `PGID` of 1000: use the values in `.env` if you changed them.

For a private certificate authority, make the folder that holds it, copy the old server's `local/` folder into it as yourself, then give it to `PUID` and `PGID`:

```sh
sudo mkdir -p /srv/tekstacks/caddy/data/caddy/pki/authorities
sudo chown -R "$USER" /srv/tekstacks/caddy
scp -r old-server:/srv/tekstacks/caddy/data/caddy/pki/authorities/local /srv/tekstacks/caddy/data/caddy/pki/authorities/
sudo chown -R 1000:1000 /srv/tekstacks/caddy
```

For your own certificate, make the `caddy/` folder, copy both files into it as yourself, then give them to `PUID` and `PGID`:

```sh
sudo mkdir -p /srv/tekstacks/caddy
sudo chown "$USER" /srv/tekstacks/caddy
scp old-server:/srv/tekstacks/caddy/certificate.pem old-server:/srv/tekstacks/caddy/key.pem /srv/tekstacks/caddy/
sudo chown -R 1000:1000 /srv/tekstacks/caddy
```

`old-server` stands for the old server's address, and the old data root may be in another folder there.

## Check the new server

Everyone signs in again, since sign in sessions are not in a backup. Then check:

- **Every service is running.** With Docker compose, `docker compose ps` lists each container as running or healthy. On bare metal, `systemctl status tekstacks-queue tekstacks-scheduler` shows both services active.
- **Files open.** `docker compose exec app artisan files:check`, or `php artisan files:check` on bare metal, proves the file storage works and says where files go. Open an attachment or two as well.
- **The Vault opens** and an encrypted field reads, which proves the keys came across.
- **Mail sends**, when mail is on: invite someone or send yourself a notice.
- **A backup works on the new server:** run `docker compose exec app artisan tekstacks:backup`, or `php artisan tekstacks:backup` on bare metal. The nightly backup runs from here on, while **Back up every night** is on under **Administration**, then **Backups**.

## Retire the old server

Keep the old server stopped, not removed, for a few days, until you are sure of the new one. Never start both at once: with files on S3 they would both write to the same bucket.

When you are sure, remove the old install. With Docker compose, from its TekStacks folder:

```sh
docker compose down
```

Then delete its data root and its backups folder. On bare metal, turn the services off for good, then remove its site, its TekStacks folder and its database:

```sh
sudo systemctl disable --now tekstacks-queue tekstacks-scheduler
# If you run Reverb
sudo systemctl disable --now tekstacks-reverb
```

The old data root, its backups and the archive you moved with all hold `APP_KEY` and `VAULT_KEY`. Delete every copy you do not keep as a backup, and keep the ones you do where only you can read them. Raise your DNS record's time to live again.
