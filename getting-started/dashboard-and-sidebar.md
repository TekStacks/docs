---
title: Home and the sidebar
---

The home page shows your numbers at a glance; the sidebar groups every page into stacks. Each person sees only the
features <!-- cloud -->their company's plan includes and <!-- /cloud --><!-- community --><!-- /community -->their role allows.

## Overview

After you sign in, **Home** opens. The sidebar on the left lists:

- **Home** and **Tasks**, under your company's name<!-- cloud --> (or, for MSPs, the client you are working in), and **Help desk**
  with its count of pending tickets when your company has the help desk.<!-- /cloud --><!-- community -->.<!-- /community -->
- **My Stacks**: one group per stack, in this order, each showing only the pages you may open.
- **Resources**: the <!-- cloud -->shared <!-- /cloud -->**Device library** and **Help guides**.
- **Configure**: the lists behind equipment, such as statuses, types, locations and tag series.
- **Administration**: users, roles<!-- cloud -->, settings and billing, for Admins. A role that manages the help desk's settings also
  sees **Help desk** here.<!-- /cloud --><!-- community --> and settings, for Admins.<!-- /community -->

A stack with no page you can open is left out, so nobody sees what they cannot use.

**Bookmarks**, in the top bar, lists the company's links with your starred ones first. See [Links](../documentation/links-page.md).

## Requirements

- **Role:** any. The cards and links follow your role.

## The stacks

| Stack | Pages |
| --- | --- |
| **Assets** | **Add new**, **Search**, **View all**, **Unreturned**, **Warranty contracts** |
| **Documentation** | **Documentation**, **Links**, **Change management**, **Files**, **Vault** |
| **Infrastructure** | **Racks**, **Subnets**, **VLANs**, **Circuits**, **Circuit map**, **Clusters**, **Virtual machines** |
| **Software and renewals** | **Renewals**, **Services**, **Software** |
| **People and access** | **Employees**, **Checklists** |
<!-- cloud -->
| **For MSPs** | **Clients** |
<!-- /cloud -->

See [Assets](../assets/index.md), [Documentation](../documentation/index.md), [Infrastructure](../network/index.md),
[Software and renewals](../software/index.md)<!-- cloud -->, [People and access](../people/index.md) and [For MSPs](../msp/index.md)<!-- /cloud --><!-- community --> and [People and access](../people/index.md)<!-- /community -->.
The **Vault** is under Documentation (see [Vault](../vault/index.md)).

On a phone, open the menu with the button at the top left.

## The home page

<!-- screenshot: the home page with the number cards, stack cards and tasks -->

- **Number cards**: **Equipment**, **Assigned**, **Unreturned**, **Past end of life**, **Services expiring in 30 days**
  (when you can see services) and **Warranties ending in 90 days**. Click **View** to open the list behind a number.
  **Past end of life** has no list of its own: see **Reaching end of life** below.
- **Stack cards**: one per stack, with its numbers, such as labels not printed, planned changes or open checklists.
  Click **Open** to go to the stack.
- **Tasks**: a to do list for the team (see below).
- **Reaching end of life**: equipment whose purchase date plus its type's lifetime is near or past. Lifetimes are set
  under **Settings**, **Lifecycle** (see [Company settings](../company/company-settings.md)).

## Tasks

Tasks are on **Home** and on their own **Tasks** page in the sidebar.

1. Under **Tasks**, click **Add task**.
2. Enter a **Title**, and optionally a **Due** date, who it is **For** (or **Anyone**) and **Notes**.
3. Click **Submit**.

Mark a task **Done** from its row; **Reopen** brings it back. The **Show** filter switches between **Mine and anyone's,
open**, **Everyone's, open** and **Done**. Overdue dates show in red.

Tasks need the **Use tasks** permission, which every built in role except Viewer has.

## The top bar

- **Search or scan a tag**: find equipment by tag, serial or name. On a phone, the camera button reads a tag, serial or
  QR label (see [Search and scan](../assets/search-and-scan.md)).
<!-- cloud -->
- **Working in**: for MSPs with clients, the client switcher (see [Client switcher](../msp/client-switcher.md)).
<!-- /cloud -->
- The bell: your notifications<!-- cloud -->, such as a new or assigned help desk ticket (see
  [Notifications](../help-desk/notifications.md))<!-- /cloud -->.
- The light and dark switch, on larger screens. Phones follow their own setting.
- Your name: **Profile and security**, **Help guides**<!-- cloud -->, **Help and feedback**<!-- /cloud --><!-- community --><!-- /community --> and **Sign out**.

## Notes

<!-- cloud -->
> **Note:** During the free trial, Admins see **Free trial active** with the days remaining and a **Choose a plan**
> button at the top of the sidebar.
<!-- /cloud -->

> **Note:** Until you add a passkey or an authenticator app, Home shows **Skip the emailed code next time**. Click
> **Set it up** to do it now. It is hidden while you are signed in with <!-- cloud -->Microsoft or <!-- /cloud -->single sign on.

## FAQ

**Why do I not see the Infrastructure stack?**
Your role cannot see it. Ask an Admin.

**Why are there no number cards on my home page?**
The cards need permission to see equipment. Without it, Home shows only your tasks.
