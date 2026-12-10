---
title: Troubleshooting
---

Find what is wrong from what you see. Each section starts from a symptom, shows how to confirm its cause with a command or a line in a log, gives the fix, and links the guide with the details. For getting back in when locked out, a lost Vault key, a failed update or a dead server, see [Recovery](recovery.md).

Run each command from the TekStacks folder: on Docker compose, where `compose.yaml` is; on bare metal, as the user who owns the TekStacks folder.

## The app does not start

TekStacks does not open in the browser, or the address times out. On Docker compose, list every container, the stopped ones too:

```sh
docker compose ps -a
```

The app should show `Up` and `healthy`. While a newer image backs up and migrates, it shows `health: starting` for up to 15 minutes: wait for it. When the app shows `Restarting`, `unhealthy` or is missing, read its log; when a prepare container shows an exit code other than `Exited (0)`, the app never started, so read that container's log instead:

```sh
docker compose logs app
docker compose logs prepare
```

The last lines say why. The common ones:

- **`Could not reach a database server at ...`**: the database is down or its settings are wrong. With the bundled MariaDB, read `docker compose logs mariadb`; with your own, check that it is up and that the server reaches it. Once it answers, run `docker compose restart app`.
- **`Could not give ... to 1000:1000; check the owner of that folder.`**: a folder in the data root belongs to another user, often on an NFS or SMB share that refuses to change it. Give the folder to the user and group `PUID` and `PGID` name, or set them to the owner the share expects ([Who owns the files](docker-compose.md#who-owns-the-files)), then run `docker compose up -d`.
- **`TekStacks ... is older than ..., the version that last migrated this database.`**: the image is older than the release that last ran on this database, which TekStacks refuses. Download the newer release's `compose.yaml` again, or roll back on purpose as [Going back to an older release](updating.md#going-back-to-an-older-release) describes.
- **`The backup failed, so the database was not migrated.`**: a newer image could not take its backup, most often because the disk is full. Check the room left with `df -h`, free some ([Where things live](running-tekstacks.md#where-things-live)), then run `docker compose up -d`.

Anything else, or an app that is `unhealthy` with nothing in its log, is in TekStacks' own log, `storage/logs/laravel.log` in the data root. [Check that it is running](running-tekstacks.md#check-that-it-is-running) explains the health check.

On bare metal, a page that shows an error or nothing at all is explained in `storage/logs/laravel.log` in the TekStacks folder, or in your web server's error log. `curl -fsS https://<your address>/up` answers once TekStacks itself runs.

## The queue or scheduler is not running

Mail, imports and other background work never finish, reminders do not go out, or no new archive appears in the backups folder overnight while **Back up every night** is on. The queue worker runs background work and sends mail; the scheduler runs reminders, the nightly backup and the release check. On Docker compose, check that both are up:

```sh
docker compose ps
```

When `queue` or `scheduler` is missing or not `Up`, read its log:

```sh
docker compose logs queue
docker compose logs scheduler
```

- **`Waiting for the installer to finish before starting the queue.`** (or the scheduler): they start only once the install is finished. Finish it in the browser and they start by themselves. If the install is finished and the line keeps showing, they cannot read the database: see [The app does not start](#the-app-does-not-start).
- **Not started at all, or `Created`**: each waits for the app to be healthy before it starts, so fix the app first ([The app does not start](#the-app-does-not-start)).
- **Stopped after `docker compose stop` or a crash**: start them again with `docker compose up -d`.

[What each container does](running-tekstacks.md#what-each-container-does) explains each container's job.

On bare metal, check the two services and read their logs:

```sh
systemctl status tekstacks-queue tekstacks-scheduler
journalctl -u tekstacks-queue
journalctl -u tekstacks-scheduler
```

A service that is `inactive` or not found was never set up or enabled. Set it up as [Keep TekStacks running](bare-metal.md#keep-tekstacks-running) describes, then start both, now and at every boot:

```sh
sudo systemctl enable --now tekstacks-queue tekstacks-scheduler
```

## Mail does not send

Invites, reminders or password reset emails never arrive. First send a test message, which goes straight to the mail server rather than through the queue. An Admin opens **Administration**, then **Mail**, and clicks **Send test**, or on the server, on Docker compose:

```sh
docker compose exec app artisan mail:setup
```

On bare metal:

```sh
php artisan mail:setup
```

and answers yes to **Send a test message?**. What the test shows points at the cause:

- **Mail is off**: TekStacks was installed without mail, or an Admin turned it off. While mail is off, TekStacks mails nothing and puts notices in each person's Inbox instead. Turn mail on in either place ([Mail](mail.md)).
- **Not sent**, with the mail server's reason: the host, port, encryption, username or password is wrong, or the server refuses the From address. `mail:setup` saves the settings and shows the server's reason too. Fix the setting it names. For an internal relay with no login, use the settings in [Send through a relay with no login](mail.md#send-through-a-relay-with-no-login).
- **The test arrives, but other mail does not**: the queue worker sends every other message, so it is not running. See [The queue or scheduler is not running](#the-queue-or-scheduler-is-not-running). A message the queue failed to send is in `storage/logs/laravel.log`, with the mail server's reason.
- **Nothing arrives and no error shows**: look in the spam folder, and check that the mail server accepts mail from the From address's domain.
- **Mail reaches everyone but one person**: when mail sent through Amazon SES bounces for good or is marked as spam, TekStacks stops mailing that address, and **Users** shows `Email bounced: no mail is sent to this address.` under their name. Fix the address, or once the mailbox works again, let TekStacks mail it: on Docker compose, `docker compose exec app artisan mail:unsuppress dana@example.com`; on bare metal, `php artisan mail:unsuppress dana@example.com`.

If the **Mail** page shows **Set on the server** and has no **Save** button, a mail setting in the server's environment wins over what TekStacks saves: change it there ([When the server sets mail](mail.md#when-the-server-sets-mail)).

## Certificate errors

The browser warns that the connection is not private, or does not connect over HTTPS at all. See which certificate the server sends, with your address for `assets.example.com`:

```sh
openssl s_client -connect assets.example.com:443 -servername assets.example.com </dev/null | openssl x509 -noout -issuer -subject -dates
```

The issuer, the name and the dates it prints point at the cause:

- **Issued by Caddy's local authority**, for an IP address or a `.lan`, `.local` or `.test` name: the certificate is right, and the computer does not trust its issuer yet. Add the data root's `caddy/data/caddy/pki/authorities/local/root.crt` to each computer's trusted roots ([Trust the internal certificate](https.md#trust-the-internal-certificate)).
- **No certificate, or a connection error**, for a public name: Let's Encrypt has not issued one yet. The first takes up to a minute, so wait and reload. If it still fails, `docker compose logs app` shows Caddy's reason. Let's Encrypt needs the name's DNS record pointing at this server and ports 80 and 443 reachable from the internet, forwarded on your router or firewall when the server is behind one ([Let's Encrypt](https.md#let-s-encrypt)).
- **Your own certificate, expired or for another name**: replace the data root's `caddy/certificate.pem` (the certificate with its chain) and `caddy/key.pem`, then run `docker compose restart app`. Until both files are there, the installer stays on plain HTTP and `docker compose logs app` names the missing one ([Your own certificate](https.md#your-own-certificate)).
- **Behind a proxy**: the browser sees the proxy's certificate, not TekStacks', so renew or replace it on the proxy ([None (behind a proxy)](https.md#none-behind-a-proxy)).

On bare metal, your web server holds the certificate: renew or replace it there, then reload the web server.

## A port is already in use

`docker compose up -d` stops with `port is already allocated` when another container holds the port, or `address already in use` when a program on the server does, such as a web server. The error names the port. See what holds it, over TCP or UDP (HTTPS uses UDP 443 too):

```sh
sudo ss -tulnp | grep -E ':(80|443|8080) '
```

The fix depends on the port:

- **80 or 443, behind a proxy on the same server.** A proxy such as NGINX or Apache holds ports 80 and 443 and forwards to TekStacks, so TekStacks must not publish them. They come from `compose.https.yaml`: take it out of `COMPOSE_FILE` in `.env`, beside `compose.yaml`:

  ```ini
  COMPOSE_FILE=compose.yaml
  ```

  Keep any `compose.override.yaml` of yours on the line, as `COMPOSE_FILE=compose.yaml:compose.override.yaml`. Then run `docker compose up -d`. The proxy forwards to port 8080, and in the installer's address step you choose **None (behind a proxy)** ([None (behind a proxy)](https.md#none-behind-a-proxy)). With other Docker sites on the server, [Sharing a server with other sites](sharing-a-server.md) sets them all up behind one proxy, or gives TekStacks an address of its own.
- **80 or 443, with TekStacks' own HTTPS.** Before you save the address in the installer, set `TEKSTACKS_HOST_HTTPS_PORT` or `TEKSTACKS_HOST_HTTP_PORT` in `.env` to a free port, such as `TEKSTACKS_HOST_HTTPS_PORT=8443`, then run `docker compose up -d`. The address then carries that port. To change it after the address is saved, follow [How the stack starts](https.md#how-the-stack-starts).
- **8080.** Set `TEKSTACKS_HTTP_PORT` in `.env` to a free port, such as `TEKSTACKS_HTTP_PORT=8081`, then run `docker compose up -d`. Open the installer on that port, and behind a proxy, forward to it.

## An upload fails with 413 behind a proxy

A restore, an import or an attachment stops part way, and the installer says `The server refused a piece of the upload as too large`. The proxy's access log, or the browser's network tab, shows the 413 (NGINX's error log says `client intended to send too large body`): the proxy refused a request larger than its limit before TekStacks saw it. NGINX allows 1 MB by default. Add this line inside the `server` block, beside `ssl_certificate`:

```nginx
client_max_body_size 110m;
```

Then check and load it:

```sh
sudo nginx -t
sudo systemctl reload nginx
```

On Apache, `LimitRequestBody` sets the limit: keep it at `110M` or more.

A restore or an import that uploads, then ends in `504 Gateway Timeout` while the page says to keep it open, hit the proxy's 60 second wait instead. Add `proxy_read_timeout 3600s;` and `proxy_send_timeout 3600s;` to NGINX's `location /` block, or `ProxyTimeout 3600` to Apache's. The [NGINX block](https.md#nginx) in HTTPS and certificates has all three lines.

## The installer asks for a token again

The installer shows the install token page again, part way through. The right token unlocks the installer in that browser only, for as long as its session lasts, so it asks again in another browser, at another address, or after two hours left idle. Steps you finished are kept: once you paste the token and choose the same way in, the installer goes on from the next step.

- **After you saved the address**, your browser is sent to the new address, which is a new session: paste the same token. It is still good.
- **The page says `That install token is wrong or has expired.`**: the token is good for 24 hours after it is printed, and each new one replaces the last. On Docker compose a token is printed each time the app container starts, so a restart or a reboot before the install was finished replaced the one you have. Each rejected try writes `Install token rejected` to `storage/logs/laravel.log`, with the reason. Get a new token on Docker compose with:

  ```sh
  docker compose restart app
  docker compose logs app | grep -A6 "install token"
  ```

  On bare metal, run the install command again, which prints a new one:

  ```sh
  php artisan tekstacks:install
  ```

- **The page says `Too many tries.`**: after five wrong tries, your browser's address waits a minute before any token is checked. Wait, then paste the token from the newest log.

[Finish in the browser](docker-compose.md#finish-in-the-browser) and [Start the installer](bare-metal.md#start-the-installer) explain the token.

## An export was made this week and you need another

**Data export** says when you can ask for another export, and **Prepare an export** cannot be clicked. A company can ask for an export once a week, and never while one is being prepared or ready to download ([Data export](../getting-started/data-export.md)). To ask again now, delete the company's exports on the server, with its subdomain for `<subdomain>`. On Docker compose:

```sh
docker compose exec app artisan exports:clear <subdomain>
```

On bare metal:

```sh
php artisan exports:clear <subdomain>
```

It lists the company's exports, with the day each was asked for and its status, and asks before it deletes them: each zip and its record, including one still being prepared. Add `--force` to delete without asking, in a script. When it answers `No company has that subdomain.`, it lists the subdomains there are: run it again with yours. Once they are deleted, an Admin clicks **Prepare an export** again. Download any export you still need first, since it is deleted with the rest.
