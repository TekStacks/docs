---
title: Unattended install
---

Install TekStacks from a script, with no browser. The installer takes each setting from an option or an environment variable, runs the same steps and checks as the browser installer, and seals the install when the last step is done.

## Run it

On bare metal, from the TekStacks folder, set the two passwords, then run `php artisan tekstacks:install --unattended` with your settings. `read -rs` waits for you to type each password without showing it or keeping it in your shell history:

```sh
read -rs TEKSTACKS_INSTALL_DB_PASSWORD
read -rs TEKSTACKS_INSTALL_ADMIN_PASSWORD
export TEKSTACKS_INSTALL_DB_PASSWORD \
  TEKSTACKS_INSTALL_ADMIN_PASSWORD

php artisan tekstacks:install \
  --unattended \
  --url=https://assets.example.com \
  --tls=letsencrypt \
  --db-host=127.0.0.1 \
  --db-database=tekstacks \
  --db-username=tekstacks \
  --company="Home Lab" \
  --admin-name="Dana Admin" \
  --admin-email=dana@example.com \
  --timezone=America/Chicago
```

With Docker compose, set the passwords the same way, then run the command in the app container with your settings, passing the passwords with `-e`:

```sh
docker compose exec \
  -e TEKSTACKS_INSTALL_DB_PASSWORD \
  -e TEKSTACKS_INSTALL_ADMIN_PASSWORD \
  app artisan tekstacks:install \
  --unattended \
  --url=https://assets.example.com \
  --tls=letsencrypt \
  ...
```

On Docker, saving the address also restarts TekStacks' web server on it with HTTPS, and port 8080 stops answering, as [HTTPS and certificates](https.md) explains. With `--tls=proxy`, TekStacks serves no HTTPS itself and port 8080 keeps answering, as the port your proxy forwards to: see [None (behind a proxy)](https.md#none-behind-a-proxy).

It runs the preflight first and writes a minimal `.env` with an `APP_KEY` when there is none, as the [bare metal](bare-metal.md) guide describes. Then it works through each step in order, printing a line as each one finishes: the database, the address, Redis, mail, file storage, then the company and its first Admin. No install token is printed, since no browser needs one.

When a setting is missing or a step fails, the command prints the step and its error, names the option or variable to set, and stops with a non-zero exit code. Nothing is sealed until the last step, so fix the setting and run it again: steps that already finished run again with the same settings, and a database that stopped part way is picked up. The install refuses to run on an install that is already sealed.

When it finishes, it prints the address to sign in at and the Admin's email. Then keep the queue worker and scheduler running, as [Keep TekStacks running](bare-metal.md#keep-tekstacks-running) says.

## Settings

Every setting is an option or an environment variable of the same name: `--db-host` is also `TEKSTACKS_INSTALL_DB_HOST`. An option wins over its variable.

Passwords and keys are environment variables only, never options, so they never reach your shell history or the server's process list. The command never prints them.

### Address

- `--url` or `TEKSTACKS_INSTALL_URL`: The `https://` address TekStacks is served on, with a port if you need one.
- `--tls` or `TEKSTACKS_INSTALL_TLS`: How the certificate is obtained: `letsencrypt` for a public name, `internal` for an IP address or a `.lan`, `.local` or `.test` name, `certificate` for your own, or `proxy` when a reverse proxy in front of TekStacks handles HTTPS ([None (behind a proxy)](https.md#none-behind-a-proxy)).

### Database

- `--db-host` or `TEKSTACKS_INSTALL_DB_HOST`: The MariaDB server's host name or IP address.
- `--db-port` or `TEKSTACKS_INSTALL_DB_PORT`: Its port, 3306 unless you set one.
- `--db-database` or `TEKSTACKS_INSTALL_DB_DATABASE`: An empty database, or one holding an install of TekStacks that stopped part way.
- `--db-username` or `TEKSTACKS_INSTALL_DB_USERNAME`: A user with every right on that database.
- `TEKSTACKS_INSTALL_DB_PASSWORD`, a variable only: Its password.

### Redis

Optional. Without a Redis host, the cache and the queue use the database.

- `--redis-host` or `TEKSTACKS_INSTALL_REDIS_HOST`: The Redis server's host name or IP address.
- `--redis-port` or `TEKSTACKS_INSTALL_REDIS_PORT`: Its port, 6379 unless you set one.
- `TEKSTACKS_INSTALL_REDIS_PASSWORD`, a variable only: Its password, if it has one.

### Mail

Optional. Without a mail host, mail is off and TekStacks keeps notices in each person's Inbox.

- `--mail-host` or `TEKSTACKS_INSTALL_MAIL_HOST`: The SMTP server's host name or IP address.
- `--mail-port` or `TEKSTACKS_INSTALL_MAIL_PORT`: Its port, 587 unless you set one.
- `--mail-encryption` or `TEKSTACKS_INSTALL_MAIL_ENCRYPTION`: `tls` to upgrade with STARTTLS (the default), `ssl` for TLS from the start, or `none` to send in plain text through a relay on a trusted internal network.
- `--mail-username` or `TEKSTACKS_INSTALL_MAIL_USERNAME`: The user to sign in to the server as, if it needs one.
- `TEKSTACKS_INSTALL_MAIL_PASSWORD`, a variable only: Its password.
- `--mail-from` or `TEKSTACKS_INSTALL_MAIL_FROM`: The address TekStacks sends from.
- `--mail-from-name` or `TEKSTACKS_INSTALL_MAIL_FROM_NAME`: The name that mail comes from, such as your company's name. TekStacks unless you set one.
- `--mail-test-to` or `TEKSTACKS_INSTALL_MAIL_TEST_TO`: Sends a test message to this address. A failed test stops the install.

### File storage

Optional. Without a bucket, files are stored on this server's disk.

- `--s3-bucket` or `TEKSTACKS_INSTALL_S3_BUCKET`: The S3 compatible bucket.
- `--s3-region` or `TEKSTACKS_INSTALL_S3_REGION`: Its region, such as `us-east-1`.
- `--s3-endpoint` or `TEKSTACKS_INSTALL_S3_ENDPOINT`: The store's address, for any store that is not Amazon S3.
- `--s3-path-style` or `TEKSTACKS_INSTALL_S3_PATH_STYLE`: Puts the bucket in the path rather than the host name, as MinIO and some other stores need. Set the variable to `true`.
- `TEKSTACKS_INSTALL_S3_KEY`, a variable only: The access key.
- `TEKSTACKS_INSTALL_S3_SECRET`, a variable only: The secret key.

TekStacks checks the bucket before it saves the settings.

### Company and first Admin

- `--company` or `TEKSTACKS_INSTALL_COMPANY`: Your company's name.
- `--admin-name` or `TEKSTACKS_INSTALL_ADMIN_NAME`: The first Admin's name.
- `--admin-email` or `TEKSTACKS_INSTALL_ADMIN_EMAIL`: The email address they sign in with.
- `TEKSTACKS_INSTALL_ADMIN_PASSWORD`, a variable only: The password they sign in with.
- `--timezone` or `TEKSTACKS_INSTALL_TIMEZONE`: The company's time zone, such as `America/Chicago`. UTC unless you set one.

The Admin adds everyone else in Settings once signed in.
