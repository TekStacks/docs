---
title: Bare metal
---

Install TekStacks Community on a server you set up yourself, with PHP, a web server, and services that keep the queue worker and scheduler running.

## Requirements

- **PHP 8.4 or newer**, on the command line and for the web server, with these extensions: bcmath, ctype, curl, dom, fileinfo, filter, iconv, imagick, intl, mbstring, openssl, pcntl, pdo_mysql, posix, session, simplexml, sodium, tokenizer, xmlreader and zip. Imagick reads record photos; for HEIC photos from phones, ImageMagick also needs libheif's HEVC decoder (on Debian, the `libheif-plugin-libde265` package).
- **MariaDB**, on the same server or another one.
- **A web server** whose site points at the `public` folder of your TekStacks folder, with a TLS certificate for your address.
- **Write access** for the web server to `.env`, the `storage` folder and `bootstrap/cache`. Everything else in the TekStacks folder can stay read only to it.

Redis and an SMTP server are optional, as the [Self-hosting overview](index.md) says.

The examples on this page put TekStacks in `/var/www/tekstacks`, run as the `www-data` user, and use PHP 8.5's FPM socket at `/run/php/php8.5-fpm.sock`. Change them to suit your server.

## Get TekStacks

A release tarball holds everything TekStacks needs to run: its code, Composer's packages without dev dependencies, and the built assets, so the server needs no npm. Unpack it where your web server serves it from, and give it to the web server's user:

```sh
tar -xzf tekstacks-1.4.0.tar.gz
sudo mv tekstacks-1.4.0 /var/www/tekstacks
sudo chown -R www-data:www-data /var/www/tekstacks
```

To build a tarball yourself, from a git clone of TekStacks on a machine with git, PHP, Composer and Node:

```sh
git clone --recurse-submodules <the TekStacks repository> tekstacks
cd tekstacks
bin/release-tarball
```

It writes `tekstacks-<version>.tar.gz` into the folder, and refuses to keep one that holds a dev dependency or is missing its built assets.

Updating later with `php artisan tekstacks:update` runs `composer install --no-dev`, so install Composer on the server too, as [Updating](updating.md) explains.

## Start the installer

From the TekStacks folder, as the user who owns it, run:

```sh
php artisan tekstacks:install
```

It checks the server first and prints a table of each check: the PHP version, each extension, the folders TekStacks writes, and its `VERSION` file. When a check fails it names it and stops, so fix it and run the command again.

When every check passes, it makes sure TekStacks has a `.env` file. If there is none, it writes a minimal `.env` with a new `APP_KEY`, `APP_NAME=TekStacks`, sessions and cache on files, the queue on the database and mail off, so nothing needs Redis yet. The browser installer sets your database and the rest. If `.env` is there but its `APP_KEY` is empty, it generates one. It never replaces an `APP_KEY` that is already set, since your encrypted data cannot be read without it, so keep a copy of `.env` somewhere safe.

It then lists the paths your web server must be able to write, links `public/storage` so uploaded files load, and prints an **install token**. Open TekStacks in a browser at its address and paste the token when it asks.

Until you run it, every page of TekStacks says to run it. Once there is a token, every page asks for it. The right token unlocks the installer in that browser only. After five wrong tries, the browser's address waits a minute before it can try again, and every wrong try is written to TekStacks' log.

The token is shown only once and expires 24 hours after it is printed. If you lose it or it expires, run the command again: you get a new token, and the old one stops working. Keep it private, since whoever has it can finish the install.

## Connect your database

Once the installer is unlocked, it asks for your MariaDB server: its host and port, the database, and a user and password. Create the database and the user first, and give the user every right on that database. The database must be empty, or hold an install of TekStacks that stopped part way: TekStacks refuses a database that holds another application's tables.

Choose **Connect** and TekStacks tests the connection. When it fails, the installer says why (the server could not be reached, it refused the user and password, or it has no such database) and saves nothing. It never connects to link-local or cloud metadata addresses such as `169.254.169.254`; addresses on your own network and on the server itself are fine.

When the connection works, TekStacks sets up its tables, which takes a minute or so, and only then saves the settings to `.env` as the `DB_` lines. If you close the browser part way, open TekStacks again and paste the token: the installer works out from the database which step is next, so a step that stopped part way is asked for again and a finished one is skipped.

## Your address and HTTPS

Next the installer asks for TekStacks' address and how its HTTPS certificate is obtained. It proposes `https://` and the name or IP address your browser used, and the certificate that suits it:

