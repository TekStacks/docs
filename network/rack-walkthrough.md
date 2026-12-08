---
title: Rack walkthrough
---

Document a rack while you stand in front of it: your phone steps down the rack one U at a time, and you scan what is there to put it in place.

## Overview

The walkthrough starts at the top of the front and moves down one place at a time: each empty U, or the top of anything that fills several. At each place it shows what is already recorded, or offers to scan what you see. When you reach the bottom of the front, you can walk the rear.

You can scan an asset tag, a serial number or a TekStacks QR label with your phone's camera. Nothing needs installing.

<!-- screenshot: the walkthrough on a phone at an empty U, with Scan what is here and the Up and Skip buttons -->

## Requirements

- **Role:** anyone who can see racks can step through one. Scanning and placing equipment need **Add, edit and delete racks, circuits, subnets and virtual machines** (Admin, Manager and Technician by default).

## Steps

1. Open the rack's page and click **Walk through**.
2. The page shows the current U (for example **U42**) and how far down you are. If something is recorded there, check it matches what you see and click **Next**.
3. At an empty U, click **Scan what is here** and point the camera at the tag, serial or QR label. On a computer, click **Scan with your phone** instead and scan the QR code with your phone (see below). Or type it in **Or type a tag or serial** and click **Find**.
   - If it matches one piece of equipment, it is placed at this U and the walkthrough moves on.
   - If it is recorded somewhere else (another rack, another U, or a shelf), TekStacks says where and offers **Move it here**.
   - If nothing matches, click **Add it as new equipment here** to open the equipment form with the tag filled in. When you save, the equipment is placed at this U and you return to the walkthrough.
4. To add something without scanning, click **Add new equipment at this U**.
5. Click **Skip** to leave a U empty, or **Up** to go back.
6. At the bottom, click **walk the rear** to do the back of the rack, or **See the rack** to open the drawing. The **Front, switch to rear** button changes faces at any time.

To photograph the rack on the way, click **Take a rack photo**. It is added to the rack's **Photos**. On a computer, click **Upload a rack photo** or **Use your phone**.

### Walk through from a computer

TekStacks never uses a computer's own camera. To walk a rack with a laptop open beside it, click **Scan with your phone**, scan the QR code with your phone's camera (no sign in), then scan each label with the phone. Every code lands at the U shown on your computer, which then moves on. The link works for 10 minutes, on the first phone that opens it, until you tap **Done** on the phone or close the window.

## Notes

> **Note:** The walkthrough points at the top U of what is in front of you. Equipment several U tall is placed so its top lands at that U, using the **Rack height** recorded on the equipment.

<!-- cloud -->
> **Note:** A QR label only matches equipment of the same client as the rack.
<!-- /cloud -->

## Troubleshooting

**"The scanner has not loaded. Close this tab and open the site again."**
The camera scanner did not start. Reload the page, and allow camera access when your browser asks.

**A scan says nothing matches, but the equipment exists.**
The tag or serial matched more than one piece of equipment, or none<!-- cloud --> in this client<!-- /cloud -->. Type the asset tag instead, or open the equipment and place it from its **Network** section.

**I do not see Scan what is here.**
Your role can see racks but not change them.
