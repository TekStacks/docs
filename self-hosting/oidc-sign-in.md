---
title: Sign in with an OIDC provider
---

Let your team sign in to TekStacks with the accounts they already have at your identity provider, such as Authentik,
Keycloak, or Microsoft Entra ID with an app you register yourself.

## Overview

Once a provider is set up, your company's sign in page shows **Sign in with** and the provider's name, beside the
usual email and password. Passwords, passkeys, emailed codes and authenticator apps keep working unless you make the
provider the only way in.

Who gets in with the provider:

- **People already in TekStacks.** Someone under **Users** whose email matches the one the provider confirms is
  linked the first time they sign in with it.
- **New people from your allowed email domains** (optional). They get an account with the role you choose the first
  time they sign in, without an invitation.
- **Anyone else is refused** and told to ask an Admin to invite them.

Admins are matched the same way, an Admin you just invited included. Whoever controls an Admin's email at the
provider can sign in as that Admin, so connect only a provider whose email addresses you trust. A first sign in never
creates an Admin: an Admin is always invited.

The provider only signs people in. There is no group to role mapping, no provisioning and no employee sync: roles are
changed under **Users**, and someone turned off at the provider still has a TekStacks account until you turn it off
under **Users**.

## Requirements

- **Role:** Admin.
- An identity provider that speaks OpenID Connect, and permission to register an app there.

## Step 1: Register TekStacks at your provider

1. In TekStacks, under **Administration**, open **Sign in** and copy the **Redirect URI**. It is your company's
   address followed by `/login/oidc/callback`.
2. At your provider, create an OpenID Connect app (sometimes called a client) for TekStacks:
   - **Type:** a confidential client, with the authorization code flow. TekStacks also sends PKCE.
   - **Redirect URI:** the one you copied, exactly.
   - **Scopes:** `openid email profile`.
   - **Client authentication:** a client secret sent with HTTP basic authentication (`client_secret_basic`).
   - **Signing:** ID tokens signed with an RSA key (`RS256`). TekStacks refuses tokens signed with the client secret.
3. Make sure the ID token carries the person's `email` and an `email_verified` claim that is `true` (from Microsoft
   Entra ID, `xms_edov` or `verified_primary_email` instead, as below). TekStacks uses them to match people already in TekStacks and to create new
   people. Without them, only people who link the provider from their **Security** page can sign in with it.
4. Note the app's **client ID**, its **client secret** and the provider's **issuer URL**.

### Authentik

Create an **OAuth2/OpenID Provider** with **Client type** set to **Confidential**, add the redirect URI with
**Strict** matching, choose a **Signing Key**, and add the `openid`, `email` and `profile` scopes. Then create an
**Application** that uses it. The issuer URL has the form `https://authentik.example.com/application/o/tekstacks/`,
where `tekstacks` is the application's slug, and ends in a slash.

### Keycloak

In your realm, create an **OpenID Connect** client with **Client authentication** on and **Standard flow** on, and add
the redirect URI under **Valid redirect URIs**. The secret is on the client's **Credentials** tab. The issuer URL has
the form `https://keycloak.example.com/realms/your-realm`. Keycloak sends `email_verified` from each user's **Email
verified** setting.

### Microsoft Entra ID

