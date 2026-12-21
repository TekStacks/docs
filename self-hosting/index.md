---
title: Self-hosting
---

TekStacks Community runs on a server you control: one company, your own address, your data on your own disks. These guides cover installing it, keeping it up to date, and backing it up.

## Two ways to install

- [Docker compose](docker-compose.md): one compose stack runs TekStacks, its queue worker, its scheduler and its websocket server, with Caddy getting the TLS certificate for your address. MariaDB and Redis can run in the same stack or on servers you already have. Most installs should use it. On a small machine, its [lite profile](lite-profile.md) leaves out Redis and the websocket server.
- [Bare metal](bare-metal.md): TekStacks unpacked on a server with PHP, behind a web server you set up, with the queue worker and scheduler kept running as services.

[Choose your setup](choose-your-setup.md) helps you pick: on a laptop, on a server of its own, on a shared server behind a proxy, on a small machine, or from a script.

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

Street maps of your locations, and each location's map link, are off until you choose a map service. To use OpenStreetMap, add `MAP_PROVIDER=openstreetmap` to TekStacks' `.env`.

With OpenStreetMap, your locations' addresses leave your server. TekStacks sends each address to Nominatim to find where it is on the map, and by default that is the public Nominatim server the OpenStreetMap Foundation runs. The map tiles each person sees are loaded by their browser from OpenStreetMap's public tile server, which then sees their IP address and the part of the map they look at. Both public servers allow light use only.

To keep addresses and map views on servers you choose, point TekStacks at your own: set `OSM_NOMINATIM_URL` to your Nominatim server's address and `OSM_TILE_URL` to your tile server's, in the form `https://tiles.example.com/{z}/{x}/{y}.png`.

## In this section

### Install

- [Choose your setup](choose-your-setup.md): which install fits your server, and its guide.
- [Docker compose](docker-compose.md): install with the compose stack.
- [Bare metal](bare-metal.md): install on a server you set up yourself.
- [Unattended install](unattended-install.md): install from a script, with no browser.
- [Install from a TekStacks export](start-from-an-export.md): build a new install's company from a data export.

### Configure

- [HTTPS and certificates](https.md): how the Docker stack gets its certificate, and how to supply your own.
- [Mail](mail.md): turn mail on or off later, change the SMTP server, or send through an internal relay with no login.
- [Sign in with an OIDC provider](oidc-sign-in.md): letting people sign in with Authentik, Keycloak or your own Entra app, letting new people in by email domain, and making the provider the only way in.
- [Sharing a server with other sites](sharing-a-server.md): run TekStacks beside other Docker sites on one server, behind NGINX or on an address of its own.
- [Lite profile](lite-profile.md): run on a small machine with no Redis and no websocket server.
- [Importing the device library](device-library.md): load the device library's models and rack faceplates.

### Run it

- [Running TekStacks](running-tekstacks.md): what each container does, its health and logs, where data and backups live, reboots, and the release check.
- [Updating](updating.md): move to a newer release.
- [Backup and restore](backup-and-restore.md): the nightly backup and restoring an archive.
- [Commands](commands.md): the commands you run on the server by hand, for Docker compose and bare metal.
- [Help offline](help-offline.md): clone these guides and preview or build them on your own computer or server.

### Recover

- [Recovery](recovery.md): get back in when locked out, after losing the Vault key, after a failed update or onto a new server, and [start over](recovery.md#starting-over) with the old data set aside.
- [Troubleshooting](troubleshooting.md): from a symptom to its cause and fix, when the app does not start, the queue or mail stops, a certificate or port is wrong, or the installer asks for its token again.

### Move

- [Moving to another server](moving-to-another-server.md): move an install to a new server with a backup and Restore a backup.
- [Data export](../getting-started/data-export.md): download your company's records as spreadsheet files.
