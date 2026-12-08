---
title: Updating
---

Move a TekStacks Community install to a newer release. Both ways take a backup first, and both refuse to run older code on a database a newer release has already migrated.

## Docker compose

From your TekStacks folder:

```sh
git pull --recurse-submodules
docker compose up -d --build
```

The new image builds, then the app container starts on it. Before it serves a page, it takes a backup into the backups folder, the same archive `tekstacks:backup` writes (see [Backup and restore](backup-and-restore.md)), and then migrates the database. The queue worker, the scheduler and the websocket server wait until the app answers, so they never run on a database that has not been migrated yet. Follow along with `docker compose logs -f app`.

When the image's version matches the database's and there is nothing to migrate, as on an ordinary restart, no backup is taken.

If the backup or the migration fails, the app container stops before it serves anything, and its log says why. Fix the cause and run `docker compose up -d` again.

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

## Going back to an older release

TekStacks records the version that last migrated its database. Older code refuses to migrate that database, and its queue worker refuses to start, because a newer release may have changed the database in ways older code does not expect: running it anyway can break the database or lose data. The message names both versions.

To roll back on purpose, put the older release's code in place, then either:

- **Restore a backup taken on the older release** with `tekstacks:restore`, as [Backup and restore](backup-and-restore.md) describes. The database is then the older release's again.
- **Keep the database** when you know the newer release did not change it, and migrate with the override:

  ```sh
  php artisan migrate --allow-downgrade
  ```

  It skips the check and records the older version as the database's, so the queue worker starts again.

On bare metal, `php artisan tekstacks:update 1.3.0 --allow-downgrade` does the whole update to the older release, override included. On Docker compose, check out the older release, run `docker compose build`, then run the restore or the override in a container of its own before you start the stack:

```sh
docker compose run --rm app artisan migrate --force --allow-downgrade
docker compose up -d
```
