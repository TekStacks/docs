---
title: Equipment
---

The Equipment list holds every laptop, desktop, phone, server and anything else you look after, with who has it and where it is. Each piece of equipment has its own page with its details and history.

## Overview

Open **Assets**, then **View all** in the sidebar to see the list. It shows each item's **Tag**, **Type**, **Make**, **Model**, **Serial**, **Status**, **Assigned to**, **Department** and **Location**. **Warranty** and your [custom fields](custom-fields.md) are columns you can turn on from the column menu.

Disposed equipment is hidden unless you ask for it, so the list shows only what you still have.

<!-- screenshot: the Equipment list with tags, types, makes, status badges and who holds each item -->

### Filters

Filter the list by:

- **Type**, **Make**, **Status**, **Location** and **Department**
- **Assigned to**: a person who holds equipment now, or **Nobody** for what is not assigned
- **Warranty contract**
- **Rack role**, such as Top of rack or Core
- **Loaners** and **Overdue loaners**
- **Label not printed**
- **Disposed equipment**: **Hide disposed** (the default) or **Only disposed**

The filters are kept in the page address, so you can bookmark or share a filtered list.

### The equipment page

Click a row to open its page. It shows:

- The make, model and tag at the top, with its status and who has had it since when. A loan shows when it is due back, and accessories that went with it are listed.
- **Details**: every field you filled in, the type's own details (such as CPU and RAM for a laptop, or the management URL for a server), and your custom fields. A management URL opens in a new tab.
<!-- cloud -->
- **Device library**: the library entry the equipment is tied to, marked **Verified** or **Community**, with its faceplate when one exists. See [Device library](device-library.md).
<!-- /cloud -->
- **End of life**: worked out from the purchase date and the lifetime you set for the type, unless you set a date on the item.
- **Warranty** and **Vendor** panels when the equipment has a [warranty contract](warranty-contracts.md) or a [vendor](vendors.md), with the vendor's support phone, email and website.
- **History**: who held it, status and location changes, and when. See [History](history.md).
- **Secrets**: the passwords, keys and certificates kept on it, when the Vault is on. See [Secrets](../vault/secrets.md).
- **Config backups**: copies of its config, on switches, routers, firewalls, wireless access points, console servers and network equipment when the Vault is on. See [Config backups](../vault/config-backups.md).
- Its network ports and addresses, the license seats it holds, and its checklists.
- **Virtual machines** on a server set up as a host, with its cluster. See [Clusters and virtual machines](../network/virtual-machines.md).
- **Documented in**, **Changes** and **Links**: the documentation pages that name its tag, the change records that touched it, and the links kept on it. See [Change management](../documentation/change-management.md) and [Links](../documentation/links-page.md).
<!-- cloud -->
- **Tickets**: the help desk tickets the equipment is on, open ones first, when your company has the help desk and you can see tickets. See [Working tickets](../help-desk/working-tickets.md#tickets-on-employee-and-equipment-pages).
<!-- /cloud -->

The buttons at the top depend on your role and the equipment's state: **Assign**, **Lend** or **Reassign**, **Check in**, **Add task**, **Edit**, **Print label**, **Print status tag** and **Dispose**.

### Actions from the list

Each row has icon buttons to assign, check in, dispose and edit. Select rows with the checkboxes to:

- **Print labels** for the selected equipment ([Labels](labels.md))
- **Print status tags** ([Status tags](status-tags.md))
- **Attach to warranty contract** ([Warranty contracts](warranty-contracts.md))

When some labels have never been printed, **Print unprinted labels** at the top of the list prints them all in one file.

## Requirements

- **Role:** **See equipment** to open the list and equipment pages. Every built in role has it by default.

## Notes

> **Note:** Your company chooses which built in fields are shown. A field set to **Hidden** under **Settings**, **Equipment fields** leaves the form, the equipment page and the list. See [Adding equipment](adding-equipment.md).

<!-- cloud -->
> **Note:** If you manage clients, the list shows the client you are working in. In the all clients view a **Client** column appears, and you pick a client in the switcher before adding equipment. See [Client switcher](../msp/client-switcher.md).

<!-- /cloud -->
## FAQ

**Where do I find equipment that should have come back?**
On the [Unreturned](unreturned.md) page.

**Can I find equipment by scanning its label?**
Yes. Use the search box at the top of every page. See [Search and scan](search-and-scan.md).
