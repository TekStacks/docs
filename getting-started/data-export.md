---
title: Data export
---

Download your company's records as spreadsheet files, one per kind of record, at any time.

## Overview

<!-- cloud -->
A data export gathers equipment, employees, documentation, network, software, services, help desk tickets with their
conversations and the rest, with their history, into a zip of CSV files. TekStacks prepares it in the background and
<!-- /cloud -->
<!-- community -->
A data export gathers equipment, employees, documentation, network, software, services and the rest, with their
history, into a zip of CSV files. TekStacks prepares it in the background and
<!-- /community -->
emails you a link when it is ready. You can include your uploaded files and documentation attachments too.

You can ask for one export a week. Each export stays available for 7 days, then it is deleted.

## Requirements

<!-- cloud -->
- **Role:** Admin (**Company settings, custom domain and storage**, which only the Admin role has).
<!-- /cloud -->
<!-- community -->
- **Role:** Admin.
<!-- /community -->

## Steps

1. In the sidebar, open **Administration**, then **Data export**.
2. Click **Prepare an export**. To get your uploaded files as well, tick **Include uploaded files**. To leave out
   what your company no longer uses, tick **Leave out former records**. Click **Prepare it**.
3. When the email titled **(company): your data export is ready** arrives, click **Download the export** and sign in.
4. On **Data export**, click **Download**.

> **Note:** With mail off, no email is sent: the export shows on **Data export** when it is ready, and a notice lands in
> your **[Inbox](inbox.md)**. Skip step 3.

<!-- screenshot: the Data export page with "Your export is ready" and the Download button -->

## Notes

> **Note:** While an export is being prepared or is ready to download, you cannot ask for another. The page says when
> you can ask again.

> **Note:** With **Include uploaded files**, each file and documentation attachment is in the `files` folder, named
<!-- cloud -->
> by its id (such as `fil_...`); `files.csv` and `doc_attachments.csv` give their names. Ticket attachments and photos
<!-- /cloud -->
<!-- community -->
> by its id (such as `fil_...`); `files.csv` and `doc_attachments.csv` give their names. Photos
<!-- /community -->
> are not in the export.

> **Note:** **Leave out former records** is off unless you tick it, so an export is a full copy for a backup or an
> audit. Ticked, the export leaves out
> people who left, disposed equipment, and canceled, decommissioned and archived records,
> with the rows that belong to them, such as a disposed device's ports. A remaining record's link to one, such as a
> location whose manager left, is empty. An archived type or status that current equipment still has stays. When you
> import the export into a new install, its report notes that former records were left out and lists the empty links
> under **Links left empty**.

> **Note:** Every export has a `manifest.json` listing each file in the zip with its SHA-256 hash and row count, and one
> hash over the manifest, so a file changed after the export can be found.

## Troubleshooting

**"The last export could not be prepared."**
<!-- cloud -->
Click **Prepare an export** to try again. If it keeps failing, ask TekStacks support through
[Help and feedback](../company/help-and-feedback.md).
<!-- /cloud -->
<!-- community -->
Click **Prepare an export** to try again. If it keeps failing, report it on
[GitHub issues](https://github.com/TekStacks/TekStacks/issues).
<!-- /community -->

**"You can ask for another export on ..."**
Exports are limited to one a week. Wait until that date.

## FAQ

<!-- cloud -->
**Can I get my data out after my trial ends?**
Yes. A paused company can still open **Data export**, until the company is deleted (see
[Paused companies](../company/pausing-your-company.md)).

<!-- /cloud -->
**Who receives the email?**
The Admin who asked for the export. With mail off, the notice goes to their Inbox instead.
