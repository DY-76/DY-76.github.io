# Architecture

A static Astro site. No client framework; the only client-side scripts are the shape engine and small inline scripts for carousels and the area filter.

```text
content/*.yaml ──(file() loader + zod schema)──▶ astro:content collections
                                                   │
src/pages/index.astro, cv.astro ◀──────────────────┘
        │ uses
        ├── layouts/Base.astro        header, footer (with its own shape scene), <head>
        ├── components/Shapes.astro   <svg data-shapes> placeholder per section
        ├── components/Art.astro      ten animated card illustrations (pure SVG + CSS)
        ├── components/Icon.astro     inlines Lucide / Simple Icons SVG at build time
        ├── components/PublicationList.astro
        ├── lib/money.ts              KRW → USD
        └── lib/cite.ts               APA string for "Copy citation"
        │
        ▼
dist/ (static HTML/CSS/JS) ──GitHub Actions──▶ GitHub Pages
```

## Pages

| Route | File | Sections |
| :-- | :-- | :-- |
| `/` | `src/pages/index.astro` | `hero` · `#research` (Venn + project cards) · `#publications` (selected cards + all list) · `#news` (Footprints) · footer |
| `/cv/` | `src/pages/cv.astro` | Education, publications, projects, patents, honors, earlier projects, skills; print styles |
| `/404` | `src/pages/404.astro` | |

## Shape engine (`src/scripts/shapes.ts`)

The Google Labs-style motion. Loaded once from `Base.astro`.

1. **Scenes.** Every element with `data-scene` that contains a direct child `svg.shapes` is a scene. `Shapes.astro` writes the shape list into `data-shapes` as JSON and renders one empty `<path>` per shape.
2. **Outline.** Each frame, every shape's outline is computed as a polygon whose corners are rounded by blending toward a circle (`round`), with slow morphing, squash, wobble, spin and drift. `sides: 0` is a circle.
3. **Motion inputs.** Time, scroll position of the section (`scroll`), pointer position for scenes marked `pointer` (hero only, fine pointers only), and a grow-in on entering the viewport.
4. **Ink effect.** For every `[data-ink]` element in the scene, one hidden copy (`.ink-tint`, `aria-hidden`) is appended per shape, colored with that shape's `ink`. Each copy gets a CSS `clip-path: polygon(...)` equal to the shape outline in the element's local coordinates, so the text changes color exactly where the shape covers it.
5. **Performance.** An `IntersectionObserver` pauses scenes off screen. Positions are re-measured on resize and after fonts load.
6. **Reduced motion.** With `prefers-reduced-motion: reduce`, shapes are drawn once and never animate.

Shape options (see `Shapes.astro` for comments): `sides, fill, ink, x, y, size, round, spin, drift, scroll, phase`. Coordinates are fractions of the section.

## Research section

- **Venn.** Three circles with `mix-blend-mode: multiply`, laid out with `container-type: inline-size` and `cqi` units so it scales with its column and never overflows. Buttons carry `data-filter`.
- **Filter.** `applyArea()` in `index.astro` sets `aria-pressed`, hides non-matching cards (`data-theme-item`) and writes `?area=` to the URL with `history.replaceState`. Hero buttons link to `?area=<id>#research`.
- **Cards.** Horizontal track with drag-to-scroll, scroll-snap, prev/next buttons, arrow keys and a progress bar. Funding chips use `usd()`.

## Icons

`Icon.astro` reads SVG files from `lucide-static` and `simple-icons` with `readFileSync` at build time and strips `width/height/class` from the root `<svg>` only. Nothing is fetched at runtime.

## Build and deploy

- `astro.config.mjs`: `site: 'https://dy-76.github.io'`.
- `.github/workflows/deploy.yml`: on push to `main` → `withastro/action@v3` (install + build + upload) → `actions/deploy-pages@v4`.
