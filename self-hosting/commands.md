---
title: Commands
---

The commands you run on the server by hand, in the order an install meets them. Each says what it does and when to use it, and links to the guide that covers it in full. Commands the scheduler runs by itself are not listed.

Run each command from the TekStacks folder: on Docker compose, where `compose.yaml` is ([Run a command](docker-compose.md#run-a-command)); on bare metal, as the user who owns the TekStacks folder.

## Install and first sign in

### `tekstacks:install`

Checks the server and prints the install token that opens the browser installer. With `--unattended` it installs from options and `TEKSTACKS_INSTALL_*` variables, with no browser; with `--reset` it reopens the installer on a finished install, after you type the company name back.

On Docker compose, the app container runs it when it starts, so `docker compose restart app` prints a new token in `docker compose logs app`. To install unattended or reopen the installer:

```sh
docker compose exec app artisan tekstacks:install --unattended
docker compose exec app artisan tekstacks:install --reset
```

On bare metal:

```sh
php artisan tekstacks:install
php artisan tekstacks:install --unattended
php artisan tekstacks:install --reset
```

Guides: [Finish in the browser](docker-compose.md#finish-in-the-browser), [Start the installer](bare-metal.md#start-the-installer), [Unattended install](unattended-install.md), [Reopen the installer](recovery.md#reopen-the-installer).

### `catalog:import-library`

Downloads the device library and loads its device models and rack faceplates into TekStacks. Use it once after installing, and again to pick up changes: it updates what changed and leaves the rest.

On Docker compose:

```sh
docker compose exec app artisan catalog:import-library
```

On bare metal:

```sh
php artisan catalog:import-library
```

Guide: [Importing the device library](device-library.md).

## Updating

### `tekstacks:update`

Backs up, then updates a bare metal install to a newer release, or to the version you name. On Docker compose, update by downloading the new compose files, then:

```sh
docker compose pull
docker compose up -d
```

On bare metal:

```sh
php artisan tekstacks:update
php artisan tekstacks:update --tarball=/path/to/tekstacks-1.4.0.tar.gz
```

Guide: [Updating](updating.md).

### `tekstacks:release-check`

Asks whether a newer release is out, while the release check is on. The scheduler runs it once a day; run it to check now.

On Docker compose:

```sh
docker compose exec app artisan tekstacks:release-check
```

On bare metal:

```sh
php artisan tekstacks:release-check
```

Guide: [The release check](running-tekstacks.md#the-release-check).

## Backup and restore

### `tekstacks:backup`

Writes one archive holding the database, the uploaded files and the keys. A backup runs every night while it is on; run it before a change you might want to undo, or to move to another server.

On Docker compose:

```sh
docker compose exec app artisan tekstacks:backup
```

On bare metal:

```sh
php artisan tekstacks:backup
```

Guide: [Back up](backup-and-restore.md#back-up).

### `tekstacks:restore`

Restores the database, files and keys from a backup archive, replacing what is there. It asks you to type the company name back when it replaces a live install.

On Docker compose, name an archive from the backups folder, which the container sees as `/data/backups`:

```sh
docker compose exec app artisan tekstacks:restore /data/backups/tekstacks-20261118-030000.tar.gz
```

On bare metal:

```sh
php artisan tekstacks:restore storage/app/backups/tekstacks-20261118-030000.tar.gz
```

Guides: [Restore](backup-and-restore.md#restore), [Going back to an older release](updating.md#going-back-to-an-older-release).

### `vault:key`

Sets a new Vault key in `.env`. Use it only when the old key is lost and no backup or copy of `.env` holds it: secrets saved under the old key can never be opened again. `--force` replaces a key that is set.

On Docker compose:

```sh
docker compose exec app artisan vault:key --force
```

On bare metal:

```sh
php artisan vault:key --force
```

Guide: [Lost Vault key](recovery.md#lost-vault-key).

## Mail

### `mail:setup`

Turns mail on with an SMTP server, or off, in `.env`, and offers to send a test message. Use it to change mail from the server, or when mail is wrong and nobody can fix it from **Administration**.

On Docker compose:

```sh
docker compose exec app artisan mail:setup
```

On bare metal:

```sh
php artisan mail:setup
```

Guide: [Mail](mail.md#change-mail).

### `mail:unsuppress`

Lets TekStacks mail an address again. When mail sent through Amazon SES bounces for good or is marked as spam, TekStacks stops mailing that address; use this once the mailbox works again.

On Docker compose:

```sh
docker compose exec app artisan mail:unsuppress dana@example.com
```

On bare metal:

```sh
php artisan mail:unsuppress dana@example.com
```

Guide: [Mail does not send](troubleshooting.md#mail-does-not-send).

## Accounts and companies

### `user:reset-password`

Sets a new password for someone who cannot sign in and cannot get a reset email, and signs them out everywhere else.

On Docker compose:

```sh
docker compose exec app artisan user:reset-password you@example.com
```

On bare metal:

```sh
php artisan user:reset-password you@example.com
```

Guide: [Set a new password from the server](recovery.md#set-a-new-password-from-the-server).

### `tekstacks:sign-in`

Turns password, passkey and authenticator app sign in back on, when your OIDC provider is the only way in and is down or set up wrong.

On Docker compose:

```sh
docker compose exec app artisan tekstacks:sign-in --allow-local
```

On bare metal:

```sh
php artisan tekstacks:sign-in --allow-local
```

Guides: [Turn local sign in back on](recovery.md#turn-local-sign-in-back-on), [When the provider stops working](oidc-sign-in.md#when-the-provider-stops-working).

### `user:create`

Adds a user to your company with the name, email, role and password you give, who can sign in at once. Use it from a script, or when nobody can invite them from **Users**.

On Docker compose:

```sh
docker compose exec app artisan user:create --email=dana@example.com --role=Technician
```

On bare metal:

```sh
php artisan user:create --email=dana@example.com --role=Technician
```

It asks for their name when you leave out `--name`, and always for the password. Guide: [Invite a user](../people/users.md#invite-a-user).

## Data exports

### `exports:clear`

Deletes every data export of one company, so it can ask for another before the week is out. It lists them and asks first; `--force` deletes without asking.

On Docker compose:

```sh
docker compose exec app artisan exports:clear <subdomain>
```

On bare metal:

```sh
php artisan exports:clear <subdomain>
```

Guides: [An export was made this week and you need another](troubleshooting.md#an-export-was-made-this-week-and-you-need-another), [Data export](../getting-started/data-export.md).

## Troubleshooting

### `files:check`

Writes, reads and deletes a test file where TekStacks keeps its files, and says where they go. Use it when attachments do not open, after changing file storage or after moving to another server.

On Docker compose:

```sh
docker compose exec app artisan files:check
```

On bare metal:

```sh
php artisan files:check
```

Guides: [Choose where files go](bare-metal.md#choose-where-files-go), [Check the new server](moving-to-another-server.md#check-the-new-server).
