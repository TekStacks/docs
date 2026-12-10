---
title: Install from a TekStacks export
---

Move a company into a new TekStacks Community install from a data export, made in TekStacks Cloud or another TekStacks.

## Overview

The installer can build its company from a [data export](../getting-started/data-export.md) instead of starting empty.
You upload the export's zip, name the company and its first admin, and TekStacks checks the archive, brings in what it
can, and shows a report of what came in and what did not before the installer closes. There is no command for it: it
is done in the installer only, on a new install, with Docker compose or on bare metal alike.

## Before you start

- In the TekStacks the company is in now, open **Administration**, then **Data export**, and prepare an export. Tick
  **Include uploaded files** to bring your files and documentation attachments too.
- Download the zip and keep it as it is. TekStacks refuses an export that was changed after it was made.
- The installer takes exports up to 500 MB.
- An import does not move the Vault: its secrets stay in the TekStacks you export from. Export the Vault there too
  (see [Exporting the Vault](../vault/export.md)), and keep the encrypted ZIP and its key in your password manager
  until you have added the secrets again in the new company.

## Docker compose

1. Start the stack and open its address, as [Docker compose](docker-compose.md) shows.
2. Paste the install token and choose **Start from a TekStacks export**.
3. Go through the address, mail and file storage steps as for a new install. The stack has already connected the
   bundled MariaDB and Redis.
4. On **Upload your export**, choose the zip, then enter your company's name and the first admin's name, email,
   password (typed twice) and time zone. Choose **Upload and import**, and keep the page open until it finishes.
5. Read the report, then choose **Finish installing**. The report page has a **Check for new releases** box,
   off unless you tick it (see [the release check](bare-metal.md#your-company-and-first-admin)).

The queue worker, the scheduler and the websocket server start by themselves once the install is finished.

## Bare metal

1. Install TekStacks and run `php artisan tekstacks:install`, as [Bare metal](bare-metal.md) shows.
2. Open TekStacks in a browser, paste the install token and choose **Start from a TekStacks export**.
3. Go through the database, address, Redis, mail and file storage steps as for a new install.
4. On **Upload your export**, choose the zip, then enter your company's name and the first admin's name, email,
   password (typed twice) and time zone. Choose **Upload and import**, and keep the page open until it finishes.
5. Read the report, then choose **Finish installing**. The report page has a **Check for new releases** box,
   off unless you tick it (see [the release check](bare-metal.md#your-company-and-first-admin)).

Then keep the queue worker, the scheduler and Reverb running, as
[Keep TekStacks running](bare-metal.md#keep-tekstacks-running) shows.

To restore a backup or start a new install instead, choose **Change install type** below the upload. The steps you
finished are kept, and an export already uploaded is discarded.

## The report

The report lists the records brought in for each kind, and anything left out, with why:

- **Rows refused**: a row TekStacks would not accept from a person's form either, such as one missing a required
  field.
- **Rows left out** and **Links left empty**: records, or links between them, that named something the export does
  not hold. An export made with **Leave out former records** says so at the top of the report, and its links to the
  records it left out are listed here.
- **Not imported**: kinds of record that are set up again in the new company, such as roles, API tokens and share
  links, and add-on or Cloud only data, such as help desk tickets.
- **Fields this version of TekStacks doesn't use**: fields from an export made by a newer TekStacks, which this
  version leaves out.

You are the new company's Admin, and everyone else starts as a Viewer. People who were deactivated are left out.
Passwords are not in an export: you sign in with the one you gave the installer, and everyone else sets a new one.

Choose **Finish installing** to seal the install: the installer closes, the install token stops working, and you
sign in with your email and password.

## What the import refuses

Before it writes anything, TekStacks checks the archive and stops, saying why, when:

- the file is not a TekStacks export zip, or holds anything an export never holds, such as a link or a path outside
  the archive;
- the archive was changed after it was exported. Export it again;
- it is larger than an import accepts, holds too many files, or lists more rows for one kind of record than an import
  accepts;
- it is in an export format this TekStacks cannot read. Update TekStacks, then import again.

The import also stops when too many rows are refused. A stopped import leaves nothing behind: the upload is deleted, no
company is made and the installer stays open, so you can fix the export or choose another way to install.

## Troubleshooting

**The export is larger than 500 MB.** Set `IMPORT_MAX_ARCHIVE_BYTES` in TekStacks' `.env` (with Docker compose,
`config/.env` in the data root) to the largest size in bytes the import should accept.

**The page closed before the report showed.** The import runs to the end without the browser. Open TekStacks, paste the
token again and choose **Start from a TekStacks export**: the installer shows that the company is imported, and
**Finish installing** seals it.
