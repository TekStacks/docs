---
title: Profile and security
---

Your own name, email, password and ways of signing in, all on one page.

## Overview

Open it from your name at the top right, then **Profile and security**. The page, titled **Security**, has these sections:

- **Profile**: your name and email.
- **Password**: change it.
- **Authenticator app**: codes from your phone instead of email (see [Authenticator app](authenticator-app.md)).
<!-- cloud -->
- **Microsoft account**: link your Microsoft work account, shown when your company has connected Microsoft (see
  [Sign in with Microsoft](../people/microsoft-sign-in.md)).
<!-- /cloud -->
- **Passkeys**: sign in with no password (see [Passkeys](passkeys.md)).
<!-- cloud -->
- **Connected assistants**: AI assistants such as Claude or ChatGPT that act as you, each with **Disconnect** (see
  [AI assistants](../company/ai-assistants.md)).
<!-- /cloud -->
- **Signed in sessions**: every browser signed in now.
- **Known browsers**: every browser that has signed in (see [New sign ins](new-sign-ins.md)).

While a sign in provider is your company's only way in, the page has no **Password**, **Authenticator app** or
**Passkeys** section: the provider and its own security, such as multi factor authentication, protect your sign in. An
authenticator app or passkeys you added before are kept.

Changing your name takes no check. Changing your email asks for your password first (or a passkey). So do your
authenticator app, passkeys, signing out a session and forgetting a browser. While a sign in provider is the only way
in, signing out a session or forgetting a browser asks instead for a sign in through that provider in the last 15
minutes, and so does **Sign out every other session** (see [Sign out other browsers](#sign-out-other-browsers)). You
are emailed about every change. With mail off, every change is noted in your Inbox instead.

## Requirements

- Your own TekStacks user. Every role has this page. Admins change other people's details under **Users** (see
  [Users](../people/users.md)).

## Change your name

1. Under **Profile**, edit **Name**.
2. Click **Save**.

## Change your email

1. Under **Profile**, enter the **New email** and click **Change email**.
2. Confirm your password.
3. TekStacks emails a code to the new address. Enter it in **Code** and click **Confirm**.

Your email changes only when the code comes back. Your old address is told about the change. The code works for 30
minutes and five tries.

<!-- cloud -->
If you linked a Microsoft account whose sign in name differs from your email, the page offers **Use ... as my email**.
That changes your email to your Microsoft sign in name with no code, since Microsoft already proved it is yours.
<!-- /cloud -->

> **Note:** When mail is off, no code is sent: your password confirms the change and your email changes at once. Your
> Inbox notes the change.

> **Note:** When your company signs in through a sign in provider only, your email comes from that provider: the page
> shows it with no **Change email**. Change it at the provider, and it changes here the next time you sign in.

> **Note:** If an Admin<!-- cloud --> or TekStacks support<!-- /cloud --> asked to change your email, the page says so. It changes only when the new
> address confirms the link sent to it. Click **Cancel this change** to stop it.

## Change your password

1. Under **Password**, enter your **Current password**, a **New password** and **Confirm new password**.
2. Click **Change password**.

Every other session is signed out. While a sign in provider is your company's only way in, there is no **Password**
section: change your password with the provider.

## Sign out other browsers

1. Under **Signed in sessions**, find the browser. Each shows its IP address and when it was last active.
2. Click **Sign out** beside it, or **Sign out every other session**.

> **Note:** When your company signs in through a sign in provider only, signing out a session or forgetting a browser
> needs a sign in through that provider in the last 15 minutes, not a password. Otherwise click **Sign in again**: this
> browser is signed out, you sign in through the provider, then come back and try again.

<!-- screenshot: the Signed in sessions and Known browsers sections -->

## Troubleshooting

**"Someone here already uses that email."**
Another user in your company has it. An Admin can change that user's email under **Users** first.

**"That code is not right." or "That code has expired. Start the change again."**
Check the newest email to the new address. After 30 minutes or five wrong tries, enter the new email again.

**"This password does not match our records."**
Your current password is wrong. If you forgot it, sign out and use **Forgot your password?** on the sign in page.

## FAQ

**Why does the page ask for my password again?**
Every change to how you sign in confirms it is you first. You are not asked again for a few hours. While a sign in
provider is your company's only way in, signing out a session or forgetting a browser asks instead for a sign in
through that provider, unless you signed in through it in the last 15 minutes.

<!-- cloud -->
**My company signs in with Microsoft only. Can I change my email?**
Not here. Your email comes from Microsoft: when your Microsoft sign in name changes, your email follows the next time
you sign in.
<!-- /cloud -->
