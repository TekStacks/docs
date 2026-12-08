---
title: Custom fields
---

Custom fields record details TekStacks has no field for: on equipment, such as a cost center, a lease end date or a BitLocker key ID; on vendors, such as a contract end; on locations, such as a store number or a region; <!-- cloud -->on virtual machines, such as a backup policy; or on tickets, when your company has the help desk, such as a callback number.<!-- /cloud --><!-- community -->or on virtual machines, such as a backup policy.<!-- /community -->

## Overview

Each field applies to **Equipment**, **Vendors**, **Locations**<!-- cloud -->, **Virtual machines**, or **Tickets** when your company has the help desk,<!-- /cloud --><!-- community --> or **Virtual machines**,<!-- /community --> and can be required.

- An equipment field applies to every type of equipment or to one type. It shows on the equipment form under **Custom fields**, on the equipment page under **Details**, and as a column you can turn on in the Equipment list.
- A vendor field shows on the vendor form and on the vendor's page.
- A location field shows on the location form and on the location's page.
- A virtual machine field shows on the virtual machine form and on its page.
<!-- cloud -->
- A ticket field shows in the **Properties** card on the ticket's page.
<!-- /cloud -->

Each field holds one **Kind of value**:

- **Text**
- **Long text**
- **Number**
- **Date**
- **Yes or no**
- **Choice from a list**

<!-- screenshot: the Custom fields page with a few fields and the New field modal open -->

## Requirements

- **Role:** **Manage statuses, locations, departments, vendors and custom fields**. By default Admin, Manager and Technician have it.

## Steps

1. Open **Configure**, then **Custom fields**.
2. Click **New field**.
3. Fill in:
   - **Label**: the field's name.
   - **Applies to**: **Equipment**, **Vendors**, **Locations**<!-- cloud -->, **Virtual machines**, or **Tickets** when your company has the help desk.<!-- /cloud --><!-- community --> or **Virtual machines**.<!-- /community -->
   - **Help text**: shown under the field on the form, such as where to find the value.
   - **Kind of value**.
   - **Choices**, for **Choice from a list**.
   - **Equipment type**, for an equipment field: one type, or leave it on **Every type**.
   - **Required**.
4. Save.

To change a field, click the edit icon on its row. To stop using it, click the archive icon and confirm.

## Notes

> **Note:** The kind of value and what a field applies to are fixed once it is created, so values already stored keep their meaning.

> **Note:** Archiving a field takes it off the form. Values already entered are kept and still shown on the record's page, marked **(archived)**. Click **Restore** to bring it back.

> **Note:** A **Yes or no** field is never required, since off is an answer.

## FAQ

**Can a custom field appear on the label?**
Not today. Labels show the fields their template includes. See [Label templates](label-templates.md).

**I need a field for a built in value, such as hostname.**
Check the built in fields first. **Name or hostname**, **Condition** and others may be hidden under **Settings**, **Equipment fields**.