- **Let's Encrypt** for a public name, such as `assets.example.com`. The name must point at this server, with ports 80 and 443 open to the internet.
- **A private certificate authority** for an IP address or a name on your own network, such as `.lan`, `.local` or `.test`. Browsers warn until each computer that opens TekStacks trusts the authority's root certificate.
- **Your own certificate**, from your company's own certificate authority.
- **None (behind a proxy)**, when a reverse proxy or load balancer in front of your web server handles HTTPS. TekStacks believes its `X-Forwarded-Proto`, `X-Forwarded-Host` and `X-Forwarded-For` only from the loopback and private network addresses; [HTTPS and certificates](https.md#none-behind-a-proxy) shows the proxy's configuration.

Let's Encrypt cannot issue a certificate for an IP address or a private name, so the installer refuses that pairing. Choose **Save the address** and TekStacks writes it to `.env` as `APP_URL`, with the certificate choice as `TEKSTACKS_TLS` (`letsencrypt`, `internal`, `certificate` or `proxy`). Once installed, TekStacks answers only on that address: a request for any other name gets a 404.

The installer does not change your web server. Set its site to the same address and certificate, with `root` at TekStacks' `public` folder. Requests for `/app/` go to Reverb on `127.0.0.1:8080` when you run it (see [Keep TekStacks running](#keep-tekstacks-running)); without Reverb that part is never asked for.

### Caddy

```
assets.example.com {
	root * /var/www/tekstacks/public
	encode zstd gzip

	@reverb path /app /app/*
	handle @reverb {
		reverse_proxy 127.0.0.1:8080
	}

	handle {
		php_fastcgi unix//run/php/php8.5-fpm.sock
		file_server
	}
}
```

That block gets a Let's Encrypt certificate by itself. For a private certificate authority, add `tls internal` inside it; for your own certificate, `tls /path/to/certificate.pem /path/to/key.pem`.

### nginx

```nginx
server {
    listen 80;
    server_name assets.example.com;
    return 301 https://$host$request_uri;
}

server {
    listen 443 ssl;
    http2 on;
    server_name assets.example.com;
    root /var/www/tekstacks/public;
    index index.php;

    ssl_certificate /etc/ssl/tekstacks/certificate.pem;
    ssl_certificate_key /etc/ssl/tekstacks/key.pem;

    client_max_body_size 110m;

    location /app/ {
        proxy_pass http://127.0.0.1:8080;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_read_timeout 120s;
    }

    location / {
        try_files $uri $uri/ /index.php?$query_string;
    }

    location ~ \.php$ {
        fastcgi_pass unix:/run/php/php8.5-fpm.sock;
        fastcgi_param SCRIPT_FILENAME $realpath_root$fastcgi_script_name;
        include fastcgi_params;
        fastcgi_read_timeout 3600s;
    }

    location ~ /\.(?!well-known) {
        deny all;
    }
}
```

Point `ssl_certificate` and `ssl_certificate_key` at your certificate, with its chain, and its key. nginx does not get a certificate by itself: use your own, or one from a tool such as certbot.

`fastcgi_read_timeout` lets a restore or an import run for up to an hour: each finishes inside one request, and nginx gives up waiting on PHP after 60 seconds by default, with a 504.

Uploads up to 100 MB need PHP to accept them too. In PHP's `php.ini` for FPM, set `upload_max_filesize = 100M` and `post_max_size = 110M`, then restart PHP FPM.

## Mail

The installer then asks for your SMTP server: its host and port, the encryption (STARTTLS, usually on port 587, SSL/TLS on port 465, or None for a relay on a trusted internal network), a username and password if it needs them, the address TekStacks' mail comes from, and the **From name** people see it come from (your app's name unless you change it). Enter an address under **Send a test message to** and TekStacks saves the settings, then mails it. When the test fails, the settings are still saved and the installer shows why, so you can correct them and save again.

Choose **Skip, leave mail off** to install without mail. Invites then give you a join link to pass on, and notices land in each person's Inbox. Either way you can change mail later in Settings, or with `php artisan mail:setup`. Both take effect at once: the queue workers restart with the new settings.

## Choose where files go

Once mail is set up or skipped, the installer asks where TekStacks keeps uploaded files, documentation attachments, logos and exports.

- **Keep files on this server** stores them in the `storage` folder. Choose it when you are not sure: it needs nothing else, and it is what TekStacks saves as `FILES_DISK=local`.
- **An S3 compatible bucket** stores them on any store that speaks the S3 protocol, such as MinIO, Backblaze B2, Wasabi or Amazon S3. Enter the store's endpoint (leave it empty for Amazon S3), its region, the bucket, and an access key and secret key that can read, write, list and delete in that bucket. Tick **Path style addresses** for MinIO and most stores you run yourself.

For a bucket, TekStacks writes a small test file, reads it back and deletes it, and saves the settings only when all three work. When one fails, the installer shows the store's own error, such as `NoSuchBucket` or `AccessDenied`, and saves nothing. As with the database, it never connects to link-local or cloud metadata addresses.

Once saved, `php artisan files:check` proves the storage works at any time, and says where the files go.

## Your company and first admin

Once files have a home, the installer asks for your company's name, and for the first admin's name, email, password (typed twice) and time zone. The admin signs in with that email and password and adds everyone else in Settings.

TekStacks sends nothing about your install anywhere. Tick **Check for new releases** if you want it to learn about new versions: once a day the scheduler sends the version number TekStacks runs, and nothing else, to tekstacks.org, and keeps the latest version it hears of. It is off unless you tick it. When the request fails, nothing is reported and it tries again the next day. To send it somewhere else, set `TEKSTACKS_RELEASE_CHECK_URL` in `.env`.

