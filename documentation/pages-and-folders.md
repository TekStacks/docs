---
title: Pages and folders
---

Write down how things are set up once: firewall and switch notes, how the offices connect, the steps for a new hire.
Group pages in folders, pin the ones everyone needs, and search every page by any word in it.

## Overview

**Documentation** has two parts: the tree, and the page, folder or search results you have open beside it.

The tree lists, from the top:

- **Pinned**: the pages your team refers to most, in the order you set.
- **Folders**, A to Z. A folder groups pages and other folders, and can be empty while you set up the structure.
- **Pages** at the top level, A to Z.

Inside a folder, its folders come first, then its pages, each A to Z. A page can still have pages under it, as a
section with its own overview: a "Network" page can hold "Firewall" and "Switches". A page and the pages under it are
always in the same folder. The tree opens the folders above the page you are reading and marks it, and remembers which
folders you opened in that browser.

Opening a folder lists what is in it. A page's breadcrumb starts with its folders, then the pages above it.

Each page shows when it was last updated and by whom, a link to its **Revisions**, and an **Archived** badge if it is
archived. Every save is kept (see [Revisions and restore](revisions-and-restore.md)).

<!-- cloud -->
With clients turned on, each client has its own documentation, with its own folders. Pages and folders belong to the
client you are working in. With **All clients** chosen in the switcher, the tree is grouped by client.
<!-- /cloud -->

<!-- screenshot: Documentation with the tree of pinned pages, folders and pages beside an open page -->

## Requirements

- **Role:** **Read documentation** to read pages, browse folders and search (every built in role by default).
  **Write, archive and restore documentation** to write, move, pin and archive pages and to create, rename, move and
  remove folders (Admin, Manager and Technician by default).

## Steps

### Write a page

1. In the sidebar, open **Documentation**, then **Documentation**.
2. Click **New page**. To start the page in a folder, open the folder and click **New page here** instead: **Folder**
   is already filled in.
3. Optionally pick a starting point under **Start from**: **Firewall**, **Switch**, **Location**, **Server** or
   **Procedure**. Each fills the page with headings to complete. Leave it on **A blank page** to start empty.
4. Enter a **Title**.
5. Under **Folder**, pick the folder the page goes in, or leave **Top level**.
6. Under **Under**, pick the page this one belongs to, or leave **Top level**. A page under another page is in that
   page's folder, so **Folder** follows it.
7. Write the page. Headings, lists, tables and checklists look as they will on the page while you type. Type `/` for
   a menu of blocks, `[[` to link a record, and drop or paste images straight in (see
   [Markdown and diagrams](markdown-and-diagrams.md)).
8. Click **Preview** to see the page as it will show, and **Close preview** to keep writing.
9. Click **Save**.

### Add a page inside another page

1. Open the page that should hold the new one.
2. Click **New page here**. **Under** is already filled in.
3. Write the page and click **Save**.

### Create a folder

1. Open **Documentation**.
2. Click **New folder**.
3. Enter a **Name**. Under **Inside**, pick the folder it goes in, or leave **Top level**.
4. Click **Create**.

Or open a folder and click **New folder** there to create one inside it.

Two folders at the same level cannot share a name, whatever the capitals. A folder name cannot contain `/`.

### Rename a folder

1. Open the folder and click **Rename**.
2. Enter the new name and click **Rename**.

The pages inside follow on their own; none of them is edited.

### Move a page or a folder

1. Open the page or the folder and click **Move**. In a folder, each page also has a **Move** button on its row.
2. Under **Move to**, pick a folder, or leave **Top level**.
3. Click **Move**.

A page moves with every page under it. A folder moves with everything inside it. A page under another page has no
**Move** of its own: move the page it is under.

You can also change a page's folder under **Folder** when you edit it.

### Remove a folder

1. Open the folder and click **Remove**.
2. Confirm with **Remove**.

Only an empty folder can be removed: no folders and no pages, archived pages included. Move or archive what is in it
first. A removed folder is gone; nothing links to a folder, so nothing breaks.

### Pin a page

1. Open the page and click **Pin**. In a folder, each page also has a **Pin** button on its row.

The page shows in **Pinned** at the top of the tree for everyone in the company,<!-- cloud --> or in that client with clients turned
on,<!-- /cloud --> and stays listed in its own folder too. Any page can be pinned, including a page under another page.

To set the order, edit a pinned page and change **Pinned order**: lower numbers come first, and pages with the same
number go A to Z. **Pinned order** shows only while **Pinned** is on. To take a page out, open it and click **Unpin**.

### Search the documentation

1. Type in the search box above the tree and press **Enter**.
2. Optionally tick **Include archived** to search archived pages too. They are marked **Archived** in the results.
3. Inside a folder, optionally tick **This folder** to search only that folder and the folders inside it.

Every word you type has to appear in the page's title or text, in any order, so adding words narrows the results.
Text in code blocks counts, so a page is found by a command it contains, and short words such as `C:` or `IP` work.

