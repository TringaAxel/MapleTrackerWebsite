# Maple Tracker website

The site at [mapletracker.ca](https://mapletracker.ca), in English and French.

## How it is put together

- `index.html`, `privacy-policy.html` and `terms-of-service.html` are the pages, written in English. Each element that has words names its key with `data-i18n`.
- `i18n.js` holds the words for those keys in English and French.
- `node tools/build-site.mjs` builds the published site in `_site/`: each page in English at the root and in French under `fr/`, with the words written into the HTML. It also writes the tags search engines and assistants read (canonical and alternate links, sharing tags, structured data), `sitemap.xml`, `robots.txt` and `llms.txt`.
- A push to `main` runs the checks, builds the site and publishes `_site/` (`.github/workflows/static.yml`).

Opening `index.html` directly shows the English page without its language switch. To see the site as published:

```sh
node tools/build-site.mjs
python3 -m http.server 8000 --directory _site
```

`DESIGN.md` sets out the look of the site (palette, type, the two themes, motion) and why each choice was made.

## Checks

```sh
node tools/check-site.mjs       # the pages and the words agree
node tools/check-analytics.mjs  # the pages, analytics.js and analytics-events.json agree
node tools/check-build.mjs      # the built site is complete in both languages
```

## Links from the apps and the stores

`?lang=fr` and `?lang=en` on any page still open that page in the language asked for, as the apps and store listings link that way.

## Claude Code

`.claude/settings.json` turns on the [antislop](https://github.com/miqdadbadjuber/anti-slop) plugin for anyone who opens this repository in Claude Code: rules against generic design, copy and code comments, and a WCAG contrast checker. It is pinned to the commit that was reviewed (`aff9f88`, version 4.1.0), so a new release only arrives when that `ref` is changed here.
