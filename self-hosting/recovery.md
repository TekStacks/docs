---
title: Recovery
---

Get TekStacks Community working again when something stops it: nobody can sign in, the Vault key is lost, an update failed, or the server is gone. Each section gives the commands for Docker compose and for bare metal.

Run each command from the TekStacks folder: on Docker compose, where `compose.yaml` is; on bare metal, as the user who owns the TekStacks folder.

## Locked out

### Set a new password from the server

When someone cannot sign in and no reset email can reach them, mail off or not, set their password from the server. On Docker compose:

```sh
docker compose exec app artisan user:reset-password you@example.com
```

On bare metal:

```sh
php artisan user:reset-password you@example.com
```

It asks for the new password twice. It sets the password, signs them out everywhere else, and any reset link already emailed stops working. The change is recorded in the activity log, and the command ends with the address to sign in at.

### Turn local sign in back on

When an Admin has turned on **Only allow sign in with** your OIDC provider and the provider is down or set up wrong, nobody can sign in from the browser. On Docker compose:

```sh
docker compose exec app artisan tekstacks:sign-in --allow-local
```

On bare metal:

```sh
php artisan tekstacks:sign-in --allow-local
```

It needs nothing from the provider. It turns off **Only allow sign in with**, so passwords, passkeys and authenticator apps work again, and records the change in the activity log as the System; the provider's settings stay as they are. Sign in with your password, fix the provider under **Sign in**, then make it the only way in again ([Sign in with an OIDC provider](oidc-sign-in.md#when-the-provider-stops-working)).

### Reopen the installer

Once TekStacks is installed, the installer stays closed. To open it again on a live install, for example to restore a backup from the browser, run on Docker compose:

```sh
docker compose exec app artisan tekstacks:install --reset
```

On bare metal:

```sh
php artisan tekstacks:install --reset
```

It needs a terminal: it asks you to type your company name back, and changes nothing unless it matches exactly. Then it marks the install as not finished, records that in the activity log, cancels any install token from before, and prints a new token and the address to open. The installer stays open until it is finished again. Your data stays as it is until you finish a step in the installer.