Pages whose title is exactly what you typed come first, then pages with every word in the title, then the rest,
most recently updated first within each. Each result shows its folder and the words around the first match, with the
matches highlighted. The first 50 matches are shown; add words to narrow the search.

The search is kept in the address, so you can bookmark it or send it to someone on your team. Click **Clear search**
to go back.

### Pick up unsaved work

While you write a new page or edit one, your browser keeps what you have written every couple of seconds, so closing
the tab, losing the connection or being signed out loses nothing. It is kept only in that browser, for you, for a week,
and stays there after you sign out. Saving or clicking **Cancel** clears it.

The next time you open the same new page or the same page's editor in that browser, a banner offers your unsaved work:

- **Restore** puts it back in the editor. **Discard** throws it away.
- If someone saved the page after you started editing, your changes are not put back, so their newer text is never
  replaced. The banner says who saved it and when. Click **Compare side by side** to see your changes beside the page
  as it is saved now, with the lines that differ marked, and **Copy text** to copy yours. Copy what you want to keep
  into the editor, then click **Discard my changes**.

The browser keeps the title and the text. The folder and the pin are not part of it: restoring keeps the ones on the
form.

### Archive a page

1. Open the page and click **Archive**.
2. Confirm with **Archive**.

The page leaves the library, **Pinned** and search. Its revisions are kept. To find it again, tick **Show archived
pages** at the bottom of **Documentation**, where archived pages show struck through, or **Include archived** in a
search. Open it and click **Unarchive** to put it back. A pinned page that is unarchived goes back into **Pinned**.

## Notes

> **Note:** You can pick a different starting point under **Start from** at any time. If you have not changed the
> text, it switches straight away; if you have, TekStacks asks before replacing what you wrote.

> **Note:** Templates are only a starting point. Nothing about a page remembers which template it came from, so edit
> the headings freely.

<!-- cloud -->
> **Note:** With clients turned on and **All clients** chosen in the switcher, **New page** and **New folder** are
> hidden. Pick a client in the switcher first. See [The client switcher](../msp/client-switcher.md).
<!-- /cloud -->

> **Note:** Creating, renaming, moving and removing folders, and moving and pinning pages, are recorded in
> [Activity](../company/activity-log.md).

> **Note:** Through the [API](../company/api-tokens.md)<!-- cloud --> and [AI assistants](../company/ai-assistants.md)<!-- /cloud -->, a page
> carries its folder as a path with `/` between levels, such as `Windows Procedures/Disks`, and whether it is pinned.
> Saving a page with a folder path files it there, creating any folders on the way that do not exist yet.

<!-- cloud -->
> **Note:** With the help desk, you can publish a page to your employees' knowledge base. Folders are not part of the
> knowledge base. See [The knowledge base](../help-desk/knowledge-base.md).
<!-- /cloud -->

## Troubleshooting

**"A page cannot sit under itself or one of its own pages."**
You picked the page itself, or a page inside it, under **Under**. Pick a page outside it, or **Top level**.

**"A folder cannot move under itself or one of its own folders."**
You picked the folder itself, or a folder inside it, under **Move to**. Pick a folder outside it, or **Top level**.

**"There is already a folder named ... here."**
Another folder at that level has the same name, perhaps with different capitals. Pick another name, or put the
folder somewhere else.

**"... still holds a page (archived pages count). Move or remove what is in it first."**
Only an empty folder can be removed. Move its pages and folders out, or remove its folders first. An archived page
still counts: tick **Show archived pages** on **Documentation** to find it.

**"A folder name cannot contain "/", since the API and MCP use it to separate folders in a path."**
The API <!-- cloud -->and AI assistants write<!-- /cloud --><!-- community -->writes<!-- /community --> a folder's place as a path with `/` between levels, so a name cannot hold one. Use
another character, such as a hyphen or "and".

**"A subpage is in the folder of the page it is under. Move that page instead."**
A page under another page always follows that page. Move the page it is under, or pick **Top level** under **Under**
first.

<!-- cloud -->
**"Pick a client in the switcher first"**
You opened **New page** while working in **All clients**. Choose a client under **Working in** and try again.
<!-- /cloud -->

**I cannot see New page, New folder, Move or Pin.**
Your role does not include **Write, archive and restore documentation**. Ask an Admin.

**A page I know is there does not show in search.**
Every word has to be in it. Take a word out, and tick **Include archived** if the page may be archived. Inside a
folder, untick **This folder**.

## FAQ

**Can I delete a page?**
No. Archive it instead. Archived pages keep their revisions and can be put back.

**Does moving or pinning a page create a new version?**
No. A version is kept when the title or text changes. Moving a page, pinning it or changing its pinned order does not
add one.

**Can a page be in more than one folder?**
No. A page is in one folder, or at the top level. Pin it if it should be easy to reach from anywhere, or link to it
from other pages with `[[its title]]`.
