---
title: Self-hosting
---

TekStacks Community runs on a server you control: one company, your own address, your data on your own disks. These guides cover installing it, keeping it up to date, and backing it up.

## Two ways to install

- [Docker compose](docker-compose.md): one compose stack runs TekStacks, its queue worker, its scheduler and its websocket server, with Caddy getting the TLS certificate for your address. MariaDB and Redis can run in the same stack or on servers you already have. Most installs should use it. On a small machine, its [lite profile](lite-profile.md) leaves out Redis and the websocket server.
- [Bare metal](bare-metal.md): TekStacks unpacked on a server with PHP, behind a web server you set up, with the queue worker and scheduler kept running as services.

## Requirements

| What | Docker compose | Bare metal |
| --- | --- | --- |
| Server | A Linux server with Docker Engine and the Compose plugin | A Linux server |
| Address | A public domain name (Caddy gets a Let's Encrypt certificate), or an IP address or a `.lan`, `.local` or `.test` name (Caddy's internal certificate authority) | A domain name, IP address or LAN name for the server, and a TLS certificate for it |
| PHP | Included in the image | PHP 8.4 or newer |
| Database | MariaDB, bundled or your own | MariaDB |
| Redis | Bundled, your own, or none with the lite profile | Your own, or none with the lite profile |
| Mail | Optional: an SMTP server | Optional: an SMTP server |
| Files | This server's disk, or any S3 compatible store | This server's disk, or any S3 compatible store |

Without mail, TekStacks keeps its notices and reminders in each person's [Inbox](../getting-started/inbox.md) instead of emailing them.

## Maps and your privacy

Street maps of your locations are off until you choose a map service. To use OpenStreetMap, add `MAP_PROVIDER=openstreetmap` to TekStacks' `.env`.

With OpenStreetMap, your locations' addresses leave your server. TekStacks sends each address to Nominatim to find where it is on the map, and by default that is the public Nominatim server the OpenStreetMap Foundation runs. The map tiles each person sees are loaded by their browser from OpenStreetMap's public tile server, which then sees their IP address and the part of the map they look at. Both public servers allow light use only.

To keep addresses and map views on servers you choose, point TekStacks at your own: set `OSM_NOMINATIM_URL` to your Nominatim server's address and `OSM_TILE_URL` to your tile server's, in the form `https://tiles.example.com/{z}/{x}/{y}.png`.

## In this section

- [Docker compose](docker-compose.md): install with the compose stack.
- [HTTPS and certificates](https.md): how the Docker stack gets its certificate, and how to supply your own.
- [Bare metal](bare-metal.md): install on a server you set up yourself.
- [Unattended install](unattended-install.md): install from a script, with no browser.
- [Lite profile](lite-profile.md): run on a small machine with no Redis and no websocket server.
- [Mail](mail.md): turn mail on or off later, change the SMTP server, or send through an internal relay with no login.
- [Sign in with an OIDC provider](oidc-sign-in.md): letting people sign in with Authentik, Keycloak or your own Entra app, letting new people in by email domain, and making the provider the only way in.
- [Updating](updating.md): move to a newer release.
- [Backup and restore](backup-and-restore.md): the nightly backup and restoring an archive.
- [Install from a TekStacks export](start-from-an-export.md): build a new install's company from a data export.
- [Importing the device library](device-library.md): load NetBox's device models and rack faceplates.