In the [Microsoft Entra admin center](https://entra.microsoft.com), under **App registrations**, click **New
registration**, choose **Web** as the platform and enter the redirect URI. Under **Certificates & secrets**, create a
client secret and copy its **Value**, not its ID. The client ID is the app's **Application (client) ID**, and the
issuer URL is `https://login.microsoftonline.com/` followed by your **Directory (tenant) ID** and `/v2.0`.

Use **App registrations**, not **Enterprise applications**: an app added from the Enterprise applications gallery is
set up for SAML or provisioning, which TekStacks does not use.

Entra does not send `email_verified`. Instead, TekStacks reads Entra's `xms_edov` claim, which is `true` when your
directory has verified the domain of the person's email, and counts the `email` as confirmed. To add both:

1. In the app registration, open **Token configuration** and click **Add optional claim**.
2. Choose **ID** as the token type, tick `email` and `xms_edov`, and click **Add**. If asked, tick **Turn on the
   Microsoft Graph email permission** first.

You can also tick `verified_primary_email`, which lists the person's verified primary email addresses: TekStacks counts
the `email` as confirmed when it is one of them. Entra often leaves it empty for ordinary cloud accounts, so add
`xms_edov` as well.

Without `xms_edov` or a matching `verified_primary_email`, TekStacks cannot match or create people by their email from
Entra: each person, Admins included, signs in the usual way first and links Entra from their **Security** page.

## Step 2: Enter the provider in TekStacks

1. Under **Administration**, open **Sign in**.
2. Under **OIDC provider**, fill in:
   - **Name**: shown on the sign in button, such as "Sign in with Authentik". Leave it blank to use the issuer's host.
   - **Issuer URL**: exactly as your provider writes it, including any trailing slash. It must be an `https` address.
   - **Client ID** and **Client secret**: from your provider.
3. Click **Test**. TekStacks reads the issuer's discovery document and says what it found, or what is wrong.
4. Click **Save**.

The secret is stored encrypted and never shown again. To change the other settings and keep it, leave **Client
secret** blank. Nothing needs restarting: the sign in page shows the provider as soon as you save.

## Step 3: Let new people in (optional)

Under **New people**:

1. In **Allowed email domains**, add the domains your people's email addresses are at, such as `example.com`. Only
   the exact domain matches, not its subdomains.
2. In **Role for new people**, choose the role they get. Admin is not offered: an Admin is always invited.
3. Click **Save**.

Leave **Allowed email domains** empty to add people only by invitation under **Users**.

## Step 4: Test it

In a private browser window, open your company's sign in page and click **Sign in with** and the provider's name:

- as someone already under **Users**, Admins included: signed in and linked;
- as a new person at an allowed domain: an account is created with the role you chose;
- as anyone else: refused.

If your email at the provider is not your TekStacks email, link it from your own **Security** page instead: under
**Sign in provider**, click **Link** and the provider's name, and sign in at the provider.

## Step 5: Make the provider the only way in (optional)

When the provider works for everyone, you can turn off passwords, passkeys, emailed codes and authenticator apps for
your whole company, you included. The sign in page then offers only the provider, and invitations go straight to it.
Each person's **Security** page stops offering a password, authenticator apps and passkeys; the ones people already
added are kept, and work again if you allow the other ways to sign in.

1. On **Sign in**, click **Test** for the saved provider, so the page shows that the test passed.
2. Sign out, then sign in with the provider yourself. **Only allow sign in with** shows whether you have done both.
3. Make sure at least one Admin has signed in with the provider, so their account is linked to it.
4. Click **Only allow sign in with** and the provider's name, and confirm.

While it is on, the provider's issuer URL, client ID and secret cannot be changed, nobody can unlink the provider, and
the last Admin linked to it cannot be turned off or given another role. To change the provider's settings, or to let
people use their other ways in again, click **Allow the other ways to sign in**.

While it is on, the provider is the source of who each person is: each sign in through the provider updates the
person's name and email from the ID token. The email changes only when the provider confirms it, by the same claims
that match people at their first sign in. If someone else in your company already has that email, the old one stays
and the refusal is noted in the **Activity log** (and in debug, when it is on). Every change is in the **Activity log**,
with the provider as the source. Each person's **Security** page shows the email as the provider's, with no way to
change it there: change it at the provider instead.

### When the provider stops working

If the provider is the only way in and it breaks, nobody can sign in from the browser, and there is no way around it
on the sign in page. Turn the other ways to sign in back on from a terminal on the server, in the TekStacks folder:

```sh
php artisan tekstacks:sign-in --allow-local
```

On [Docker compose](docker-compose.md), run it from the TekStacks folder:

```sh
docker compose exec app artisan tekstacks:sign-in --allow-local
```

It needs nothing from the provider, says what it changed, and records it in the activity log as the System. Sign in
with your password, fix the provider under **Sign in**, then make it the only way in again.

## Troubleshooting

To see what the provider sends, click **Turn on debug** under **Sign in**, then sign in with the provider in a private
window and reload **Sign in**. It shows that one sign in: the claims in the ID token, such as `email` and
`email_verified`, whether TekStacks counted the email as confirmed and why, and the message the person saw. Debug
records whoever signs in next, then turns itself off, and the record is gone after five minutes. Tokens, the
authorization code and the client secret are never kept. A token that fails a check shows only which check failed.

**"Your provider did not confirm your email address, so TekStacks cannot find your account."**
The ID token has no `email`, or `email_verified` is not `true` (from Entra, `xms_edov` is missing or not `true` and
`verified_primary_email` is missing or does not hold the `email`). Fix the provider's email claim, or have the person sign in the usual way and link the provider
from their **Security** page.

**"There is no ... account for ... Ask your administrator to invite you."**
The person is not under **Users** and their email is not at an allowed domain, or no role for new people is chosen.

**"No Admin is linked to ... yet."**
Shown when you turn on **Only allow sign in with**: no Admin has signed in with the provider. Have an Admin sign in
with it once, then try again.

**"... this is its last Admin linked to ..."**
The provider is the only way in and this Admin is the only one who can sign in with it. Have another Admin sign in
with the provider first.

**"That account at your provider is already linked to someone else here."**
Another TekStacks user is linked to that provider account. Unlink it from that user's **Security** page.

**"Your sign in could not be checked."**
The ID token failed a check: its signature, issuer, audience or expiry. Check that the **Issuer URL** is exactly the
issuer your provider names, including any trailing slash, that the **Client ID** is right, that the provider signs
with an RSA key, and that the server's clock is correct.

**"TekStacks could not reach ..."**
TekStacks could not reach the provider from the server. Click **Test** on **Sign in** to see what went wrong.

## FAQ

**Do people need a TekStacks password?**
No. People who sign in with the provider never need one.

**What happens when someone leaves?**
Turn them off at the provider and they can no longer sign in with it. Turn them off under **Users** as well, since
TekStacks does not hear about it from the provider.
