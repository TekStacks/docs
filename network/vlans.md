---
title: VLANs
---

Record each VLAN with its number, what it is for and the locations it reaches, then see the subnets on it and every port that carries it.

## Overview

The **VLANs** page lists each VLAN with its **Number**, **Name** and description, its **Locations** (or **Every location**), how many **Subnets** use it, and how many **Ports** carry it. Filter by **Location** to see the VLANs there, including the ones at every location.

<!-- screenshot: the VLANs list with numbers, names, locations, subnet and port counts -->

## Requirements

- **Role:** to see VLANs, **See racks, circuits, subnets and virtual machines** (every built in role by default). To add, edit and delete them, **Add, edit and delete racks, circuits, subnets and virtual machines** (Admin, Manager and Technician by default).

## Add a VLAN

1. Open **Infrastructure**, then **VLANs**, and click **Add VLAN**.
2. Enter the **Number** (1 to 4094) and a **Name**.
3. Choose its **Locations**: one, or several for a VLAN carried between sites, such as over a dark fiber ring. Leave it empty for a VLAN at every location.
4. Add a **Description** if you like, and save.

## Where its subnets are

A subnet on a VLAN is at the VLAN's locations and has no locations of its own. Change the VLAN's locations and its subnets move with it. If one of its subnets is already recorded at a location you add, the change is refused.

## See the ports carrying a VLAN

Click the ports button on a VLAN's row (**Ports carrying it**). The list shows each piece of equipment and port, and whether the port carries the VLAN **Untagged**, as the **Native** VLAN of a trunk, or **Tagged**. Trunks set to tag every VLAN appear here as **Tagged (all VLANs)**.

A port's VLANs are set on its equipment's port map (see [Switch ports](switch-ports.md)).

## Edit or delete a VLAN

Use the edit and delete buttons on the VLAN's row. Deleting a VLAN keeps the subnets on it where they were, without a VLAN. The activity log keeps its history.

## Notes

> **Note:** The same VLAN number can be used at different locations. Within one location, each number is used once. A VLAN at every location uses its number alone: no other VLAN can share it.

<!-- cloud -->
> **Note:** If you manage clients, each client has its own VLANs, and **Add VLAN** appears only while you work in one client.
<!-- /cloud -->

## Troubleshooting

**"That VLAN number is already used at one of these locations."**
Another VLAN at one of the same locations, or at every location, has that number. Edit the existing one, or choose different locations.

**"10.0.5.0/24 on this VLAN is already recorded at one of these locations, as Office LAN."**
A subnet on the VLAN would move to a location where the same network is already recorded. Change or move that subnet first.

**"No port records this VLAN yet."**
Open a switch's port map and set the VLAN on its ports.
