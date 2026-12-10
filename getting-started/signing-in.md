---
title: Signing in
---

Sign in at your company's TekStacks address with your email and password, then a six digit code. A passkey<!-- cloud --> or Sign in
with Microsoft<!-- /cloud --> skips both.

## Overview

<!-- cloud -->Every company has its own address, such as `yourcompany.tekstacks.com`, or its own domain if it set one up. You sign
in there.<!-- /cloud --><!-- community -->Sign in at the address your TekStacks runs on.<!-- /community --> A password sign in always asks for a second step:

- **An emailed code**, by default. The code has six digits and expires in ten minutes.
- **A code from your authenticator app**, once you add one (see [Authenticator app](authenticator-app.md)).

When mail is off, no code is emailed: your password alone signs you in until you add an authenticator app or a passkey.
With mail off and a passkey added, sign in with the passkey; a password alone cannot finish signing you in.

Two ways in need no second step:

- **Sign in with a passkey**, using your fingerprint, face, screen lock or a security key (see [Passkeys](passkeys.md)).
<!-- cloud -->
- **Sign in with Microsoft**, when your company has connected its Microsoft directory (see
  [Sign in with Microsoft](../people/microsoft-sign-in.md)). Microsoft runs its own multifactor checks.
<!-- /cloud -->

## Requirements

- A TekStacks user in your company: you signed up, or an Admin invited you and you accepted.

## Step 1: Find your company's sign in page

<!-- cloud -->
1. Go to your company's address, such as `yourcompany.tekstacks.com`. You can also click **Sign in** on
   [tekstacks.com](https://tekstacks.com).
2. If you started from tekstacks.com, type your **TekStacks address** (the part before `.tekstacks.com`) and click
   **Continue**.

If you do not remember the TekStacks address, click **Forgot your TekStacks address? Click here**, enter your **Email** and click
**Email me my sign in link**. TekStacks emails a link to each company where you have proven this address: you signed
up with it, accepted the company's invitation, entered a sign in code emailed to it, confirmed it after changing your
email, signed in there with Microsoft or single sign on, or your company's Microsoft directory added you with it. A company where your user is turned off is left out. Each link opens that company's own
sign in page.

If a company is missing from the email, open its invitation email and click **Accept invitation**, or ask an Admin
there for its TekStacks address.
<!-- /cloud -->
<!-- community -->
Open the address your TekStacks runs on. Ask your Admin if you do not know it.
<!-- /community -->

## Step 2: Sign in with your password

1. On **Sign in to** *your company*, enter your **Email** and **Password** and click **Sign in**.
2. On **Confirm it is you**, enter the code:
   - from the email titled **Your sign in code**, or
   - from your authenticator app, if you added one. If you cannot use the app, enter one of your recovery codes.
3. The sixth digit signs you in on its own. You can also click **Sign in**.

<!-- screenshot: the Confirm it is you page asking for the emailed code -->

> **Note:** We never ask for your sign in code. If you get a code you did not ask for, someone has your password:
> change it on your [Profile and security](profile-and-security.md) page.

## Step 3 (optional): Skip the code next time

Until you add a passkey or an authenticator app, the home page shows **Skip the emailed code next time** with a
**Set it up** button. Either option means no more emailed codes. With mail off, the card reads **Protect your sign in**
instead, since a stolen password alone would be enough. The card stays hidden while you are signed in with <!-- cloud -->Microsoft
or <!-- /cloud -->single sign on, which already protects your sign in.

## Signing out

Click your name at the top right, then **Sign out**.

## Troubleshooting

**The code did not arrive.**
Check spam, then click **Did not get it? Send a new code**. You can ask again after 60 seconds, up to three times per
sign in. After that, click **Start over** and sign in again.

**"That code has expired. Send a new code and try again."**
Codes last ten minutes. Click **Did not get it? Send a new code**.

**"Too many wrong codes. Please sign in again."**
Five wrong tries end that code. Click **Start over**.

**"Too many wrong codes today. Try again tomorrow, or sign in with a passkey."**
Thirty wrong codes in a day stop code sign ins for your account until the next day. A passkey still works.

**"... left before sign in from this browser is paused."**
Several wrong passwords in a row pause password sign in from that browser for a short time. Wait, or click **Forgot
your password?**.

**"Reset your password to sign in."**
Password sign in is paused for your account, either after many wrong passwords from browsers TekStacks does not know,
or because you clicked **Secure my account** (see [New sign ins](new-sign-ins.md)). Click **Forgot your password?** and
choose a new one. Passkeys keep working.

**"This account is turned off. Ask your administrator."**
An Admin deactivated your user. Ask them to turn it back on under **Users**.

<!-- cloud -->
**"This company signs in with Microsoft."**
Your company made Microsoft the only way in. Click **Sign in with Microsoft**.
<!-- /cloud -->

## Forgot your password?

1. On the sign in page, click **Forgot your password?**.
2. Enter your **Email** and click **Email reset link**.
3. Open the email titled **Reset your password** and click **Reset password**.
4. Enter a **New password**, confirm it, and click **Save password**.

When mail is off, no reset link can be sent. **Forgot your password?** opens **Reset your password**, which shows the
command whoever runs your TekStacks install uses to set a new password on the server:
`php artisan user:reset-password`, or on Docker `docker compose exec app artisan user:reset-password` from the TekStacks
folder, where `compose.yaml` is. It asks for the new password and signs you out everywhere else.

## FAQ

<!-- cloud -->
**I belong to two companies. Which password do I use?**
Each company is separate, with its own password. Sign in at the address of the company you want.
<!-- /cloud -->

**Where do I see which browsers are signed in?**
On your [Profile and security](profile-and-security.md) page, under **Signed in sessions**. Sign out any you do not
recognize.
