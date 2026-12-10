---
title: Backup and restore
---

Back up TekStacks Community into one archive, and restore it onto a new or existing server.

## Back up

Run the backup command from the TekStacks folder (with Docker compose, inside the TekStacks container):

```sh
php artisan tekstacks:backup
```

It writes one archive, named `tekstacks-<date>-<time>.tar.gz` in UTC, holding:

- `database.sql.gz`: the whole database, dumped without stopping TekStacks. Sign in sessions are left out, so everyone signs in again after a restore.
- `attachments/`: every uploaded file, document attachment and logo, when your files are on the server's own disk.
- `keys.env`: `APP_KEY` and `VAULT_KEY`. Without them the encrypted fields and the Vault in the database cannot be read, so the archive carries them.
- `manifest.json`: the TekStacks version, when the backup was taken, the database's name and where your files are.

Files on S3 are not copied into the archive. The manifest names the bucket they are in, and the bucket keeps them; back the bucket up with your storage provider's own tools.

### Every night

TekStacks runs the backup for you every night at 03:00 UTC, and keeps the newest 7 archives. Older ones are removed after each successful backup; a failed backup removes nothing, and nothing else in the folder is touched. It needs the scheduler running, which the [Docker compose](docker-compose.md) stack and the [bare metal](bare-metal.md) services both do.

If a backup fails, every Admin is told: by email, or in their Inbox when mail is off. Run `php artisan tekstacks:backup` to see the error again.

To turn the nightly backup off, for example when you back up the whole server another way, open **Administration**, then **Backups**, turn off **Back up every night** and select **Save**. Turn it on again the same way. You can still run the backup command yourself while it is off.

### Where archives go

Archives go in `storage/app/backups` inside the TekStacks folder. Set `BACKUP_PATH` in `.env` to put them in another folder on the server. With Docker compose they land in the stack's backups folder, which `TEKSTACKS_BACKUPS` can point at another disk or a NAS share.

Copy archives off the server as well: a backup on the disk that fails is no backup.

### The archive is a secret

Every backup ends with this warning:

> This archive holds APP_KEY and VAULT_KEY: anyone who has it can read every encrypted field and open the Vault. Store it like a password.

The archive alone opens everything TekStacks keeps, the Vault included. The command writes it readable only by the user who ran it. Wherever you copy it, keep it where only you can read it, encrypted if it leaves your network.

## Restore

Restore an archive onto a new server, or onto the one it came from, with the restore command. Copy the archive onto the server first, then run it from the TekStacks folder (with Docker compose, inside the TekStacks container):

```sh
php artisan tekstacks:restore /path/to/tekstacks-20261118-020000.tar.gz
```

On a new server, install TekStacks first so it can reach its database, then restore before you set up a company. The restore:

1. Writes `APP_KEY` and `VAULT_KEY` back into .env, replacing the keys the new install made, so the encrypted fields and the Vault read again. No other line in .env changes.
2. Replaces the whole database with the one in the archive.
3. Replaces the uploaded files with the ones in the archive. Files on S3 are not touched: point the new install at the same bucket.
4. Runs the database updates, when the archive is from an older version of TekStacks.
5. Clears the cache and finishes the install, so the installer stays closed.

Everyone signs in again afterwards, since sign in sessions are not in a backup.

### Restoring from the installer

On a new install you can restore in the browser instead. After you paste the install token, choose **Restore a backup**, go through the database, address, Redis, mail and file storage steps as for a new install, then upload the archive. The archive holds no address, HTTPS, mail or storage settings, so enter them for this server, and choose the same file storage the backup came from: this server's disk, or the same S3 bucket. The installer restores it the same way the command does, closes, and you sign in with your existing account. Keep the page open until it finishes.

The installer takes archives up to 2 GB. For a larger one, use the command.

If what you hold is a data export (a zip), choose **Change install type** below the upload and then **Start from a TekStacks export**. The steps you finished are kept.

### What the restore refuses

Before it changes anything, the restore checks the archive and stops, saying why, when:

- the archive is from a newer version of TekStacks than this server runs. Update TekStacks to that version or later, then restore;
- the archive is damaged, is missing part of a backup, or holds anything a backup never holds, such as a link or a file outside its own folders;
- the archive holds your files but this server keeps its files on S3;
- the database cannot be reached.

### Restoring over a live install

A restore replaces everything a live install holds, so on a TekStacks that is already set up the command asks you to type the company name back before it starts. It needs a terminal for that, and a wrong name changes nothing.

### When a restore stops halfway

If something fails after the restore has started (the database server goes away, say), the command names the step that failed and the steps already done. Fix the cause and run the same restore again: it starts over from the archive.

### Keys set outside .env

If your server sets `APP_KEY` or `VAULT_KEY` in its environment rather than in .env (a Docker compose `environment:` entry, say), that value wins over .env. The restore names any such key that differs from the archive's: set it there to the restored value and restart TekStacks, or the encrypted fields and the Vault cannot be read.
