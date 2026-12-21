# TekStacks Help

The guides for [TekStacks](https://github.com/tekstacks/tekstacks), IT asset management for one company on a server
you control, published at https://docs.tekstacks.org.

## Preview and build

With the Node version in `.nvmrc` (`nvm use`):

```sh
npm install
npm run dev      # a live preview
npm run build    # the site, in .vitepress/dist, served under /help/
```

`HELP_BASE` sets the path the site is served under: `HELP_BASE=/ npm run build` for a site of its own.

[Help offline](self-hosting/help-offline.md) walks through it from a fresh clone, including serving the build.

## Host your own copy

Clone this repository on the web server, install the Node version in `.nvmrc` with nvm, and point the site's document
root at `.vitepress/dist`. Then run `bin/update` from cron, every few minutes:

```cron
*/5 * * * * /path/to/docs/bin/update
```

It rebuilds the site when `main` has moved and prints one line when it did, so cron mails only on a change or a
failure. A failed build leaves the site as it was. It serves the site at `/`; set `HELP_BASE` in the cron line for
another path.

The site's Changelog page is made from `CHANGELOG.md` on the TekStacks repository's `main`, which `bin/update` fetches
from the same host as this clone's origin; set `HELP_CORE_REPO` to fetch it from elsewhere. A new release rebuilds the
site too. `HELP_CHANGELOG=/path/to/CHANGELOG.md npm run build` adds the page to a build by hand.

## Contributing

Fixes and new guides are welcome by pull request. Each section is a folder with one page per task, and the sidebar
lists a folder's pages by their title. `AGENTS.md` has the conventions for writing a page.
