# Wanderlust — A Field Journal

A traveler's photo gallery that catalogues destinations by *traveler archetype*
instead of plain categories — Thalassophile (sea), Oreophile (mountain),
Dendrophile (forest), Urbanophile (city). Built as a CodeAlpha frontend
internship project.

**Live demo:** _add your deployed link here once published_

---

## Preview

| Hero | Gallery |
|---|---|
| ![Hero section](docs/screenshots/hero.jpg) | ![Gallery grid](docs/screenshots/gallery.jpg) |

| Filtered view | Lightbox |
|---|---|
| ![Filtered by category](docs/screenshots/filtered.jpg) | ![Lightbox viewer](docs/screenshots/lightbox.jpg) |

<details>
<summary>Mobile view</summary>

![Mobile hero](docs/screenshots/mobile.jpg)
</details>

---

## Features

- **Photographic hero** — four destination photos cross-fade with a slow
  Ken Burns zoom, a clickable dot indicator, and scroll-driven parallax.
  Respects `prefers-reduced-motion`.
- **Field-guide taxonomy** — each photo is tagged with its traveler
  archetype (a specimen-tag label, catalog number, and category), with a
  plain-language glossary so the naming doesn't just read as jargon.
- **CSS masonry gallery** — pure `columns` layout, no JavaScript measuring
  or resize listeners.
- **Data-driven cards** — every photo is an object in `src/data.js`; the
  gallery, filter counts, and lightbox all render from that single source.
- **Responsive images** — each photo ships multiple widths via `srcset` so
  phones don't download desktop-sized files.
- **Accessible** — keyboard-navigable cards and lightbox, `aria` labels,
  focus-visible states, reduced-motion support.
- **Empty & error states** — filtering to zero results shows a message;
  a failed image swaps to a placeholder instead of a broken icon.

## Tech stack

Vanilla HTML / CSS / JavaScript (ES modules), bundled with **Vite**. No
framework, no UI library — every interaction (filtering, lightbox, hero
slideshow, parallax) is hand-written vanilla JS.

## Project structure

```
wanderlust-field-journal/
├─ index.html          # entry HTML — structural shell only
├─ src/
│  ├─ data.js           # photo catalog (single source of truth)
│  ├─ main.js            # rendering, filtering, lightbox, hero logic
│  └─ style.css           # all styles
├─ public/
│  └─ images/              # source photos, pre-resized to 3 widths each
├─ docs/screenshots/         # README preview images
└─ vite.config.js
```

## Getting started

```bash
npm install
npm run dev       # http://localhost:5173, hot reload
```

## Build for production

```bash
npm run build      # outputs to dist/
npm run preview     # serve the production build locally to sanity-check it
```

## Deploying

**GitHub Pages** (this repo already has a `deploy` script wired up):

1. In `vite.config.js`, set `base: '/your-repo-name/'` (project pages are
   served from a sub-path, not the domain root).
2. `npm run deploy` — this builds and pushes `dist/` to a `gh-pages` branch
   via the `gh-pages` package.
3. In your repo's Settings → Pages, set the source to the `gh-pages` branch.

**Netlify / Vercel** (usually simpler, no `base` config needed):
Drag-and-drop the `dist/` folder after `npm run build`, or connect the repo
and set build command `npm run build`, publish directory `dist`.

## Notes for reviewers / graders

- The masonry layout intentionally avoids JavaScript positioning — an
  earlier version used `grid-row-span` computed from measured card height,
  which created a circular dependency (the measured height was itself
  constrained by the span already assigned) and made cards collapse. Pure
  CSS `columns` sidesteps that class of bug entirely.
- Photo metadata (title, alt text, category) lives in one array in
  `src/data.js` — adding or editing a photo never requires touching HTML.

## License

MIT — see [LICENSE](LICENSE).
