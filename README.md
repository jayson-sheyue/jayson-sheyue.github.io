# MoonSage's Wonder House · Independent objects, editorially presented

[English](./README.md) | [日本語](./README.ja.md) | [中文](./README.zh-CN.md)

[Visit Wonder House](https://jayson-sheyue.github.io/?lang=en)

A personal collection of open-source software and playful experiments, presented as a fashion and art magazine. The magazine direction became the site's default on 2026-12-07: a large **WONDER HOUSE.** masthead, off-white and charcoal surfaces, cobalt structure, restrained acid-lime markers, serif headlines and generous space.

## The current site

- A manually selected cover, selected works, category index and studio notes. Two gallery columns on desktop become one on phones.
- OS-aware installer actions, platform filters, search, category expansion and direct links to browser editions / source where available.
- A two-tab detail drawer: **Guide & images** and **Downloads & source**, with an image lightbox.
- English, Japanese and Chinese interfaces, with light/dark themes. Language selection follows URL `lang` → saved preference → browser language → Chinese fallback. Light is the initial theme; choices persist in `localStorage`.
- Static HTML, CSS and native ES Modules, with no frontend build step. Products are registered in code; the public site has no admin or Module Sandbox interface.

## Visual contract

[styles/editorial.css](./styles/editorial.css) owns the current visual design and must load **after** [styles/main.css](./styles/main.css), the compatibility base. Preserve that order when editing [index.html](./index.html).

| Role | Light | Dark |
| --- | --- | --- |
| Canvas | `#F3F2EE` | `#181B19` |
| Text | `#171817` | `#F1F2EA` |
| Structural cobalt | `#2548D8` | `#2548D8` |
| Highlight lime | `#D6F36A` | `#D6F36A` |

Use flat surfaces, fine rules, clear action hierarchy and readable contrast. The old parchment, watercolor, sketch borders and easel treatments are retired. Do not copy their base-CSS decoration back into new components or restore automatic cover rotation. Existing product images may retain historical frames until that product's media is explicitly updated.

## Files and product updates

| File / directory | Purpose |
| --- | --- |
| `index.html`, `scripts/app.js` | Page structure, cover, filters, drawer and lightbox |
| `catalog/i18n.js` | Global `en` / `ja` / `zh` copy |
| `catalog/modules.js` | `INITIAL_MODULES`, categories and product records |
| `styles/editorial.css` | Current magazine visual layer, after the base CSS |
| `assets/showcase/` | Product galleries, normally 2400 × 1500 PNG (16:10) |
| `assets/editorial/` | Clean cover screenshots |

To add a product, edit `INITIAL_MODULES` in [catalog/modules.js](./catalog/modules.js). Set a unique `id`, an existing `category`, `span: 'standard'`, platform/download records and localized `i18n`. Use `pinned` / `pinnedRank` when appropriate. Gallery entries use the following shape:

```js
mediaGallery: [{
  type: 'image',
  src: {
    en: './assets/showcase/mytool-slide1-en.png',
    ja: './assets/showcase/mytool-slide1-ja.png',
    zh: './assets/showcase/mytool-slide1-zh.png',
  },
  label: { en: 'Main view', ja: 'メイン画面', zh: '主界面' },
}],
```

Capture real interfaces in the matching language. Use flat neutral mats, preserve the entire screenshot without stretching or clipping, and render captions in HTML. The maintainer skill's `frame_showcase_plate.py` provides this editorial default and supports one or two screenshots. Leaflight's new main captures use its **Rose** theme; other products keep their own interface colors. Keep product descriptions accurate about capabilities, platforms, local storage and external requests.

## Preview and publication

From the site directory:

```bash
python3 -m http.server 4173 --bind 127.0.0.1
node --check catalog/modules.js
node --check catalog/i18n.js
node --check scripts/app.js
```

Preview [English](http://localhost:4173/?lang=en), [日本語](http://localhost:4173/?lang=ja) and [中文](http://localhost:4173/?lang=zh). For visual changes, inspect desktop and phone layouts in both themes, image loading, keyboard focus, contrast, filters/search, category expansion, drawer, lightbox and download menus. Keep the masthead within the narrow viewport and honor reduced motion.

Publish only the version and scope explicitly approved after local review. Work from an isolated copy of the current site repository and apply only approved files / fields; preserve unrelated drafts. Content, image or documentation updates do not implicitly authorize installer synchronization or other product changes. If links must stay unchanged, compare all installer and version fields to the remote base. The legacy full-mirror publishing script also synchronizes releases, so it is unsuitable for such scoped updates.

After pushing, confirm GitHub Pages built the target commit and that changed public files match the approved payload. HTTP 200 alone does not prove the new version is deployed.
