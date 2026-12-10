---
title: Subnets and IP addresses
---

Record each subnet with its gateway, DNS and DHCP pool, tie each address to the equipment that holds it, and see how full the subnet is and its next free addresses.

## Overview

The **Subnets** page lists each subnet with its network and name, **VLAN**, **Type**, **Locations** (or **Every location**), **Gateway**, and how many addresses are **Recorded** (with the percentage full). Filter by **Location** (subnets at every location are included), **Public or private** or **VLAN**. IPv4 and IPv6 both work.

**Type** is **Private** when the whole network sits inside a private or reserved range: 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16, 100.64.0.0/10 (carrier grade NAT), 169.254.0.0/16 (link local), and for IPv6 fc00::/7 (unique local) and fe80::/10 (link local). Every other subnet is **Public**, such as a provider's static block. TekStacks works it out from the network, so it changes when you edit the network.

A subnet's page shows:

- **Public** or **Private**, under its name.
- **Settings**: gateway, DNS servers, DHCP pool and the usable addresses.
- **Recorded**: how many addresses are recorded, with a bar that turns yellow and then red as the subnet fills.
- **Next free**: the lowest free addresses, leaving out the gateway and the DHCP pool.
- **Subnets inside**, for a larger network, with the **Free** blocks between them.
- **Named ranges**, such as printers or phones, each with its own fill and next free address.
- The addresses recorded in the subnet.

<!-- screenshot: a subnet page with Settings, Recorded, Next free and the address list -->

## Requirements

- **Role:** to see subnets and addresses, **See racks, circuits, subnets and virtual machines** (every built in role by default). To add, edit and delete them, **Add, edit and delete racks, circuits, subnets and virtual machines** (Admin, Manager and Technician by default).

## Step 1: Add a subnet

1. Open **Infrastructure**, then **Subnets**, and click **Add subnet**.
2. Enter the **Network** in CIDR form, such as 10.0.5.0/24, and a **Name**, such as Office LAN.
3. Optionally choose a **VLAN**, or without one its **Locations**, and enter the **Gateway**, **DNS servers**, **DHCP pool from** and **DHCP pool to**, and a **Description**.
4. Save. The subnet's page opens.

A subnet on a VLAN is where its VLAN is: it takes the VLAN's locations, and the **Locations** field is hidden while a VLAN is chosen. A subnet without a VLAN picks one or more locations, or none for every location.

A provider's static block is a subnet too. Choose it as a circuit's **IP block** on the circuit (see [Circuits](circuits.md)) and the subnet's page names the circuit.

## Step 2: Record addresses

1. On the subnet's page, click **Add address**. The next free address is filled in. Or click any address under **Next free** to record that one.
2. Choose the **Kind**: **Static**, **Reserved** or **DHCP reservation**.
3. Choose the **Equipment** that holds it, or the virtual machine under **Or virtual machine**, or describe it in **Or what holds it** (such as Printer in reception).
4. Add a **Hostname** and **Note** if you like, and save.

The equipment's page lists its addresses in its **Network** section, and a virtual machine's page under **Addresses**, each linking back to the subnet. See [Clusters and virtual machines](virtual-machines.md).

## Subnets inside a subnet

Record a large network, such as 10.0.0.0/16, and the smaller subnets inside it, and the large one's page lists them under **Subnets inside** with the **Free** blocks still unused between them.

1. On the larger subnet's page, click **Add subnet inside**. Or click a free block to start a subnet with that range.
2. Fill in the form as in Step 1 and save.

Each smaller subnet's page links back to the one it sits in.

## Named ranges

A named range is a run of addresses inside a subnet, such as printers from .50 to .99.

1. On the subnet's page, in **Named ranges**, click **Add range**.
2. Enter a **Name**, the **From** and **To** addresses, and an optional **Note**.
3. Save.

Each range shows how many of its addresses are recorded and its next free one (click it to record it), or **Full**. Deleting a range removes only the name; the addresses in it stay.

## Notes

> **Note:** Deleting a subnet deletes the addresses recorded in it. The activity log keeps the history.

> **Note:** Deleting an address makes it free in the subnet again.

<!-- cloud -->
> **Note:** If you manage clients, each client has its own subnets, and **Add subnet** appears only while you work in one client.
<!-- /cloud -->

## Troubleshooting

**"10.0.5.0/24 is already recorded at one of these locations, as Office LAN."**
The same network is already recorded at one of the same locations, or at every location. Open the existing subnet, or choose different locations.

**"A subnet on a VLAN is where its VLAN is."**
A subnet on a VLAN takes the VLAN's locations. Leave its locations empty, or change the VLAN's.

**"The gateway has to be inside 10.0.5.0/24."**
The gateway, DHCP pool and addresses must all fall within the subnet's network.

**"The pool has to end after it starts."**
The **DHCP pool to** address must be higher than **DHCP pool from**.

**"No free address outside the DHCP pool."**
Every address outside the pool and the gateway is recorded. Shrink the pool, or use a larger subnet.

**"That address is already recorded."**
Each address is recorded once per subnet. Edit the existing entry.
