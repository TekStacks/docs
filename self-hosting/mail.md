---
title: Mail
---

Turn mail on or off after the install, change the SMTP server TekStacks sends through, or send through an internal relay that needs no sign in.

## Change mail

You choose mail when you install, and can change it at any time in either of two ways. Both write the same lines to TekStacks' `.env` file.

- **In TekStacks.** An Admin opens **Administration**, then **Mail**. The [Mail](../company/mail.md) guide covers that page step by step.
- **On the server.** Run `mail:setup` from the TekStacks folder. On Docker compose:

  ```sh
  docker compose exec app artisan mail:setup
  ```

  On bare metal:

  ```sh
  php artisan mail:setup
  ```

  It asks whether this install sends mail. Answer no to turn mail off. Answer yes and it asks for the SMTP host, port, encryption, username, password, From address and From name, then offers to send a test message.

No restart is needed. Saving clears TekStacks' cached settings, and the queue workers, which send the mail, finish the job in hand and start again with the new settings.

## Send through a relay with no login

Many networks have an internal mail relay that accepts mail from servers on the network with no username or password, often on port 25. To send through one at `relay.internmail.local`:

| Setting | Value |
| --- | --- |
| Host | `relay.internmail.local` |
| Port | `25` |
| Encryption | **STARTTLS** (`tls` in `mail:setup`) |
| Username | blank |
| Password | blank |
| From address | `tekstacks@example.com`, an address the relay accepts mail from |
| From name | `TekStacks`, or your company's name |

With the username blank, TekStacks signs in to nothing and sends no password.

For a relay that offers no TLS, choose **STARTTLS**. TekStacks then upgrades the connection only when the relay offers it, and sends in plain text when it does not. **SSL/TLS** (`ssl` in `mail:setup`) expects TLS from the first byte, usually on port 465, and fails against a plain relay.

When the relay offers STARTTLS with a certificate TekStacks does not trust, such as one from your own internal certificate authority, the upgrade fails and no mail is sent. Then choose **None** (`none` in `mail:setup`): TekStacks never upgrades and sends in plain text, so anyone on the network path can read the mail and any password. Use it only for a relay on a trusted internal network.

In `mail:setup`, the answers for the same relay are:

```text
Does this instance send mail? yes
SMTP host: relay.internmail.local
SMTP port: 25
Encryption: tls
SMTP username (blank for none):
SMTP password (blank for none):
From address: tekstacks@example.com
From name: TekStacks
Send a test message? yes
```

## Send a test message

- **In TekStacks:** on the **Mail** page, click **Send test**. TekStacks emails you with the settings as saved.
- **With `mail:setup`:** answer yes to **Send a test message?** and enter the address to send it to. When the test fails, the settings are still saved and the command shows the server's reason.

If the message does not arrive, check the host, port and encryption, then your spam folder. A relay may also refuse a From address outside the domains it accepts.

## With mail off

TekStacks Community runs with mail off, and an install where mail was skipped starts that way. Nothing is mailed:

- Invites give you a join link to pass on.
- Reminders and notices land in each person's [Inbox](../getting-started/inbox.md).
- **Forgot your password?** shows the command to set a new password on the server, `user:reset-password`, since no reset link can be sent.

## When the server sets mail

A mail setting in the server's own environment, such as a `MAIL_HOST` line under `environment:` in `compose.yaml`, wins over `.env`. TekStacks then shows **Set on the server** at the top of the **Mail** page, shows mail read only and has no **Save** button; the same happens when TekStacks cannot write its `.env` file. Change mail where it is set, then restart the stack with `docker compose up -d`. **Send test** still works.
