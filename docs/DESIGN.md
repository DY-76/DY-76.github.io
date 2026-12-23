# Design

Reference: [Google Labs](https://labs.google) for motion and section rhythm; Apple HIG for clarity and deference (content first, decoration second).

## Principles

1. **Clear, concise, not AI-sounding.** Few words, plain verbs, no slogans stacked on slogans. If an icon or illustration says it, drop the sentence.
2. **Distinct sections.** Each section has its own background band and its own shape scene.
3. **Motion with a job.** Shapes drift and react to scroll and pointer; text recolors under them. Nothing else animates on its own except the small card illustrations.
4. **Color carries meaning.** One color per research area, everywhere: hero buttons, Venn, card tags, publication card shapes.

## Color tokens (`src/styles/global.css`)

| Token | Value | Use |
| :-- | :-- | :-- |
| `--bg` | `#f1efea` | Page background |
| `--ink` | `#1f1f1f` | Text, primary buttons |
| `--night` | `#0d1326` | Hero and dark bands |
| `--aied` / `--aied-blob` | `#3a6df0` / `#5a8cff` | AI for Better Learning |
| `--hci` / `--hci-blob` | `#c8336f` / `#f59ad8` | AI for Everyone (Accessibility) |
| `--ax` / `--ax-blob` | `#13894f` / `#4af08b` | AI for Industrial Innovation |
| `--sun` | `#ffc83d` | **Only** scholarships and awards |

`*-tint` variants are light backgrounds for tags.

## Type

Google Sans Flex (variable). Body 17px / 1.5. Headings are large and tight; the hero name is the largest element on the site.

## Components

- `.pill`: 48px rounded button (dark by default, light and outline variants).
- `.round`: circular icon button (social links, carousel arrows).
- `.section-head`: section heading with `data-ink` so it recolors under shapes.
- Cards are tilted slightly and lift on drag.

## Copy

- English only.
- Section headings: *Augmenting people, advancing society* · *From ideas to publications* · *Footprints* · *Feel free to reach out*.
- Hero: name, role, 2–3 line intro, *My interest areas are* + three `AI for … (keyword)` buttons. Photo on the right with Google Scholar, GitHub and CV buttons below.
- Amounts in USD at 1,500 KRW per USD, totals only (`$667K`, `$13K`).

## Accessibility

- Visible focus ring (`--aied`), semantic landmarks and headings, `aria-pressed` on filters.
- `.ink-tint` copies are `aria-hidden`, so screen readers read each heading once.
- `prefers-reduced-motion` stops all animation.
- Check contrast when adding a new shape color: `ink` must stay readable on `fill`.
