---
title: Mail
---

<!-- cloud -->
Choose whether TekStacks sends mail, and the SMTP server it sends through, when TekStacks runs on your own server.
<!-- /cloud -->
<!-- community -->
Choose whether TekStacks sends mail, and the SMTP server it sends through.
<!-- /community -->

## Overview

<!-- cloud -->
**Mail** is in **Administration** only when TekStacks runs on your own server. On tekstacks.com, TekStacks sends
mail for every company and there is nothing to set.
<!-- /cloud -->
<!-- community -->
**Mail** is in **Administration**.
<!-- /community -->

With mail on, TekStacks emails invitations, password resets, reminders and notices through your SMTP server. Saving
writes the server's `.env` file, the same settings `php artisan mail:setup` writes, and takes effect at once.

## Requirements

- **Role:** Admin<!-- cloud --> (**Company settings, custom domain and storage**, which only the Admin role has)<!-- /cloud -->.
- An SMTP server: from your mail provider, or your own.

## Steps

### Turn mail on

1. In the sidebar, open **Administration**, then **Mail**.
2. Turn on **Send mail**.
3. Enter the SMTP server your mail provider gave you: **Host**, **Port**, **Encryption** and **From address**, and a
   **Username** and **Password** if it needs them. Use **STARTTLS** on port 587, or **SSL/TLS** on port 465. A relay
   that needs no sign in, often on port 25, takes **Username** and **Password** blank: with no username, no password is
   sent. **None** sends in plain text even when the server offers STARTTLS: use it only for a relay on a trusted
   internal network whose certificate TekStacks does not trust.
4. Enter the **From name**, the name people see TekStacks' mail come from, such as your company's name.
5. Click **Save**.
6. Click **Send test**. TekStacks emails you with the settings as saved. If it does not arrive, check the server
   settings and your spam folder.

The password is never shown again. To change the other settings and keep it, leave **Password** blank.

> **Note:** With Send mail off, nothing is mailed: invites give you a join link to pass on, and reminders and notices
> land in the [Inbox](../getting-started/inbox.md). To turn mail off, turn off **Send mail** and click **Save**. See
> [Invite your team](../getting-started/invite-your-team.md).

### When the server sets mail

When the server's environment sets mail, or TekStacks cannot write its `.env` file, **Set on the server** shows at the
top, the page shows mail read only and has no Save button. Change it on the server instead. **Send test** still works.

## Troubleshooting

**"Not sent" after Send test**
The server refused the message; the notice gives its reason. Check the host, port, encryption, username and password
with your mail provider, then save and try again.

**"Mail is off" after Send test**
Turn on **Send mail** and click **Save** before sending a test.

## FAQ

**Who sees this page?**
Admins, and only when TekStacks runs on your own server.
