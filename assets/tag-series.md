---
title: Tag series
---

A tag series describes a run of asset tags so TekStacks can number them for you, or check and count a batch of labels you bought. A series is never required: tags can always be typed or scanned freely.

## Overview

There are two kinds:

- **Numbered by TekStacks**: TekStacks hands out the next number when you add equipment and prints the label.
- **Pre-printed labels from a vendor**: a batch of labels you bought, on rolls or sheets. You scan or type each tag as you use it, and TekStacks checks it belongs to the batch and shows how many are left.

The list shows each series' **Next or left** (the next tag, or how many labels are left), its **Range**, who it is **Handed to**, and whether it is **Active**, **Used up** or **Archived**. A pre-printed batch is marked **Running low** when fewer than ten, or less than a tenth, are left.

<!-- screenshot: the Tag series page with a numbered series and a pre-printed batch running low -->

## Requirements

- **Role:** **Manage tag series**. By default Admin and Manager have it.

## Steps

### Create a series

1. Open **Configure**, then **Tag series**.
2. Click **New series**.
3. Choose the kind under **Tags**.
4. Fill in:
   - **Name**, such as Main office labels.
   - **Prefix**, **Digits** and **Suffix**. With prefix `IT-` and 5 digits, tags read `IT-00001`. The form shows the first tag as you type.
   - **First number**.
   - **Last number**: the last label in the batch for a pre-printed series, or blank for no end on a numbered one.
   - **Handed to** (optional): a user whose add equipment form suggests this series.
5. Save.

### Take the next number when adding equipment

On the **Add equipment** form, choose the series under **Tag series** and leave **Asset tag** blank. The field shows **Next from series**, and the next number is taken when you save. See [Adding equipment](adding-equipment.md).

### Give existing equipment a tag from a series

1. Open the equipment's page.
2. Next to **Asset tag**, click **New tag from a series** (or **Tag from a series** if it has none).
3. Pick the **Tag series** and click **Retag**.

It takes the next number from the series, replacing the tag it had. The old tag no longer matches any label already
printed for it, so the equipment goes back into the labels waiting to print: print the new label and replace the old
one. The change shows in the equipment's history. Editing equipment needs **Edit equipment**.

### Give out parts of a pre-printed batch

1. On a pre-printed series, click **Give out tags**.
2. Click **Give out a range**, then choose who it goes **To**, the **First** and **Last** numbers, and an optional **Note** such as Sheet 3.
3. Add more ranges as needed and save.

Each person's add equipment form shows the tags they have left. Anyone can still use any tag.

### Archive a series

Click the archive icon and confirm. It stops being offered when adding equipment; tags already used stay on their equipment.

## Notes

> **Note:** A typed or scanned tag that looks like it belongs to a series is checked against that series' range.

> **Note:** The kind and first number are fixed once a series is created.

<!-- cloud -->
> **Note:** If you manage clients, each client has its own tag series. Create one while working in that client.
<!-- /cloud -->

## Troubleshooting

**"Two ranges overlap."**
Two given out ranges share a number. Change one so they do not overlap.

**"The ... series is used up."**
Every number in the series has been used. Raise its **Last number**, or create a new series.

**"... is outside the ... series."**
The tag matches the series' format but its number is not in the range. Check the label.

## FAQ

**Can TekStacks print labels for a numbered series?**
Yes. Print from the equipment page or the Equipment list. See [Labels](labels.md).
