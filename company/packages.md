---
title: Packages
---

<!-- cloud -->
Enable, disable and configure the packages installed with TekStacks, when TekStacks runs on your own server.
<!-- /cloud -->
<!-- community -->
Enable, disable and configure the packages installed with TekStacks.
<!-- /community -->

## Overview

<!-- cloud -->
**Packages** is in **Administration** only when TekStacks runs on your own server for one company. On tekstacks.com,
TekStacks manages packages for every company and there is nothing to set.
<!-- /cloud -->
<!-- community -->
**Packages** is in **Administration**.
<!-- /community -->

The page lists each installed package with its status: **Enabled**, **Disabled** or **Always on**. Enabling a package
turns its features on; disabling it turns them off. A package's settings apply to the whole company.

## Requirements

- **Role:** Admin<!-- cloud --> (**Company settings, custom domain and storage**, which only the Admin role has)<!-- /cloud -->.

## Steps

### Enable a package

1. In the sidebar, open **Administration**, then **Packages**.
2. Find the package. Click **Enable** on its row.

### Disable a package

Click **Disable** on its row and confirm. Its features stop working; its settings are kept for when it is enabled again.

A package marked **Always on** cannot be disabled.

### Change a package's settings

1. Click **Settings** on its row. Only a package with settings of its own has it.
2. Fill in the fields the package asks for, then click **Save**.

Secrets such as API keys are stored encrypted and never shown again. Leave one blank to keep it.

## FAQ

**Who sees this page?**
Admins, and only when TekStacks runs on your own server for one company.