When a newer release is out, every Admin sees a notice at the top of each page naming it, with links to its release notes and to [Updating](updating.md). **Dismiss** hides it for everyone until the next release. To turn the check on or off later, open **Administration**, then **Updates**.

Choose **Finish installing** and TekStacks creates the company and its admin. If `.env` has no `VAULT_KEY`, it generates one first, so the Vault is on from the start; it never replaces a `VAULT_KEY` that is already set. Keep a copy of `VAULT_KEY` apart from your database backups. Then TekStacks seals the install: the installer closes, the install token stops working, and you are signed in as the admin.

To bring a company from TekStacks Cloud or another TekStacks instead of starting empty, choose **Start from a TekStacks export** after you paste the token; [Install from a TekStacks export](start-from-an-export.md) explains it.

## Keep TekStacks running

TekStacks needs three things running beside the web server: the queue worker (`php artisan queue:work`), the scheduler and, optionally, Reverb (`php artisan reverb:start`). Under systemd, each is a unit file in `/etc/systemd/system`, run as the web server's user so what it writes is owned like the rest of TekStacks.

### The queue worker

It sends mail and runs background work. Save this as `/etc/systemd/system/tekstacks-queue.service`:

```ini
[Unit]
Description=TekStacks queue worker
After=network-online.target mariadb.service
Wants=network-online.target

[Service]
User=www-data
Group=www-data
WorkingDirectory=/var/www/tekstacks
ExecStart=/usr/bin/php /var/www/tekstacks/artisan queue:work --tries=3
Restart=always
RestartSec=5

[Install]
WantedBy=multi-user.target
```

`php artisan tekstacks:update` stops the worker when it is done, so it starts again on the new code; `Restart=always` is what starts it.

### The scheduler

It sends reminders and runs the nightly backup. Save this as `/etc/systemd/system/tekstacks-scheduler.service`:

```ini
[Unit]
Description=TekStacks scheduler
After=network-online.target mariadb.service
Wants=network-online.target

[Service]
User=www-data
Group=www-data
WorkingDirectory=/var/www/tekstacks
ExecStart=/usr/bin/php /var/www/tekstacks/artisan schedule:work
Restart=always
RestartSec=5

[Install]
WantedBy=multi-user.target
```

Then start both, now and at every boot:

```sh
sudo systemctl daemon-reload
sudo systemctl enable --now tekstacks-queue tekstacks-scheduler
```

Without systemd, run the scheduler from the web server user's crontab instead, with your TekStacks folder for `/path/to/tekstacks`:

```sh
* * * * * cd /path/to/tekstacks && php artisan schedule:run
```

### Reverb

Reverb updates pages live, without a reload. It is optional: without it, pages check for updates every couple of minutes, as the [lite profile](lite-profile.md) does. To run it, add these lines to `.env`, with a random number of your own for `REVERB_APP_ID` and two random strings of letters and digits for the key and secret:

```sh
BROADCAST_CONNECTION=reverb
REVERB_APP_ID=482913
REVERB_APP_KEY=<20 random letters and digits>
REVERB_APP_SECRET=<20 random letters and digits>
REVERB_HOST=127.0.0.1
REVERB_PORT=8080
REVERB_SCHEME=http
```

TekStacks sends updates to Reverb on `127.0.0.1:8080`, and browsers reach it through your web server's `/app/` path, as the examples in [Your address and HTTPS](#your-address-and-https) set up. Save this as `/etc/systemd/system/tekstacks-reverb.service`:

```ini
[Unit]
Description=TekStacks Reverb
After=network-online.target
Wants=network-online.target

[Service]
User=www-data
Group=www-data
WorkingDirectory=/var/www/tekstacks
ExecStart=/usr/bin/php /var/www/tekstacks/artisan reverb:start --host=127.0.0.1 --port=8080
Restart=always
RestartSec=5

[Install]
WantedBy=multi-user.target
```

Then start it, and have TekStacks and the queue worker read the new `.env` lines:

```sh
sudo systemctl daemon-reload
sudo systemctl enable --now tekstacks-reverb
cd /var/www/tekstacks
sudo -u www-data php artisan optimize:clear
sudo -u www-data php artisan queue:restart
```

## An install that is already finished

Once the install is finished, the command refuses to run. To reopen the installer on a finished install, run it with `--reset` in a terminal:

```sh
php artisan tekstacks:install --reset
```

It asks you to type your company name back, and changes nothing unless it matches exactly. The reset is logged, and any install token from before stops working: use the new one the command prints.

## Locked out by your sign in provider

When an Admin has turned on **Only allow sign in with** your OIDC provider and the provider is down or set up wrong, nobody can sign in from the browser. Turn password, passkey and authenticator app sign in back on from a terminal, in the TekStacks folder:

```sh
php artisan tekstacks:sign-in --allow-local
```

It needs nothing from the provider. It says what it changed and records it in the activity log as the System. Sign in with your password, fix the provider in Settings, then turn **Only allow sign in with** on again. On Docker compose, run `docker compose exec app artisan tekstacks:sign-in --allow-local` from the TekStacks folder, where `compose.yaml` is.
