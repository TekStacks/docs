---
title: Checklist templates
---

Templates hold the steps your checklists start from: computer setup, equipment retirement, onboarding, offboarding and any you add.

## Overview

Every company starts with four templates, each ready to rename, edit, copy or archive:

- **Computer setup**, for equipment. Getting a new or reimaged computer ready to assign or lend.
- **Equipment retirement**, for equipment. Taking replaced or broken equipment out of service: data, management,
  licenses, the drive wipe and disposal.
- **Employee onboarding**, for an employee. Everything a new employee needs on their first day.
- **Employee offboarding**, for an employee. Closing off access and getting equipment back when someone leaves. Lists
  their equipment to collect.

A checklist copies its template's steps when it starts, so editing a template never changes a checklist already started.

## Requirements

- **Role:** **Edit checklist templates** (Admin and Manager by default).

## Add a template

1. In the sidebar, open **Configure**, then **Checklist templates**.
2. Click **Add template**.
3. Enter a **Name** and choose who it is **For**: **An employee** or **Equipment**.
4. Add a **Description** if it helps.
5. For an employee template, turn on **List their equipment to collect** to add a step for each piece of equipment the employee has when it starts.
6. Under the steps, fill in the first **Step** and its **How, or where**. Click **Add step** for each further step. Drag steps to reorder them.
7. Save.

## Make an equipment step do something

On an equipment template, each step has a **When ticked** choice:

- **Nothing else** (the default).
- **Records the drive wipe (asks how)**: ticking the step asks when and how the drive was wiped and records it on the equipment.
- **Ticks itself when the equipment is disposed**.

See [Retiring equipment](../assets/retiring-equipment.md).

## Edit, copy, reorder and archive

- Click the **Edit** icon on a template's row to change it. Checklists already started keep the steps they started with.
- Click **Make a copy** to start a new template from an existing one. The copy is named with "(copy)" at the end.
- Drag rows to change the order templates are offered in. The first employee template is the default for automatic onboarding, and the first one that lists equipment is the default for offboarding.
- Click **Archive** to stop offering a template. Checklists started from it are kept. **Restore** brings it back.

## With <!-- cloud -->an AI assistant or <!-- /cloud -->the API

<!-- cloud -->An AI assistant you connect can add and edit templates for you, such as "make a new location opening checklist from this
list", if your role has **Edit checklist templates** (see [AI assistants](../company/ai-assistants.md)). It shows you
the steps before saving. An API token with **Edit checklist templates** can do the same (see<!-- /cloud --><!-- community -->An API token with **Edit checklist templates** can add and edit templates for you (see<!-- /community -->
[API tokens](../company/api-tokens.md)). <!-- cloud -->Either way, editing<!-- /cloud --><!-- community -->Editing<!-- /community --> a template's steps sends the whole list back in order, so
steps are reordered, added or removed in one change, and checklists already started keep their own steps.

## Notes

<!-- cloud -->
> **Note:** When your company manages clients, **Only for client** limits a template to one client. Leave it on **Every client** to offer it everywhere.
<!-- /cloud -->

> **Note:** To choose which template starts automatically when someone joins or leaves, see [Onboarding and offboarding checklists](checklists.md).

## FAQ

**Can I delete a template?**
No. Archive it. Checklists started from it keep their history.

**Can an equipment template list equipment to collect?**
No. **List their equipment to collect** is for employee templates only.
