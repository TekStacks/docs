---
title: Locations
---

Locations are where equipment lives and where people work: offices, closets, a warehouse, or Remote. Each location has its own page with its address, phones and branch manager, and the people and equipment there.

## Overview

Equipment and employees each pick a location, and **Check in** asks where equipment is going back to. The Locations list shows each location's city, how much **Equipment** it holds and how many **People** work there. **View on map** on a row opens the location's address on a map.

Click a location to open its page:

- **Image**: one picture of the location across the top, such as the front of the building, so someone visiting for the first time knows it when they see it. It also shows in the Locations list and in the location's popup on the street map.
- **Address**: the street address, with **Open in a map**<!-- community --> once a [map service](../self-hosting/index.md) is chosen<!-- /community -->, and every phone and fax number, each under its label. Click a phone number to call it. TekStacks looks up where the address is when you save it, to place the location on the [Circuit map](../network/circuit-map.md)'s street map.
- **Branch manager**: the employee who runs it, with their phone, mobile and email. Shown to anyone who can see employees.
- **Details**: its custom fields (see [Custom fields](custom-fields.md)) and notes.
- **People**: current employees who work there, with their job title and department.
- **Equipment**: equipment kept there and who holds it.
- A **Network** panel listing the location's subnets (and which one is a circuit's IP block), VLANs and circuits, with a count of racks, its **Rooms and racks**, and a diagram drawn from them. See [Locations and rooms](../network/locations-and-rooms.md).
- Documentation pages and changes that mention it.

<!-- screenshot: a location page with its People and Equipment panels -->

## Requirements

- **Role:** **Manage statuses, locations, departments, vendors and custom fields** to add and change locations. By default Admin, Manager and Technician have it. Anyone who can see equipment or employees can open a location's page.

## Steps

### Add a location

1. Open **Configure**, then **Locations**.
2. Click **Add location**.
3. Type the name, and anything else you know: the **Address** (street, **Address line 2**, **City**, **State or region**, **Postal code** and **Country**), the **Map position**, the **Phone and fax numbers**, the **Branch manager**, **Notes**, and any custom fields for locations.
4. Save.

You can also add one by name from the **Location** drop down on the equipment form, and fill in the rest later.

### Place a location on the map by hand

TekStacks finds a location on the street map from its address. When it cannot, such as for a tower site, a new building or a rural address, enter where it is yourself:

1. Find the place on any map and copy its latitude and longitude, for example `40.6936, -89.589`.
2. On the location's page, click **Edit**.
3. Under **Map position**, type the **Latitude** (-90 to 90) and the **Longitude** (-180 to 180). Give both; up to 7 decimal places are kept.
4. Save.

Coordinates you enter are kept: changing the address later does not move the location, and the address lookup never replaces them. To go back to placing it by its address, clear both fields and save; TekStacks looks the address up again.

### Add phone and fax numbers

A location can have any number of phone and fax numbers, such as a main line, a toll free number, a back office fax and a member support fax. Under **Phone and fax numbers**, click **Add number** for each one, type a **Label** (pick **Main**, **Direct**, **Toll free** or **Fax**, or type your own), the **Number**, and choose **Phone** or **Fax**. Drag numbers to put them in order. A location holds up to 20 numbers.

<!-- cloud -->
An [AI assistant](../company/ai-assistants.md) and the API take the whole list at once: what they send replaces the numbers already there, so they read the location first and send back every number to keep.
<!-- /cloud -->
<!-- community -->
The API takes the whole list at once: what it sends replaces the numbers already there, so read the location first and send back every number to keep.
<!-- /community -->

### Add an image of the location

Each location has one image, not an album. A new image replaces the one before, and **Remove** takes it off.

- **On a computer**, click **Upload** to pick a picture you already have, or **Use your phone** and scan the QR code to take it with your phone. TekStacks never uses a computer's own camera.
- **On a phone or tablet**, click **Take photo** to use its camera.

The image is cropped to fit the wide strip across the top of the page, from its middle unless you choose otherwise. After you add an image, or later with **Adjust**, click the part of it that must stay in view, such as the building's sign, or drag the image, then click **Save focus**. The page crops around that point on every screen. Clicking the image still opens the whole picture. A new image starts from its middle again.

The photo is turned the right way up and its location and camera details are removed when it is saved. It is kept with your files, so it counts toward your storage. Adding, adjusting or removing an image needs **Upload, edit, share and delete files**; seeing it needs **See and download files**.

<!-- cloud -->
An [AI assistant](../company/ai-assistants.md) can set the images for you: ask it to read a web page that shows your locations, such as your company's locations page, and it passes each picture's address to TekStacks, which fetches the picture itself.

<!-- /cloud -->
### Name a branch manager

The branch manager is one of the employees at this <!-- cloud -->client<!-- /cloud --><!-- community -->location<!-- /community -->. Pick them from **Branch manager**.

If they are not in TekStacks yet, click the **+** next to **Branch manager**, fill in their name, email and phones, and choose whether to start onboarding. They are added as an employee with the job title **Branch Manager** at this location, and set as its manager. Adding someone needs **Add, edit, import and mark employees as left**; naming a manager needs **See employees**.

### Edit or archive a location

Click **Edit** on the location's page, or the edit icon on its row in **Configure**, **Locations**. Click **Archive** on the location's page, or the archive icon on its row, to archive it. An archived location stops being offered; whatever already uses it keeps it. Use the **Archived** filter to see archived ones, and click **Restore** on the page or the row to bring one back.

## Notes

<!-- cloud -->
> **Note:** If you manage clients, each client has its own locations. Add a location while working in that client; **Add location** is hidden in the all clients view.
<!-- /cloud -->

> **Note:** Locations are never deleted, so equipment and history that name one keep its name.

## Troubleshooting

**A location is listed under Not placed on the street map.**
Its address is missing or could not be found. Correct the address, or enter its latitude and longitude (see [Place a location on the map by hand](#place-a-location-on-the-map-by-hand)).

**"That is already on the list."**
A location with that name exists. Check the **Archived** filter if you cannot see it, and restore it.
