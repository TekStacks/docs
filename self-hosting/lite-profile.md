---
title: Lite profile
---

The lite profile runs TekStacks on a small machine, such as a small VM or an LXC container: no Redis and no websocket server. The queue and the cache live in the database, and pages check for updates every couple of minutes instead of live.

## What changes

| | Full stack | Lite profile |
| --- | --- | --- |
| Containers | TekStacks, the queue worker, the scheduler, Reverb, MariaDB and Redis | TekStacks, the queue worker, the scheduler and MariaDB |
| Queue and cache | Redis | The database |
| Queue worker | Horizon | A plain `queue:work` |
| Notifications and lists | Update live | Update on their own every couple of minutes, or when you reload |

Everything else works the same: every feature, the nightly backup, reminders and mail.

## Start the lite profile

From the TekStacks folder, start the stack with the lite profile instead of a plain `docker compose up`:

```sh
docker compose --profile lite up -d
```

`--profile lite` replaces the profiles `COMPOSE_PROFILES` names in `.env`, so only TekStacks and the bundled MariaDB start. To make lite the default, so a plain `docker compose up -d` starts it too, set `COMPOSE_PROFILES=lite` in `.env`.

To use a MariaDB server you already have instead of the bundled one, leave every profile off: set `COMPOSE_PROFILES=` (empty) in `.env` and run `docker compose up -d`.

Then read the app's log for the install address and token, as the [Docker compose](docker-compose.md) guide says.

## Finish the install

The installer is the same as the full stack's. When it asks for Redis, choose **Skip, keep everything in the database**. TekStacks then keeps its queue and cache in the database, and the queue worker runs as a plain `queue:work` once the install is finished.

## Bare metal

A [bare metal](bare-metal.md) install runs lite the same way: skip the installer's Redis step, run `php artisan queue:work` as the queue worker, and leave Reverb out.

## Moving to the full stack later

To move to the full stack, start it without `--profile lite` (with `COMPOSE_PROFILES=mariadb,redis,reverb` in `.env`), so Redis and Reverb start too. Then point TekStacks at the bundled Redis in the data root's `config/.env`: set `REDIS_HOST=redis`, `CACHE_STORE=redis` and `QUEUE_CONNECTION=redis`, and run `docker compose up -d --force-recreate` so every container reads them. The queue worker then runs Horizon, and pages update live, since starting Reverb turns live updates on by itself.