To set the data aside and install from nothing instead, see [Starting over](#starting-over).

## Lost Vault key

`VAULT_KEY` locks the Vault. Without the key the Vault was saved under, the secrets and config copies in the Vault cannot be opened, by you or by TekStacks. Nothing else TekStacks keeps uses it: equipment, documentation, people and every other record read as before.

The key is never in the database, so a copy of the database alone does not bring it back. Look for it in one of these, newest first:

- **A backup archive.** Every archive `tekstacks:backup` writes, the nightly ones included, holds `APP_KEY` and `VAULT_KEY` in its `keys.env`. Print them without unpacking the rest:

  ```sh
  tar -xzOf /srv/tekstacks/backups/tekstacks-20261118-030000.tar.gz keys.env
  ```

  On bare metal the archives are in `storage/app/backups`, or the folder `BACKUP_PATH` names.
- **A copy of `.env`.** On Docker compose, the data root's `config/.env`; on bare metal, `.env` in the TekStacks folder.

Put the `VAULT_KEY` line back in `.env` (on Docker compose, the data root's `config/.env`), then restart TekStacks so it reads it. On Docker compose:

```sh
docker compose restart
```

On bare metal:

```sh
php artisan optimize
php artisan queue:restart
```

If your server sets `VAULT_KEY` in its environment rather than in `.env` (a Docker compose `environment:` entry, say), that value wins over `.env`: set the key there instead. [Backup and restore](backup-and-restore.md#keys-set-outside-env) explains it.

### When no copy is left

If no backup or copy of `.env` holds the key, the secrets and config copies are gone for good. To use the Vault again, set a new key. On Docker compose:

```sh
docker compose exec app artisan vault:key --force
```

On bare metal:

```sh
php artisan vault:key --force
```

Without `--force` the command refuses to replace a key that is set, and it warns when a company still uses the old one. Secrets saved under the old key cannot be opened with the new key, ever, so only run it once you have looked everywhere. Then open **Administration**, then **Vault settings**, select **Turn off and delete every secret** to clear what can no longer be read, turn the Vault on again, and add the secrets again.

## A failed update

Every update takes a backup before it changes the database, so a failed one costs the time to put things back, not data. [Updating](updating.md) describes both ways to update.

### Find out what went wrong

On Docker compose, the app container backs up and migrates before it serves a page, and stops if either fails. Its log says why:

```sh
docker compose logs app
```

The backup is the newest archive in the data root's `backups/` folder (or the folder `TEKSTACKS_BACKUPS` names), such as `/srv/tekstacks/backups/tekstacks-20261118-030000.tar.gz`.

On bare metal, `tekstacks:update` stops at the first step that fails, says what went wrong and prints the path of the backup it took, in `storage/app/backups` unless `BACKUP_PATH` names another folder. A failed backup stops the update before anything changes.

On either, TekStacks' own log is `storage/logs/laravel.log` (on Docker compose, the data root's `storage/logs/laravel.log`).

Often the fix is the cause the log names: a full disk, a database that went away, a setting. Fix it and run the update again (on Docker compose, `docker compose up -d`).

### Roll back

To go back to the release you had, put its code back and restore the backup the update took. Older code refuses a database a newer release has migrated, so the restore is what lets it run again.

On Docker compose, follow [Going back to an older release](updating.md#going-back-to-an-older-release), restoring the archive the update took.

On bare metal, put the older release's code in place as [Going back to an older release](updating.md#going-back-to-an-older-release) describes, then restore:

```sh
php artisan tekstacks:restore storage/app/backups/tekstacks-20261118-030000.tar.gz
```

The restore asks you to type your company name back, since it replaces a live install.

## A dead server

When the server is gone, rebuild TekStacks on new hardware from a backup archive. The archive holds the database, the uploaded files and the keys, so the new install picks up where the backup left off. Everything since that backup is lost, which is why archives belong off the server.

1. **Find the newest backup**: take the newest archive from wherever you keep copies, such as a NAS, another server or cloud storage. A copy of the whole Docker compose data root, taken while the stack was stopped, works too: put it in place on the new server, point `TEKSTACKS_DATA` at it in step 3 and start the stack, which picks up where the copy left off, then skip step 4.
2. **Point the address at the new server**: use the same address TekStacks had, so links, bookmarks and your OIDC provider's redirect address keep working. Change its DNS record to the new server's IP address before you install, so a Let's Encrypt certificate can be issued for it.
3. **Install TekStacks** on the new server: [Docker compose](docker-compose.md) or [Bare metal](bare-metal.md), the same release as the backup or a newer one, up to the point where the browser asks for the install token. On Docker compose, set the same `COMPOSE_PROFILES` as before. If you used your own certificate, put the certificate (with its chain) at `caddy/certificate.pem` and its key at `caddy/key.pem` in the data root; on bare metal, set up the web server with a certificate for the address as the guide describes. [HTTPS and certificates](https.md) covers each mode.
4. **Restore the backup**: open the installer, paste the token and choose **Restore a backup**. Enter the same address and how it gets its certificate, your mail server, and the same file storage the backup came from: this server's disk, or the same S3 bucket. Then upload the archive, and keep the page open until it finishes ([Restoring from the installer](backup-and-restore.md#restoring-from-the-installer)). The installer takes archives up to 2 GB. For a larger one on bare metal, copy it onto the server and restore with the command before you set up a company:

   ```sh
   php artisan tekstacks:restore /path/to/tekstacks-20261118-030000.tar.gz
   ```

5. **Check it works**: sign in with your existing account; everyone signs in again, since sign in sessions are not in a backup. Open a secret in the Vault to confirm the keys came back. Check that the nightly backup runs, and start copying archives off the new server.

## Starting over

To wipe an install and start fresh, for example after trying it out or a test restore, set the old data aside rather than deleting it, install again, and remove the old data once the new install works.

### On Docker compose

The examples have the data root in `/srv/tekstacks`; with the default, it is the `data` folder beside `compose.yaml`. From the TekStacks folder, stop the stack and remove its containers, move the data root aside, and start again:

```sh
docker compose down
sudo mv /srv/tekstacks /srv/tekstacks.old
docker compose up -d
docker compose logs app
```

The stack makes a new, empty data root with new keys and passwords, and the log prints a new install token. Open the address it gives, paste the token and choose **New install**, **Restore a backup** or **Start from a TekStacks export**, as [Docker compose](docker-compose.md) describes. To bring back an archive from before, restore one from `/srv/tekstacks.old/backups/`.

- **`TEKSTACKS_DB` outside the data root**: move that folder aside too, before `docker compose up -d`.
- **Your own MariaDB**: give the installer a new, empty database; the old one stays as it is.
- **Your own certificate**: copy it into the new data root and restart the app, with `sudo cp -p /srv/tekstacks.old/caddy/certificate.pem /srv/tekstacks.old/caddy/key.pem /srv/tekstacks/caddy/` then `docker compose restart app`.
- **A private certificate authority**: the new data root makes a new one, so each computer trusts its root certificate again ([Trust the internal certificate](https.md#trust-the-internal-certificate)).

Once the new install works, remove the old data:

```sh
sudo rm -rf /srv/tekstacks.old
```

### On bare metal

Stop the queue worker and the scheduler (and `tekstacks-reverb`, if you run it):

```sh
sudo systemctl stop tekstacks-queue tekstacks-scheduler
```

Make a new, empty database for the new install, and give TekStacks' database user every right on it. The old database stays as it is. Here the user is `tekstacks`, as `DB_USERNAME` in `.env` names it; with MariaDB on another server, run it there:

```sh
sudo mariadb -e "CREATE DATABASE tekstacks_fresh; GRANT ALL ON tekstacks_fresh.* TO 'tekstacks'@'localhost';"
```

From the TekStacks folder, as the user who owns it, move `.env` and the uploaded files aside and start the installer:

```sh
mv .env .env.old
mv storage/app storage/app.old
mkdir -p storage/app/public
php artisan tekstacks:install
```

It writes a new `.env` with a new `APP_KEY` and prints an install token. Open TekStacks, paste the token and choose **New install**, **Restore a backup** or **Start from a TekStacks export**, and give the installer the `tekstacks_fresh` database, as [Bare metal](bare-metal.md) describes. Once you are signed in, start the services again:

```sh
sudo systemctl start tekstacks-queue tekstacks-scheduler
```

Once the new install works, remove the old data. Here the old database is `tekstacks`, as `DB_DATABASE` in `.env.old` names it:

```sh
sudo mariadb -e "DROP DATABASE tekstacks;"
rm -rf .env.old storage/app.old
```
