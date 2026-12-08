---
title: Renewals
---

One calendar of everything with a date coming up: warranties, end of life, loaners due back, and licenses and services that expire or renew.

## Overview

The **Renewals** page reads each date from its record every time it opens, so it is always current. It shows six kinds of entry, each with its own colored dot. A loan's date shows as **Due back**, never as a renewal, so it has no **Record renewal** button:

| Kind | Comes from |
| --- | --- |
| **Warranties** | A [warranty contract](../assets/warranty-contracts.md) ending, or a single piece of equipment's warranty ending when it has no contract |
| **End of life** | Active equipment reaching its end of life: its purchase date plus the years set for its type under **Settings**, **Lifecycle** |
| **Loaners due back** | Equipment lent to an employee with a **Due back** date. See [Loans](../assets/loans.md) |
| **Licenses** | Active licenses with an expiry date that are not perpetual. See [Software and licenses](software-and-licenses.md) |
| **Services** | Active domains, certificates, hosting, subscriptions and contracts with an expiry date. See [Services](services.md) |
| **Tokens and certificates** | Vault secrets with an **Expires** date, by label only. Clicking one opens the Vault page. See [Secrets](../vault/secrets.md#tokens-and-certificates-on-renewals) |

You see only the kinds you have access to. Licenses need **See software, licenses and seats**, services need **See domains, certificates, hosting and subscriptions**, and tokens and certificates need **See secrets and config backups**.

<!-- screenshot: the Renewals month view with the Next 30 days panel beside it -->

## Requirements

- **Role:** **See equipment** (every built in role by default). **Record renewal** needs the right to change the license or service: **Add and edit them, give out seats and reveal keys** for licenses, **Add, edit, renew and delete them** for services.

## Use the calendar

1. In the sidebar, open **Software and renewals**, then **Renewals**.
2. Choose **Month** to see a calendar, or **Next 90 days** to see a list by day.
3. Click a kind (such as **Licenses**) to show only that kind. Click more than one to combine them, and click again to turn one off. With none chosen, every kind shows.
4. In the month view, move with the arrows and return with **Today**. A day with more than three entries shows "2 more"; click it to switch to the list.
5. Click any entry to open its record.

## The Next 30 days panel

Beside the month, **Next 30 days** lists what needs handling soon, soonest first, and anything overdue in red. A loaner, license, service, token or certificate whose date passed in the last 30 days stays on the list until it is handled. A warranty or end of life that already passed drops off.

The **Next 90 days** list follows the same rule.

## Record a renewal

Licenses and services in the **Next 30 days** panel and the **Next 90 days** list have a **Record renewal** button.

1. Click **Record renewal**.
2. **Now expires** is filled in one term after the current date when the record has a monthly or yearly term. The date must be after today.
3. Click **Save renewal**.

The entry moves to its new date, and the old date stays in the activity log.

## Notes

<!-- cloud -->
> **Note:** When your company manages clients, the calendar shows the client you are working in. Choose **All clients** in the switcher to see every client at once.
<!-- /cloud -->

> **Note:** To see these dates in Outlook, Google Calendar or Apple Calendar, use the [calendar feed](calendar-feed.md). To be emailed before something expires, or reminded in your
> [Inbox](../getting-started/inbox.md) with mail off, see [Reminders](reminders.md).

> **Note:** Tokens and certificates from the Vault never go into the calendar feed or reminder emails, not even their labels. They show only on this page.

## Troubleshooting

**Equipment I bought years ago is not on the calendar under End of life.**
End of life needs a purchase date on the equipment and a number of years for its type under **Settings**, **Lifecycle**. A type left blank is not tracked. An Admin sets these; see [Company settings](../company/company-settings.md).

**There is no Record renewal button.**
It shows only for licenses and services you can change, and only in the **Next 30 days** panel and the **Next 90 days** list, not inside the month grid.

## FAQ

**Is the calendar a separate list I have to keep up to date?**
No. Every entry is read from its record. Change the record and the calendar follows.
