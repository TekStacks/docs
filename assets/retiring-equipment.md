---
title: Retiring equipment
---

Take replaced or broken equipment out of service step by step, record the drive wipe, and dispose of it with a record of how it went and who took it.

## Overview

Retiring equipment has two parts:

- **The Equipment retirement checklist** walks through copying off data, removing it from device management, freeing license seats, wiping the drive and disposing of it. Its wipe step records when, how and who on the equipment.
- **Dispose** is the final step. It closes the equipment's custody, unlinks the employee and location, and records the method, who took it, a reference and the drive wipe. Disposed equipment can never be made active again, and its history is kept.

You can dispose of equipment without the checklist, and you can use the checklist without disposing at once.

## Requirements

- **Role:** **Start checklists and tick their steps** to use the checklist (Admin, Manager and Technician by default). **Dispose of equipment** to dispose (Admin and Manager by default).

## Step 1: Start the retirement checklist

1. Open the equipment. Under **Checklists**, click **Start checklist**.
2. In **Checklist**, pick **Equipment retirement**.
3. Set a **Due** date and who it is **For**, if you like.
4. Click **Start**. The new checklist opens.

Its steps start as:

1. Confirm the replacement is in service and the person has what they need
2. Copy off anything that must be kept
3. Remove it from device management, the RMM and the directory
4. Free its license seats and remove it from backup and monitoring
5. Wipe the drive
6. Take off the asset label, or mark it to be reused
7. Sell, donate, recycle or scrap it

You can edit the template under **Configure**, **Checklist templates**. See [Checklist templates](../people/checklist-templates.md).

## Step 2: Record the drive wipe

1. On the checklist, tick **Wipe the drive**.
2. TekStacks asks you to **Record the drive wipe**. Set **Wiped or destroyed on** and **How**, such as NIST 800-88 purge or drive removed and shredded.
3. Click **Record and tick**.

The wipe goes on the equipment, and its page shows "Drive wiped or destroyed on" with the date, method and your name, and "Ready for disposal". The confirmation offers **Print the Wiped tag**. See [Status tags](status-tags.md).

> **Note:** Unticking the wipe step takes the recorded wipe back off equipment that has not been disposed.

## Step 3: Dispose of the equipment

1. Open the equipment and click **Dispose**.
2. Pick the **Method**: In storage, Surplus, Recycled, Scrapped, Sold or Donated.
3. In **Taken by**, pick the recycler or buyer from your [vendors](vendors.md), if you like.
4. Enter a **Reference**, such as a certificate of destruction or sale receipt.
5. **Drive wiped or destroyed on** and **How** start with the wipe recorded on the checklist. Fill them in here if you did not use the checklist.
6. Add a **Note** if you like.
7. Tick **I understand this cannot be undone** and confirm.

TekStacks confirms with **Disposed**. The equipment page shows the method and date, who took it, the reference, and the drive wipe. The retirement checklist's last step ticks itself.

<!-- screenshot: the Dispose of this equipment modal with Method, Taken by and the drive wipe filled in -->

## Notes

> **Note:** Disposal is final. Disposed equipment cannot be assigned, checked in or made active again.

> **Note:** Disposed equipment leaves every active count<!-- cloud -->, including your plan's equipment limit,<!-- /cloud --> and its QR label stops working.

## FAQ

**How do I find disposed equipment?**
On the **Equipment** list, set the **Disposed equipment** filter to **Only disposed**. The list hides disposed equipment by default.

**Can I record a wipe without the checklist?**
Yes. Fill in **Drive wiped or destroyed on** and **How** when you dispose of the equipment.
