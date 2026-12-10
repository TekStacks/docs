---
title: Search and scan
---

The search box at the top of every page finds equipment by its tag, serial number or MAC address, and everything else by name. A handheld scanner or your phone's camera works in it too.

## Overview

Type or scan into **Search or scan a tag** and press Enter:

- If one piece of equipment has that **asset tag**, **serial number** or **MAC address**, its page opens straight away.
- If several do, TekStacks lists them so you can pick one.
- Otherwise you see results grouped by kind: **Equipment**, **Employees**, **Locations**, **Documentation**, **Links**, **Files**, **Changes**, **Infrastructure** (network records, clusters and virtual machines), **Services**, **Software**, **Contacts**, **Vendors** and **Warranty contracts**. You only see the groups your role <!-- cloud -->and plan allow<!-- /cloud --><!-- community -->allows<!-- /community -->.

A Dell express service code finds the equipment with the matching service tag. A MAC address can be typed with colons, dashes, dots or none, in any case: `aa-bb-cc-dd-ee-ff`, `AABB.CCDD.EEFF` and `aabbccddeeff` all find `AA:BB:CC:DD:EE:FF`.

The **Search** page (**Assets**, then **Search** in the sidebar) has the same box on a full page.

<!-- screenshot: search results grouped into Equipment, Employees and Documentation -->

## Requirements

- **Role:** any user can search. Each group of results needs permission to see that kind of record.

## Steps

### Search with a handheld scanner

1. Click in the search box at the top of the page.
2. Scan the barcode or QR code on the label. Most scanners press Enter for you.

### Scan with your phone's camera

1. On your phone, tap the camera button beside the search box.
2. Allow the camera when your browser asks.
3. Point it at the barcode or QR code.

A TekStacks QR label opens the equipment straight away. Anything else read by the camera is searched for, never opened as a link.

### Scan with your phone while on a computer

TekStacks never uses a computer's own camera. Lend it your phone's instead:

1. Click the phone button beside the search box. A window shows a QR code and a short link.
2. Scan the QR code with your phone's camera, or type the link into its browser. You do not sign in on the phone.
3. Tap **Scan** and point the phone at the barcode or QR code.

Within a couple of seconds your computer searches for the code, or opens the equipment for a TekStacks QR label. The link works for 10 minutes, on the first phone that opens it.

### Add equipment that is not found

When nothing has that tag or serial, click **Add equipment tagged** and the code to open the add form with the tag filled in. When you searched a MAC address, click **Add equipment with MAC address** instead, and the form opens with the MAC address filled in. See [Adding equipment](adding-equipment.md).

## Notes

> **Note:** The camera reads the picture on your phone. No video is sent to TekStacks.

<!-- cloud -->
> **Note:** If you manage clients, a tag or serial found at another client opens that equipment and switches you to its client.
<!-- /cloud -->

## Troubleshooting

**"The scanner has not loaded."**
Close the tab and open TekStacks again.

**The camera button is missing.**
It shows on phones and tablets, and in a phone sized window. On a computer, use the phone button beside the search box, a handheld scanner, or type the code.

**"This link is already in use."**
Another phone opened the link first. Close the window on your computer and click the phone button again for a new link.

**"Nothing matches ..."**
Check the code for typos. Tags and serials must match exactly.

## FAQ

**What barcodes can the camera read?**
Code 128, Code 39, Code 93, Codabar, ITF, EAN, UPC, QR, Data Matrix, PDF417 and Aztec.
