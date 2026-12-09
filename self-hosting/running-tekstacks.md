---
title: Running TekStacks
---

The day to day of a TekStacks install: what each container does, how to see that it is up and read its logs, where its data lives, what happens on a reboot, and what TekStacks sends off your server. Run the `docker compose` commands from the TekStacks folder, where `compose.yaml` is.

## What each container does

A Docker compose install runs one image as several containers, each with one job:

| Container | What it does |
| --- | --- |
| `prepare` | Makes the data root's folders, owned by `PUID` and `PGID`, and writes the keys and the bundled servers' passwords that TekStacks' `.env` still lacks. It runs once and exits each time you start the stack with `docker compose up`. |
| `prepare-reverb` | Turns live updates on, pointed at the `reverb` container. It runs once and exits, and only when the websocket server runs. |
| `app` | The web server and TekStacks itself, and the installer until the install is finished. When a newer image starts, it backs up and migrates the database before it serves anyone. |
| `queue` | The queue worker: sends mail and runs background work. It runs Horizon when the queue is on Redis, and `queue:work` when it is on the database. |
| `scheduler` | Runs scheduled work: reminders, the nightly backup and the release check. |
| `reverb` | The websocket server that updates pages live. The lite profile leaves it out, and pages check for updates instead. |
| `mariadb` | The bundled database, unless you use your own. |
| `redis` | The bundled Redis, for the queue and the cache, unless you use your own or the lite profile. |

The queue worker, the scheduler and the websocket server wait for the app to be healthy, so they never work on a database that is not migrated yet. Until the install is finished, they wait for that too.

On bare metal, the same jobs are your web server, the `tekstacks-queue`, `tekstacks-scheduler` and `tekstacks-reverb` services and your own MariaDB, as [Bare metal](bare-metal.md#keep-tekstacks-running) sets them up.

## Check that it is running

```sh
docker compose ps
```

Each running container shows `Up`, and the app shows `healthy` once it answers. Every 30 seconds the app's health check asks TekStacks' `/up` page on the container's own loopback. While a newer image backs up and migrates, the app shows `health: starting` for up to 15 minutes before a failed check counts. `unhealthy` means TekStacks stopped answering: read the app's log.

The two prepare containers have exited by then, so `docker compose ps` leaves them out. `docker compose ps -a` lists them: `Exited (0)` means they did their job, and any other exit code means they failed and the app did not start. Read that container's log.

To ask the health check yourself:

```sh
docker compose exec app curl -fsS http://127.0.0.1:8081/up
```

From another computer, `https://<your address>/up` answers the same page.

On bare metal, check the services and the same page:

```sh
systemctl status tekstacks-queue tekstacks-scheduler
curl -fsS https://<your address>/up
```

## Read the logs

Each container's output, by its name:

```sh
docker compose logs app
docker compose logs -f --tail=100 queue
```

`-f` follows the log as it grows and `--tail=100` starts from the last 100 lines. The app's log has the install token, the backup and migration a newer image runs, and the web server's errors. The queue, scheduler and websocket logs say when they are waiting and why.

TekStacks also writes its own log, with the errors behind a failed page, job or mail, to `storage/logs/laravel.log` in the data root.

On bare metal, TekStacks' log is `storage/logs/laravel.log` in the TekStacks folder. The services log to the journal:

```sh
journalctl -u tekstacks-queue
journalctl -u tekstacks-scheduler
journalctl -u tekstacks-reverb
```

Your web server and MariaDB keep their own logs, usually in `/var/log`.

## Where things live

| What | Docker compose | Bare metal |
| --- | --- | --- |
| Settings and keys | `config/.env` in the data root | `.env` in the TekStacks folder |
| Uploaded files | `storage/` in the data root, or your S3 bucket | `storage/` in the TekStacks folder, or your S3 bucket |
| Database | `TEKSTACKS_DB`, default `mysql/` in the data root | Your MariaDB's own folder |
| Backups | `TEKSTACKS_BACKUPS`, default `backups/` in the data root | `storage/app/backups` in the TekStacks folder, or `BACKUP_PATH` |
| TekStacks' log | `storage/logs/laravel.log` in the data root | `storage/logs/laravel.log` in the TekStacks folder |
| Container logs | Kept by Docker, read with `docker compose logs` | The journal |

The data root is `TEKSTACKS_DATA`, or the `data` folder beside `compose.yaml` when it is unset. [Docker compose](docker-compose.md#where-your-data-lives) lists each of its folders.

The nightly backup keeps the newest seven archives, so the backups folder grows with your database and files. Check how much room is left, and what uses it:

```sh
df -h /srv/tekstacks
sudo du -sh /srv/tekstacks/*
```

with your data root for `/srv/tekstacks`. Docker keeps every image it has downloaded, so each update leaves the previous one behind:

```sh
docker system df
docker image prune -a
```

`docker system df` shows what images, containers and volumes use. `docker image prune -a` removes every image no container uses; on a server shared with other Docker sites, that includes theirs.

## After a reboot

Every long running container has `restart: unless-stopped`: the app, the queue worker, the scheduler, the websocket server, MariaDB and Redis start again by themselves when Docker does. Docker starts at boot when its service is enabled, which Docker's own packages do; to make sure:

```sh
sudo systemctl enable docker
```

The two prepare containers do not run again after a reboot. They run the next time you start the stack with `docker compose up -d`.

A container you stopped stays stopped. After `docker compose stop`, the stack stays stopped after a reboot too, until you run `docker compose up -d` again. After `docker compose down` there are no containers to restart at all.

On bare metal, the services you enabled with `systemctl enable` start at boot, and so do your web server and MariaDB when your distribution enables them.

## The release check

TekStacks sends nothing about your install anywhere unless you turn the release check on. It is off unless you tick **Check for new releases** in the installer.

When it is on, the scheduler sends the version number TekStacks runs, and nothing else, once a day at 04:15 UTC, to `https://tekstacks.org/release-check`. That server sees your server's IP address, as with any request, and answers with the latest release's version. When it is newer, every Admin sees a notice naming it, with links to its release notes and to [Updating](updating.md). When the request fails, nothing is reported and it tries again the next day.

To turn it on or off later, open **Administration**, then **Updates**. To check now instead of waiting for the next day, while it is on:

```sh
docker compose exec app artisan tekstacks:release-check
```

To send it somewhere else, set `TEKSTACKS_RELEASE_CHECK_URL` in TekStacks' `.env`, which is `config/.env` in the data root on Docker compose, then run `docker compose restart`.

## Keep a copy off the server

The nightly backup writes its archives on the same server, so a lost disk or server takes the backups with it. Keep a copy off the server as well:

- Point `TEKSTACKS_BACKUPS` at a NAS share, so archives are written there, or
- Copy the archives elsewhere after each nightly backup, for example with rsync from the root crontab. The backup runs at 03:00 UTC, so on a server whose clock is on UTC this copies at 04:00:

```sh
0 4 * * * rsync -a /srv/tekstacks/backups/ backup-host:/backups/tekstacks/
```

Each archive holds `APP_KEY` and `VAULT_KEY`, which unlock every encrypted field and the Vault, so keep the copies where only you can read them. Keep a copy of `VAULT_KEY` apart from the backups too: without it, the Vault cannot be read.

[Backup and restore](backup-and-restore.md) explains what an archive holds, where the archives go, and how to restore one.
