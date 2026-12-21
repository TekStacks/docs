# TekStacks Help

The guides for TekStacks, built with VitePress and published at https://docs.tekstacks.org. The TekStacks repository
still holds this one as a submodule at `docs-site/`.

## Layout

- Each section is a folder with an `index.md` and one page per task. The sidebar lists a folder's pages by their
  `title`, so a new page needs no config change. A new section goes in the section list in `.vitepress/config.mts`.
- `self-hosting/` is for people who run TekStacks themselves; `developers/` is for package developers and stays last.
- Images go in `public/images/` and are linked as `/images/...`.
- `.vitepress/help.mjs` assembles the edition's pages and runs VitePress; `.vitepress/edition.mjs` handles the
  edition markers.
- The Changelog page is made at build time from the TekStacks `CHANGELOG.md` (`.vitepress/changelog.mjs`), Community
  only. It is never written here.

## Editions

The same pages build two editions. Text between `<!-- cloud -->` and `<!-- /cloud -->` is only in TekStacks Cloud's
build, and text between `<!-- community -->` and `<!-- /community -->` is only in the self-hosted build. A marker on a
line of its own takes the whole line with it. Markers do not nest. Pages only Cloud has are not kept here.

## Writing

- Say what the feature does and how to use it, in the words a person sees on the screen. Cover the data a person
  tracks, not the interface around it.
- Never name the plan a feature is on.
- American spelling. No emoji, and no em dash, en dash or double hyphen: use a comma, a colon, parentheses or two
  sentences.
- Commits are small, one change each, with a one line subject.

## Building

`npm install`, then `npm run dev` to preview and `npm run build` to build into `.vitepress/dist`. The build fails on a
dead link.
