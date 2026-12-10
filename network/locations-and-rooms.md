---
title: Locations and rooms
---

A location is an office, warehouse or other place your equipment and people are. Its page shows its network at a glance, and rooms let you record the server rooms and closets that hold your racks.

## Overview

A **location** is any place equipment lives or people work. Locations are the same list you use for equipment and employees (see [Locations](../assets/locations.md)). Each location has its own page with:

- **People**: the employees who work there.
- **Equipment**: the equipment kept there and who holds it.
- its address, phones, branch manager and details (see [Locations](../assets/locations.md));
- **Network**: its subnets, VLANs and circuits, its rooms and racks, and a diagram.

A **room** sits inside a location: a server room, an MDF, a closet. Rooms are optional. A rack can belong to a room, or straight to a location with no room.

<!-- screenshot: a location page with its Network section, rooms and racks list and the diagram -->

## Requirements

- **Role:** to see the Network section, **See racks, circuits, subnets and virtual machines** (every built in role by default). To add or change rooms, **Add, edit and delete racks, circuits, subnets and virtual machines** (Admin, Manager and Technician by default).

## The Network section of a location

The section's header links to the location's subnets, VLANs, circuits and racks. Each link opens that list filtered to the location. Below it are the location's **Subnets**, counting those on a VLAN there and those at every location, with a circuit's IP block marked as one; its **VLANs**, each with the other locations it reaches or **Every location**; and the **Circuits** with an end there, with their speed and status.

Below it, **Rooms and racks** lists each room with its number of racks, and any rack at the location with no room.

### The location diagram

TekStacks draws a diagram of the location from your records each time you open the page: the circuits with an end at the location (disconnected ones are left out), the equipment kept there whose type is a firewall, router, switch, wireless access point, server, storage, UPS, console server or network device, and the connections between them. Nothing needs drawing by hand.

To reuse the diagram in a documentation page, click **Copy as Mermaid** and paste it into a `mermaid` block (see [Markdown and diagrams](../documentation/markdown-and-diagrams.md)).

## Add a room

1. Open the location's page.
2. In the **Network** section, under **Rooms and racks**, click **Add room**.
3. Enter a **Name**, such as Server room, MDF or Closet 2. **Floor** and **Notes** are optional; notes are a good place for where the key is or the door code.
4. Save. The room's page opens.

You can also create a room while editing a piece of equipment: choose its **Location**, then type a new name in **Room**.

## The room page

A room's page shows:

- **Racks**: every rack in the room drawn side by side. Click a rack's name to open it.
- **Power**: the room's power circuits and what each one feeds (see [Power](power.md)).
- **Equipment in this room**: equipment whose **Room** is set to this room on its page.
- **Network circuits at** the location: circuits with an end at the room's location.

From the room page you can click **Add rack** to add a rack already set to this room (see [Racks](racks.md)), **Edit** the room, or **Delete** it.

## Notes

> **Note:** Deleting a room keeps its racks. They stay at the same location, without a room.

<!-- cloud -->
> **Note:** If you manage clients, each client has its own locations and rooms. The pages show the client you are working in (see [The client switcher](../msp/client-switcher.md)).
<!-- /cloud -->

## Troubleshooting

**The location page has no Network section.**
Your role cannot see network records. Ask an Admin.

**The diagram says "Nothing to draw yet."**
No circuit has an end at this location, and no equipment of a network type (such as Switch, Firewall or Router) is kept there. Set the location on that equipment, check its **Type**, or add a circuit with an end at this location.

**The Room field is grayed out on the equipment form.**
Choose a **Location** first. Rooms belong to a location.
