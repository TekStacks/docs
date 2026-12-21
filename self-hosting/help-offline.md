---
title: Help offline
---

TekStacks Community does not include these guides. They are published at https://docs.tekstacks.org, and their source is a public repository you can clone and run on your own computer or server, for reading with no internet connection or for a copy on your own network.

## What you need

- Git.
- Node.js, the major version named in the repository's `.nvmrc` file. With [nvm](https://github.com/nvm-sh/nvm), `nvm install` and `nvm use` in the repository pick it.

## Get the guides

Clone the repository and install what it builds with:

```sh
git clone https://github.com/TekStacks/docs.git tekstacks-docs
cd tekstacks-docs
nvm use
npm ci
```

`npm ci` is the only step that needs the internet. After it, previewing and building work offline.

## Read them in a live preview

```sh
npm run dev
```

It prints the address to open, `http://localhost:5173/help/`. The preview follows changes to the pages as you save them. Stop it with Ctrl+C.

## Build a copy to serve

```sh
HELP_BASE=/ npm run build
```

It builds the site into `.vitepress/dist` as plain files, served at `/`. Leave out `HELP_BASE=/` to serve it under `/help/`, or set another path that starts and ends with `/`, such as `HELP_BASE=/docs/`.

The pages need a web server: opened straight from the disk, their links and styles do not load. Any static file server works. To try the build on your own computer with Python:

```sh
python3 -m http.server 8080 --directory .vitepress/dist
```

Then open `http://localhost:8080/`.

To serve it on your network, point a web server's document root at `.vitepress/dist`. The repository's `README.md` shows how to keep that copy up to date with `bin/update` from cron.

## Get newer guides

```sh
git pull
npm ci
```

Then build again, or restart the preview.
