---
title: Labels and QR codes
---

Print an asset label with a QR code for any equipment that has an asset tag. Scanning the QR code opens the equipment for your staff, and lets anyone else report it found.

## Overview

<!-- cloud -->Every plan prints<!-- /cloud --><!-- community -->TekStacks prints<!-- /community --> the **Standard** label: 2.25 x 1.25 inches, with a QR code, the asset tag, and "Property of" your company's name.<!-- cloud --> For a client's equipment it names the client, with "Managed by" and your company's name.<!-- /cloud --> With [label templates](label-templates.md), you design your own sizes and layouts and can print Code 128 barcodes.

Each label comes as one of two files:

- **PDF, for any printer: print at actual size.**
- **ZPL, for Zebra printers: send the file to the printer.**

The QR code holds a permanent link to the equipment that never changes<!-- cloud -->, even if your company later moves to its own domain<!-- /cloud -->. What a scan does:

- Someone signed in who can see the equipment goes straight to its page.
- Anyone else sees the found equipment page. See [Lost and found](lost-and-found.md).

TekStacks remembers which labels have been printed, so you can print the new ones in one batch.

## Requirements

- **Role:** **Add equipment** or **Assign, lend and check in**. Admin, Manager and Technician have them by default.
- The equipment needs an **Asset tag**. Equipment without one has no label. See [Tag series](tag-series.md) to number tags automatically.

## Step 1: Print one label

1. Open the equipment and click **Print label**.
2. If your company has label templates, pick the **Template**.
3. Under **File**, choose PDF or ZPL.
4. Click **Print**. The file downloads, and the label is marked printed.

For a PDF, print it at actual size, not scaled to fit the page.

<!-- screenshot: the Print label modal with Template and File choices -->

## Step 2: Print labels in a batch

To print every label not printed yet:

1. Open the **Equipment** list.
2. Click **Print unprinted labels**. The button shows how many are waiting.
3. Choose the template and file, and click **Print**.

To print labels for equipment you pick:

1. On the **Equipment** list, tick the equipment.
2. Choose **Print labels** from the bulk actions.
3. Choose the template and file, and click **Print**.

Labels in a batch come in one file, sorted by asset tag.

## Reprinting a damaged or lost label

1. Open the equipment.
2. Under **Details**, beside **Label**, click **Print again later**.

The label goes back with the unprinted ones, so the next **Print unprinted labels** batch includes it. You can also click **Print label** to print it at once.

## Finding unprinted labels

- The **Equipment** list filter **Label not printed** shows tagged equipment whose label has never been printed.
- The **Details** panel on each equipment page shows **Label**: "Printed" with the date, or "Not printed yet".
- The **Assets** card on the dashboard counts **Labels not printed**.

## Notes

> **Note:** Disposed equipment's QR code stops working: a scan shows a page that is not found, for everyone.

> **Note:** Printing a label marks it printed whether or not the paper came out of the printer. If a print fails, use **Print again later**.

## Troubleshooting

**There is no Print label button.**
The equipment has no asset tag, or your role cannot add or assign equipment.

**The label prints too small or cut off.**
Print the PDF at actual size (100%), with scaling turned off in the print dialog.

**A Zebra printer prints garbage from the ZPL file.**
Check that the printer resolution in the label template matches your printer. The Standard label is set for 300 dpi.

## FAQ

**Can a phone read the label?**
Yes. Any phone camera reads the QR code. You can also scan labels from the search box in TekStacks. See [Search and scan](search-and-scan.md).

**Can I print the company logo on labels?**
Yes, with a label template that includes **Company logo, from Settings**. See [Label templates](label-templates.md).
