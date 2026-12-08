---
title: Invite your team
---

Invite the people who should sign in to TekStacks, and give each one a role.

## Overview

People who sign in are **users**. An Admin invites a user by email, or with a join link when mail is off; the link lets them
choose a password and join. Each user has one role, which decides what they can do:

- **Admin**: everything, including users<!-- cloud -->, settings and billing.<!-- /cloud --><!-- community --> and settings.<!-- /community -->
- **Manager**: equipment, people and the lists under **Configure**, plus documentation, network, software and the rest.
- **Technician**: add, assign and check in equipment, and work in the other stacks.
- **Viewer**: read only.

Roles can be changed, and Admins can add their own. See [Roles](../people/roles.md) for exactly what each role can do.

People who hold equipment but never sign in are **employees**, not users. Add them under **Employees** instead (see
[Employees](../people/employees.md)).

## Requirements

- **Role:** Admin (**Manage users and roles**, which only the Admin role has).

## Step 1: Send the invitation

1. In the sidebar, open **Administration**, then **Users**.
2. Click **Invite user**.
3. Enter their **Name** and **Email**, and choose a **Role** (Technician is preselected).
4. Click **Submit**. You see **Invitation sent to** their address.

<!-- screenshot: the Invite user dialog with name, email and role -->

The user shows as **Invited** in the list until they accept.

> **Note:** When mail is off, Submit shows a join link instead of sending an email. Click **Copy**, pass it on yourself
> in a message or a document, then click **Done**, which asks whether you saved the link. The link works once, for 7
> days, and is not shown again.

## Step 2: They accept

1. They open the email titled **(your name) invited you to (company)** and click **Accept invitation**, or open the
   join link you gave them.
2. On **Join (company)**, they check **Your name**, choose a **Password**, confirm it, and click **Join**.

They are signed in straight away. Accepting the invitation also confirms their email address.

> **Note:** The invitation link expires in 7 days. To send a fresh one, click **Resend invitation** on the user's row.
> With mail off, click **Copy a new link** on their row instead: the link you gave them before stops working at once.

<!-- cloud -->
> **Note:** If your company made Microsoft the only way in, invited people do not choose a password. The invitation
> tells them to sign in with their Microsoft work account, and the link takes them to Microsoft.
<!-- /cloud -->

## Troubleshooting

**"Someone with that email is already a user here."**
That address already has a user in your company, perhaps deactivated. Find them in the list, or under the
**Deactivated** filter, and click **Reactivate**.

<!-- cloud -->
**"In order to invite an 11th person, you must add a team member to your plan."**
Every team member your company pays for is active. Click **click here to do that** or **Add team members** to add one
on Billing, then invite again. See [Plans and billing](../company/plans-and-billing.md#seats).

<!-- /cloud -->
<!-- cloud -->
**"Your plan includes ... users, and you have reached it."**
Choose a larger plan on **Billing**, or deactivate someone who no longer needs access. Deactivated users do not count.
<!-- /cloud -->

<!-- cloud -->
**"The free trial includes ... team members."**
MSP trials have a smaller user limit. Choose your plan on **Billing** to bring in the rest of your team; you are not
charged until the trial ends.
<!-- /cloud -->

**"This invitation link is not valid or has expired."**
Click **Resend invitation** on their row and have them use the newest email, or, with mail off, **Copy a new link**
and give them that.

**The user's email shows "Email bounced: no mail is sent to this address."**
Fix the address with **Edit name and email**<!-- cloud -->, or ask TekStacks support to clear it<!-- /cloud -->.

## FAQ

<!-- cloud -->
**Can people sign in with Microsoft instead of a password?**
Yes, once your company connects its Microsoft directory. See [Sign in with Microsoft](../people/microsoft-sign-in.md).
Entra can also create users for you with [SCIM provisioning](../people/microsoft-scim.md).

<!-- /cloud -->
**How do I remove someone?**
Deactivate them on the **Users** page. They are signed out everywhere and their history is kept. See
[Users](../people/users.md).
