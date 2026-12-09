---
title: Importing the device library
---

TekStacks Community starts with no device library: the equipment form, the API and racks know only the device models your company adds. One command imports the public device library, about 12,000 device models with their rack faceplates. After the import, every model in it shows on the equipment form, in the API and in racks, alongside the models you added yourself.

TekStacks ships none of the library. The command downloads a pinned release of it from GitHub onto your server and loads it from there.

## Import it

With the Docker compose stack, from the TekStacks folder (see [Run a command](docker-compose.md#run-a-command)):

```sh
docker compose exec app artisan catalog:import-library
```

On bare metal, from the TekStacks folder, as the user who owns it:

```sh
php artisan catalog:import-library
```

The download is roughly 1 GB, almost all of it the faceplate images, so the first run takes a while. The library is kept in `storage/app/devicetype-library`, in the data root's `storage` folder with Docker, and the server needs room for it there.

When it finishes, the command says how many device models it created, updated and left unchanged, how many makes it added, and how many faceplate images it stored. Running it again is safe: it updates what changed and leaves the rest.

## Options

| Option | What it does |
| --- | --- |
| `--dry-run` | Downloads the library and counts what the import would create and update, without adding or changing any device model. |
| `--no-images` | Leaves out the faceplate images. The download is the same size, but the images are not unpacked or stored, so the library takes far less disk space. Racks show each piece of equipment's name instead of its picture. |
| A path | `catalog:import-library /path/to/devicetype-library` imports a copy of the library you already have, such as a checkout of its `devicetype-library` repository on GitHub, and downloads nothing. |

The options combine, so `catalog:import-library --dry-run --no-images` shows what the models alone would add.

## Your own device models

Device models your company added keep showing as before, and only to your company. The import adds the library's models beside them. A make your company added that the library also has becomes the built-in make, and your equipment moves over to it.
