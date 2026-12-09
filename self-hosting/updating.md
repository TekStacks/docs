---
title: Updating
---

Move a TekStacks Community install to a newer release. Both ways take a backup first, and both refuse to run older code on a database a newer release has already migrated.

## Docker compose

From your TekStacks folder, where `compose.yaml` is, download the new release's compose files over the old ones, then download its image and start it. The [Docker compose](docker-compose.md) guide keeps that folder in `/opt/tekstacks`. From a release before 1.23.0, do [the 1.23.0 step](#updating-from-a-release-before-1-23-0) first.

```sh
cd /opt/tekstacks
curl -fsSLO https://github.com/TekStacks/TekStacks/releases/latest/download/compose.yaml
curl -fsSLO https://github.com/TekStacks/TekStacks/releases/latest/download/compose.https.yaml
docker compose pull
docker compose up -d
```

`compose.yaml` names the image of its release, so `docker compose pull` downloads that version and `docker compose up -d` starts the containers on it. To update to a release other than the latest, download the two files from `https://github.com/TekStacks/TekStacks/releases/download/v<version>/` instead.

The app container starts on the new image. Before it serves a page, it takes a backup into the backups folder, the same archive `tekstacks:backup` writes (see [Backup and restore](backup-and-restore.md)), and then migrates the database. The queue worker, the scheduler and the websocket server wait until the app answers, so they never run on a database that has not been migrated yet. Follow along with `docker compose logs -f app`.

When the image's version matches the database's and there is nothing to migrate, as on an ordinary restart, no backup is taken.

If the backup or the migration fails, the app container stops before it serves anything, and its log says why. Fix the cause and run `docker compose up -d` again.

Keep every change of your own in `compose.override.yaml`, beside `compose.yaml`. The update never touches it, `.env` or the data root, but it replaces `compose.yaml` and `compose.https.yaml`, so an edit to either is lost. Compose reads the override file only when `COMPOSE_FILE` in `.env` lists it:

```ini
COMPOSE_FILE=compose.yaml:compose.https.yaml:compose.override.yaml
```

