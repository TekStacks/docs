---
title: Users
---

Users are the people who sign in to TekStacks. Invite them by email, give each a role, and turn their access off when they no longer need it.

## Overview

The **Users** page lists everyone who can sign in, with their **Email**, **Role**, **Status**<!-- cloud -->, **Last sign in** and the **Assistants** they connected (see [AI assistants](../company/ai-assistants.md))<!-- /cloud --><!-- community --> and **Last sign in**<!-- /community -->. The status is **Active** or **Invited** (has not accepted yet). Deactivated users are left out of the list; the **Deactivated** filter shows them. See [People who leave](#people-who-leave).

Every user has one role. Every company starts with four:

- **Admin**: everything, including users, roles, settings<!-- cloud -->, billing<!-- /cloud --> and the activity log.
- **Manager**: equipment, people and the lists under **Configure**, and approving changes<!-- cloud --> and device library submissions<!-- /cloud -->.
- **Technician**: adds, assigns and checks in equipment, and works in documentation, network, services, software and checklists.
- **Viewer**: read only.

Admins can change what Manager, Technician and Viewer can do, and add roles of their own. See [Roles](roles.md).

Users are not the same as employees. Employees are the people equipment is assigned to, and they do not sign in. See [Employees](employees.md).

<!-- screenshot: the Users list with roles and statuses -->

## Requirements

- **Role:** **Manage users and roles** (Admins only).

## Invite a user

1. Under **Administration**, open **Users**.
2. Click **Invite user**.
3. Enter their **Name** and **Email**, and choose a **Role** (Technician unless you change it).
4. Save.

They get an email from TekStacks titled "(your name) invited you to (your company)", with an **Accept invitation** button. The link expires in 7 days. On the page it opens they confirm their name, choose a password and click **Join**.

<!-- cloud -->
If your company signs in only with Microsoft, the email tells them to use their Microsoft work account instead.
<!-- /cloud -->

> **Note:** When mail is off, saving shows a join link instead of sending an email. Click **Copy** and pass it on
> yourself, in a message or a document. It works once, for 7 days, and is shown only this once. Done asks whether you
> saved the link. If it is lost later, use **Copy a new link** on their row.

## Manage a user

Each row has icons for its actions. Hover over an icon to see its name.

| Action | What it does |
| --- | --- |
| **Change role** | Gives them a different role. |
| **Edit name and email** | Changes their name at once. A new email takes effect only after that address confirms the link sent to it; until then everything still goes to the current address, which is told. With mail off, a new email applies at once and they are told in their Inbox. Correcting the email of someone who has not accepted shows a fresh join link to pass on, and the one before stops working. |
| **Cancel the change to** (address) | Withdraws an email change that has not been confirmed. |
| **Send password reset** | Emails them a link to choose a new password. Their current password keeps working until they do. <!-- cloud -->Not offered when Microsoft is the only way in. <!-- /cloud -->Not shown with mail off: a reset is then done on the server, with `php artisan user:reset-password` (on Docker, `docker compose exec app artisan user:reset-password`, from the TekStacks folder, where `compose.yaml` is). |
| **Reset sign in** | For someone who lost their phone or security key: removes their authenticator app and passkeys and signs them out everywhere. They sign in with their password and set them up again. They are emailed, or with mail off told in their Inbox. You may be asked for your own password first. Shown only for someone with an authenticator app or passkey. |
| **Resend invitation** | Sends the invitation email again. Shown while they have not accepted. |
| **Copy a new link** | With mail off, in place of Resend invitation: shows a new join link, once, and the link you gave them before stops working at once. Shown while they have not accepted. |
<!-- cloud -->
| **Disconnect an assistant** | Choose one of the AI assistants they connected and disconnect it. It stops working at once; they can connect it again while their role allows it. Shown when they have one connected. See [AI assistants](../company/ai-assistants.md). |
<!-- /cloud -->
| **Deactivate** | For someone who left: signs them out everywhere at once and stops them signing in. Their history is kept. |
| **Reactivate** | Lets a deactivated user sign in again, with their old address if you released it<!-- cloud -->, and with a new Microsoft account if they have one<!-- /cloud -->. Shown under the **Deactivated** filter. See [People who come back](#people-who-come-back). |
| **Release email** | Frees a deactivated user's email for someone else, at once. Shown under the **Deactivated** filter. See [Release email](#release-email). |

You cannot deactivate yourself, or edit, reset or send a reset to your own account from this page. Change your own name, email, password and sign in methods on **Profile and security**. See [Profile and security](../getting-started/profile-and-security.md).

## People who leave

When someone leaves, **Deactivate** them. It is the one way to turn a user off: nothing is deleted.

- They are signed out everywhere at once and cannot sign in.
- They leave the **Users** list and every list you pick a person from<!-- cloud -->, such as a ticket's **Assigned to**<!-- /cloud -->, so nobody gives them work or equipment by mistake.
- Their history keeps their name: the activity log, equipment history<!-- cloud -->, changes and tickets<!-- /cloud --><!-- community --> and changes<!-- /community --> still show who did what.
<!-- cloud -->
- They no longer count toward your plan's user limit.
<!-- /cloud -->
<!-- cloud -->
- If they try Sign in with Microsoft, even with the same Microsoft account or a new one with the same sign in name, they are told "Your account has been turned off. Ask your administrator." Signing in never brings anyone back: only you can, with **Reactivate**.
<!-- /cloud -->

To find them again:

1. Under **Administration**, open **Users**.
2. Click the filter icon above the list.
3. Set **Deactivated** to **Only deactivated**.

From there you can **Reactivate** them or use any of their other actions. Set **Deactivated** back to **Hide deactivated** to return to the usual list.

### Release email

A deactivated user keeps their email, so they can be matched to their history if they come back. When the address has
to go to someone else, such as a new hire, release it:

1. Under **Administration**, open **Users**.
2. Set the **Deactivated** filter to **Only deactivated**.
3. On their row, click **Release email**, then **Release** to confirm.

It takes effect at once, with no link or email. Their email becomes a placeholder made of the old address, `.left-` and
today's date, such as `jsmith.left-20261022@example.com`, and the old address is kept as their **former email**, shown
under the placeholder on **Users**. You can then invite someone with the old address. The activity log records both
addresses.

**Release email** is offered only for deactivated users. To change an active user's email, use **Edit name and email**.

## People who come back

Someone who left is brought back by you, with **Reactivate**<!-- cloud -->, or by your directory through SCIM provisioning<!-- /cloud -->. Signing in
never brings anyone back.

### Reactivate with their old address

1. Under **Administration**, open **Users**.
2. Set the **Deactivated** filter to **Only deactivated**.
3. On their row, click **Reactivate**.

If you never released their email, they come back with the address they had. If you did, you are asked first:

- When nobody else in your company has their former email, tick **Give back** (their former email), then click
  **Reactivate**. They get the address back and the placeholder goes. Leave it unticked to keep the placeholder.
- When someone else now has it, you are told who, and they come back with the placeholder.

The activity log records an address given back.<!-- cloud --> Reactivating counts toward your plan's user limit either way.<!-- /cloud -->

<!-- cloud -->
### Reactivate with a new Microsoft account

When the user signs in with Microsoft, **Reactivate** asks whether **They have a new Microsoft account**.

- Leave it unticked when your company kept their account in Entra. They sign in with Microsoft exactly as before.
- Tick it when they came back with a new Microsoft account, as a rehire often does. Their old Microsoft account is
  unlinked, and the next time they use Sign in with Microsoft, the new account is matched to them by its sign in name
  (which must be their TekStacks email) and linked, so their history continues under them.
  An Admin is never matched this way: they sign in the usual way and link Microsoft from their **Security** page.

The activity log records the Microsoft account that was unlinked.

With [SCIM provisioning](microsoft-scim.md), Entra keeps track of each person by their Entra id, not their email:

- When Entra assigns someone who left again, the same TekStacks user is turned back on with their history, under the
  name and email Entra now has for them. A rename in Entra, email included, updates the same user.
- When you first turn provisioning on, an active user whose email matches someone Entra assigns is linked to them.
- An email alone never brings back a deactivated user, because a new hire may have been given a former employee's
  address. Entra is refused with "(email) belongs to a deactivated TekStacks user. Reactivate them under Users if this
  is the same person, or release their email if not." If it is the same person, **Reactivate** them; if it is someone
  new, [release the former user's email](#release-email). Entra's next attempt, about every 40 minutes, then succeeds.

<!-- /cloud -->
## Notes

> **Note:** With mail off, the notices a user would be emailed, such as their email being changed, land in their [Inbox](../getting-started/inbox.md).

> **Note:** A company always keeps at least one active Admin. You cannot deactivate the last one or give them another role.

<!-- cloud -->
> **Note:** A deactivated user does not count toward your plan's user limit. Reactivating one does.
<!-- /cloud -->

<!-- cloud -->
> **Note:** On a plan billed per team member, the top of **Users** shows how many team members are used, such as
> "6 of 8 team members used", with **Add team members** for Admins. Each person you invite or reactivate counts as a
> team member. With your team full, **Invite user** and **Reactivate** open a message instead of the form, with
> **Add team members** to open **Change team members** on Billing. See [Plans and billing](../company/plans-and-billing.md#seats).

> **Note:** With Microsoft Entra ID, people can also get an account by signing in through a group you map to a role, or through SCIM provisioning. See [Sign in with Microsoft](microsoft-sign-in.md) and [Provisioning users with SCIM](microsoft-scim.md).

<!-- /cloud -->
## Troubleshooting

**"Someone with that email is already a user here."**
That address already has an account in your company, perhaps deactivated. Find it in the list, or under the **Deactivated** filter, and use **Reactivate** or **Resend invitation**. If it belongs to someone who left and the address now goes to someone new, use [Release email](#release-email) first.

<!-- cloud -->
**"In order to invite an 11th person, you must add a team member to your plan."**
Your team is full: every team member your company pays for is active. Click **click here to do that** or
**Add team members** to add one on Billing, then try again. See [Plans and billing](../company/plans-and-billing.md#seats).

**"Your plan includes (number) users, and you have reached it."**
Choose a larger plan on the **Billing** page, or deactivate someone who no longer needs access. During the free trial the message says how many team members the trial includes. See [Plans and billing](../company/plans-and-billing.md).

<!-- /cloud -->
**"The company needs at least one active Admin. Make someone else an Admin first."**
Give another user the Admin role, then change or deactivate this one.

**The email column says "Email bounced: no mail is sent to this address."**
Mail to that address failed permanently, so TekStacks stopped sending to it. Fix the address with **Edit name and email**<!-- cloud -->, or ask TekStacks support to clear it<!-- /cloud -->. "Marked our email as spam" means the person reported a TekStacks email as spam.

**The invitation link says it is not valid or has expired.**
Invitation links last 7 days, and with mail off a join link stops working once a newer one is made. Use **Resend invitation**, or **Copy a new link** with mail off.

<!-- cloud -->
**"(email) belongs to a deactivated TekStacks user."**
Entra tried to provision someone whose email belongs to a user who left. See [People who come back](#people-who-come-back).
<!-- /cloud -->

**"Your account has been turned off. Ask your administrator."**
The person is deactivated. If they are back, find them under the **Deactivated** filter and use **Reactivate**.

## FAQ

**Why release an email instead of changing it?**
With mail on, **Edit name and email** waits for the new address to confirm a link. **Release email** frees the old address at once,
because nobody reads a placeholder's mailbox.

**Can a user have two roles?**
No. Each user has one role. Make a role of your own that combines what they need. See [Roles](roles.md).

**What happens to a deactivated user's records?**
Nothing is removed. Their name stays on the equipment history, changes<!-- cloud -->, tickets<!-- /cloud --> and activity log.
