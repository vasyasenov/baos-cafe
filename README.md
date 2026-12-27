# bao's cafe, website draft

Not the official website. German pages are in the root, English pages in `en/`.

- `content.json`: menu, prices, allergens, opening hours
- `node build.mjs`: builds all pages from it
- `edit.html`: change the menu and hours in the browser. In this draft changes stay in that browser
- `node --test`: checks prices, translations, opening hours and links
- the site sets no cookies, fonts are local, Google Maps loads only after a click
- for launch: set `DRAFT` to `false` in `build.mjs`, this removes `noindex`