[Your own changes to the stack](docker-compose.md#your-own-changes-to-the-stack) explains it.

### Updating from a release before 1.23.0

Before 1.23.0, every Docker compose install built its own image from a checkout and ran its stack from the checkout's `docker` folder, and `compose.yaml` published ports 80 and 443 itself. Ports 80 and 443 are now in `compose.https.yaml`, which Compose runs only when `COMPOSE_FILE` in `.env` lists it, and a `.env` written before 1.23.0 has no `COMPOSE_FILE`. Without it, TekStacks stops answering on ports 80 and 443 after the update.

To run the published image from now on, [switch to the published image](#switching-a-source-build-to-the-published-image) instead of the commands above. Its steps set `COMPOSE_FILE` in `.env` to:

```ini
COMPOSE_FILE=compose.yaml:compose.https.yaml
```

To keep building from source, add this line to `.env` before you run `docker compose up -d --build`, as in [A source build](#a-source-build):

```ini
COMPOSE_FILE=compose.yaml:compose.https.yaml:compose.build.yaml
```

Without `compose.build.yaml`, Compose downloads the published image instead of building your checkout. Either way, add `:compose.override.yaml` at the end when you have one: with `COMPOSE_FILE` set, Compose no longer reads it by itself. Behind a proxy that holds ports 80 and 443 on the same server, leave `compose.https.yaml` out, as [HTTPS and certificates](https.md#none-behind-a-proxy) explains.

### A source build

An install that builds its own image, with `compose.build.yaml` in `COMPOSE_FILE` (see [Build from source](docker-compose.md#build-from-source)), updates from its checkout instead:

```sh
git pull --recurse-submodules
docker compose up -d --build
```

The new image builds, then the app container starts on it, with the same backup and migration. To stop building and run the published image, see [Switching a source build to the published image](#switching-a-source-build-to-the-published-image).

## Bare metal

From the TekStacks folder, as the user who owns it, run:

```sh
php artisan tekstacks:update
```

It runs these steps in order, and stops at the first one that fails:

1. Takes a backup with `tekstacks:backup`.
2. Fetches the release: in a git checkout, the newest `v` tag on the `origin` remote, or the version you name, as in `php artisan tekstacks:update 1.4.0`.
3. Puts the release's code in place.
4. Runs `composer install --no-dev`.
5. Migrates the database.
6. Rebuilds the caches with `php artisan optimize`.
7. Restarts the queue worker with `php artisan queue:restart`. The worker's service starts it again on the new code.

When a step fails, the command says what went wrong and prints the path of the backup it took, so you can restore from it. A failed backup stops the update before anything changes.

The command needs `git` and `composer` on the server. If you installed from a release tarball rather than a git checkout, download the new tarball onto the server first and pass it:

```sh
php artisan tekstacks:update --tarball=/path/to/tekstacks-1.4.0.tar.gz
```

The tarball holds one folder with the release inside it. Its contents replace TekStacks' code; your `.env` and the `storage` folder stay as they are. A tarball with a file that would land outside the TekStacks folder is refused before anything is extracted.

## Switching a source build to the published image

An install from a git clone or a release tarball builds its own image. It can switch to the published image, and to the update above, without reinstalling: the switch keeps the data folder and `.env`, and replaces the cloned folder with the release's compose files. The commands below use `~/tekstacks/docker`, where a checkout of a release before 1.23.0 ran its stack; use the folder you run `docker compose` in, where `compose.yaml` is.

1. Stop the stack, from the old folder:

   ```sh
   docker compose down
   ```

   It removes the containers and keeps everything in the data root.

2. Make the new folder and download the release's compose files into it, as a new install does:

   ```sh
   sudo mkdir -p /opt/tekstacks
   sudo chown "$USER" /opt/tekstacks
   cd /opt/tekstacks
   curl -fsSLO https://github.com/TekStacks/TekStacks/releases/latest/download/compose.yaml
   curl -fsSLO https://github.com/TekStacks/TekStacks/releases/latest/download/compose.https.yaml
   curl -fsSLO https://github.com/TekStacks/TekStacks/releases/latest/download/compose.env.example
   ```

3. Copy your `.env` over:

   ```sh
   cp ~/tekstacks/docker/.env /opt/tekstacks/.env
   ```

   When you have a `compose.override.yaml`, copy it too:

   ```sh
   cp ~/tekstacks/docker/compose.override.yaml /opt/tekstacks/
   ```

4. When `TEKSTACKS_DATA` is unset, the data is in the `data` folder inside the old folder. Move it out:

   ```sh
   sudo mv ~/tekstacks/docker/data /srv/tekstacks
   ```

   Then set it in `/opt/tekstacks/.env`:

   ```sh
   TEKSTACKS_DATA=/srv/tekstacks
   ```

   When `TEKSTACKS_DATA` already names a folder outside the old one, leave it as it is. A `TEKSTACKS_DB` or `TEKSTACKS_BACKUPS` set to a path inside the old folder moves the same way and gets its new absolute path.

5. Set `COMPOSE_FILE` in `/opt/tekstacks/.env`, replacing any line that lists `compose.build.yaml`:

   ```ini
   COMPOSE_FILE=compose.yaml:compose.https.yaml
   ```

   Add `:compose.override.yaml` at the end when you copied one. Behind a proxy that holds ports 80 and 443 on the same server, leave `compose.https.yaml` out, as [HTTPS and certificates](https.md#none-behind-a-proxy) explains. `compose.env.example` lists every setting of the new release, so compare it with your `.env` for any you lack.

6. Download the image and start the stack:

   ```sh
   docker compose pull
   docker compose up -d
   ```

   When the release is newer than the one you built, the app takes its backup and migrates first, as in an update.

To check it worked:

```sh
docker compose ps
docker compose images app
```

Each container shows `Up` and the app `healthy`, and the app's image is `ghcr.io/tekstacks/tekstacks` with the release's version. Sign in and open a few records: your data is all there. Once it is, delete the old folder; [Running TekStacks](running-tekstacks.md) says how to remove the image you built. From now on, update with the [Docker compose](#docker-compose) steps above.

## Going back to an older release

TekStacks records the version that last migrated its database. Older code refuses to migrate that database, and its queue worker refuses to start, because a newer release may have changed the database in ways older code does not expect: running it anyway can break the database or lose data. The message names both versions.

To roll back on purpose, put the older release's code in place, then either:

- **Restore a backup taken on the older release** with `tekstacks:restore`, as [Backup and restore](backup-and-restore.md) describes. The database is then the older release's again.
- **Keep the database** when you know the newer release did not change it, and migrate with the override:

  ```sh
  php artisan migrate --allow-downgrade
  ```

  It skips the check and records the older version as the database's, so the queue worker starts again.

On bare metal, `php artisan tekstacks:update 1.3.0 --allow-downgrade` does the whole update to the older release, override included.

On Docker compose, stop the stack, download the older release's compose files over the current ones (`v1.23.0` here) and download its image:

```sh
docker compose down
curl -fsSLO https://github.com/TekStacks/TekStacks/releases/download/v1.23.0/compose.yaml
curl -fsSLO https://github.com/TekStacks/TekStacks/releases/download/v1.23.0/compose.https.yaml
docker compose pull
```

`COMPOSE_FILE` stays as it is. Then run the restore or the override in a container of its own before you start the stack. To restore, name an archive from the backups folder, which the container sees as `/data/backups`:

```sh
docker compose run --rm app artisan tekstacks:restore /data/backups/tekstacks-20261118-020000.tar.gz
docker compose up -d
```

Or, to keep the database:

```sh
docker compose run --rm app artisan migrate --force --allow-downgrade
docker compose up -d
```

A source build checks out the older release and runs `docker compose build` in place of the download, then the same restore or override. A release before 1.23.0 has no compose files to download and ran from a checkout: go back to it as a source build, from a checkout of that release.
