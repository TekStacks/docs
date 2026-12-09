---
title: Choose your setup
---

TekStacks Community installs a few ways. Find the setup closest to yours and start with its guide. Each guide lists what the server needs.

## Trying it on a laptop

**Use it when** you want to see TekStacks working before you give it a server: on your own computer, with Docker installed.

Start the stack from [Docker compose](docker-compose.md) and open it at `http://localhost:8080`. For HTTPS on your own machine, use a `.test` or `.local` name with [a private certificate authority](https.md#a-private-certificate-authority). Nothing needs to reach the internet.

## One server with its own HTTPS

**Use it when** a server runs TekStacks and nothing else, and TekStacks should answer on ports 80 and 443 itself.

Follow [Docker compose](docker-compose.md). Caddy, in the stack, gets the certificate: from [Let's Encrypt](https.md#let-s-encrypt) for a public name, so there is no web server or certificate to install yourself.

## A shared server behind NGINX

**Use it when** TekStacks shares its server with other sites, such as other Docker stacks behind NGINX, so it cannot have ports 80 and 443 to itself.

Install with [Docker compose](docker-compose.md), then follow [Sharing a server with other sites](sharing-a-server.md): NGINX in front of every site, or an address of TekStacks' own, so no two sites fight over the same ports. With Apache or another proxy in front, [None (behind a proxy)](https.md#none-behind-a-proxy) shows its settings.

## A small machine

**Use it when** TekStacks runs on a small VM or an LXC container with little memory to spare.

Use the [Lite profile](lite-profile.md): no Redis and no websocket server, with the queue and cache in the database. It works with Docker compose and on bare metal.

## Bare metal

**Use it when** you do not use Docker, or you want TekStacks on a web server and PHP you already run and manage.

Follow [Bare metal](bare-metal.md): you unpack TekStacks, point your web server at it and keep its queue worker and scheduler running as services.

## Unattended or scripted

**Use it when** installs are automated, such as from a provisioning script or for a test install you rebuild often.

Follow [Unattended install](unattended-install.md): the installer takes each setting from an option or an environment variable, with no browser.
