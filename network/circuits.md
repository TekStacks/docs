---
title: Circuits
---

Record each internet line, MPLS link, point to point, dark fiber run and cellular line: who provides it, both ends, what it lands on, what it publishes to the internet, and who to call when it is down.

## Overview

The **Circuits** page lists each circuit with its **Provider** and circuit ID, its kind and speed, **From and to**, its **Status** and **Monthly** cost. Active circuits come first. Filter by **Status**, **Kind** or **Location**.

A circuit's page shows:

- its **Ends**: each location and the equipment it lands on;
- its **Provider** details: circuit ID and any **Secondary circuit ID**, support phone, the provider's account number and **Billing account number**, your **Internal account number** (such as a cost center or GL account), monthly cost and install date; a cellular circuit shows its **Line**, **IMEI** and **SIM** instead of a circuit ID;
- its **IP block**: the subnet holding its public addresses, with the gateway and each address recorded in it with the equipment it is on, such as the firewall's WAN address;
- the provider's **Support** and **Billing** contacts, from the vendor (see [Vendors](../assets/vendors.md));
- its **Published services**: what each public address fronts, such as the firewall itself, a server reached through NAT or a VPN peer, with the ports;
- the circuit it **reaches the internet through**, for a location with no internet of its own, or the locations that reach the internet through it.

Circuits also appear on the equipment they land on (**Circuits landing here**), published services on the equipment they reach (**Published to the internet**), on their locations' pages, in the location diagram (see [Locations and rooms](locations-and-rooms.md)), and on the [Circuit map](circuit-map.md), which draws them all. A port can connect straight to a circuit (see [Cables and patch panels](cables-and-patch-panels.md)).

<!-- screenshot: a circuit page with its A and Z ends and the Provider panel -->

## Requirements

- **Role:** to see circuits, **See racks, circuits, subnets and virtual machines** (every built in role by default). To add, edit and delete them, **Add, edit and delete racks, circuits, subnets and virtual machines** (Admin, Manager and Technician by default).

## Add a circuit

The provider comes from your vendors, so add it under [Vendors](../assets/vendors.md) first if it is not there.

1. Open **Infrastructure**, then **Circuits**, and click **Add circuit**.
2. Choose the **Provider**, the **Kind** (**Internet**, **MPLS**, **Point to point**, **Dark fiber**, **Cellular** or **Other**) and the **Status** (**Active**, **Planned** or **Disconnected**).
3. Enter the provider's **Circuit ID**, any **Secondary circuit ID** (some providers give a second reference, such as a Local ID), the **Speed** (such as 1 Gbps / 1 Gbps) and the **Installed** date if you know them. For a cellular circuit, enter its **Line**, **IMEI** and **SIM** instead.
4. Under **A end**, choose the **Location** and the **Equipment** it lands on, such as a firewall, router or switch.
5. Under **Z end**, do the same. For an internet or cellular circuit, leave the location empty and the Z end shows the provider's name.
6. Optionally choose its **IP block** and **Internet through** (the circuit a location reaches the internet over, such as a location on another location's fiber), enter the **Support phone** (empty uses the provider's Support contact), the provider's **Account number** and **Billing account number** (when the provider bills several circuits under one account), your **Internal account number**, the **Monthly cost** and **Notes**.
7. Save.

### Record its IP block

A provider's static block is a subnet: add it under **Infrastructure**, **Subnets** (for example 203.0.113.8/29 with the provider's gateway), and record the addresses in it, such as the one on your firewall, with the equipment each is on. Then edit the circuit and choose that subnet as its **IP block**. The subnet's page then names its circuit. A subnet is the IP block of one circuit at most.

### Record what it publishes

On the circuit's page, under **Published services**, click **Add service** for each address the circuit publishes:

1. Enter the **Name** of the host or service, such as ADFS or the firewall.
2. Choose its **Kind**: **NAT** for an external address forwarded to an internal one, **Direct** for an address on the firewall or router itself, **VPN** for a VPN peer, or **Gateway**.
3. Enter the **External address**. When the circuit has an IP block, the address must be in it. A cellular circuit with a changing address can leave it empty.
4. Enter the **Internal address** it reaches. It can be any address or host name, including a partner's VPN address in a network you do not track.
5. Enter the **Ports** as you would write them, such as TCP 80, 443 or IP 50, UDP 500, 4500, and choose the **Equipment** when the internal host is tracked.
6. Save.

The pencil and trash icons on each row edit or remove it.

## Notes

> **Note:** Delete a circuit only if it was never real. Set a canceled circuit to **Disconnected** instead, so its history stays useful. The activity log keeps the history either way.

<!-- cloud -->
> **Note:** If you manage clients, each client has its own circuits, and **Add circuit** appears only while you work in one client.
<!-- /cloud -->

## Troubleshooting

**The provider I need is not in the list.**
Providers come from your vendors. Add it under **Configure**, **Vendors**, then add the circuit.

**The circuit does not show in the location diagram.**
Disconnected circuits are left out of the diagram. Check its **Status**, and that one of its ends is at that location.
