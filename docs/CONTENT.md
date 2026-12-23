# Content reference

All content is in `content/`. Each file is a YAML list; every entry needs a unique `id`. Schemas are in `src/content.config.ts`. `npm run build` fails with the file, entry and field name if something is wrong.

Shared value — **theme**: one of `aied` (AI for Better Learning), `hci` (AI for Everyone / Accessibility), `ax` (AI for Industrial Innovation).

## profile.yaml

One entry, `id: me`.

| Field | Required | Notes |
| :-- | :-: | :-- |
| `name` | ✓ | Hero heading |
| `role` | ✓ | e.g. `Ph.D. Student` |
| `affiliation` | ✓ | e.g. `HAI Lab, SeoulTech` |
| `location` | ✓ | |
| `statement` | ✓ | One sentence, used in meta description |
| `intro` | ✓ | 2–3 lines under the name |
| `email` | ✓ | Footer and CV |
| `links` | ✓ | List of `{label, url}`. Labels with icons: `Google Scholar`, `GitHub`, `LinkedIn` |

## themes.yaml

The three research areas. Changing these renames the hero buttons, Venn circles and filter chips.

| Field | Notes |
| :-- | :-- |
| `label` | Short chip label: `AIED`, `A11y`, `AX` |
| `keyword` | Shown in parentheses on hero buttons |
| `tagline` | Hero button text, `AI for …` |
| `name` | Full area name |
| `summary` | One line shown when the area is selected in the Venn |
| `order` | 1–3 |

## projects.yaml

| Field | Required | Notes |
| :-- | :-: | :-- |
| `title` | ✓ | Short |
| `theme` | ✓ | `aied` \| `hci` \| `ax` |
| `years` | ✓ | `2024 – now`, `2025 – 2026` |
| `summary` | ✓ | One line, about ten words |
| `ongoing` | | `true` adds an *Ongoing* tag |
| `partner` | | Funder or partner shown on the card |
| `funding` | | **Total** amount in KRW, number without commas. Shown in USD |
| `fundingPer` | | Avoid; the owner prefers totals |
| `outputs` | | Publication ids from `publications.yaml` |
| `art` | | Illustration key in `src/components/Art.astro`; defaults to the project id |
| `order` | | Sort order inside its area |

Illustrations that exist: `over-reliance`, `arguepro`, `essay-scoring`, `teacher-copilot`, `a11yauditor`, `screen-reader-agent`, `subgoal-viz`, `data-wrangling`, `manufacturing-workflow`, `isens-qc`.

```yaml
- id: teacher-copilot
  title: Competency reports
  theme: aied
  years: 2023 – 2025
  partner: IITP (MSIT)
  funding: 1000000000      # ₩1.0B → shown as $667K
  summary: A teacher copilot that drafts competency reports. Patented.
  outputs: [iceic25-report]
  order: 4
```

## publications.yaml

| Field | Required | Notes |
| :-- | :-: | :-- |
| `title` | ✓ | Quote it if it contains `:` |
| `authors` | ✓ | List, owner as `Dongyub Lee` (bolded automatically) |
| `venue` | ✓ | Full venue name |
| `short` | ✓ | Card label, e.g. `CHI 2025 LBW`. The year is stripped on cards |
| `year` | ✓ | Number |
| `type` | ✓ | `journal` \| `conference` \| `workshop` \| `domestic` |
| `theme` | ✓ | Card shape color |
| `doi` | | Preferred link. Without `https://doi.org/` |
| `url` | | Used when there is no DOI |
| `award` | | e.g. `Best Paper Award` (yellow mark) |
| `selected` | | `true` shows it as a card on the home page |

## news.yaml (Footprints)

Newest first. Talks, awards, patents and scholarships only, not ordinary paper presentations.

| Field | Required | Notes |
| :-- | :-: | :-- |
| `date` | ✓ | `YYYY-MM`, `YYYY`, or a span `2023–2026` |
| `text` | ✓ | One sentence |
| `kind` | | `talk` \| `award` \| `patent` \| `paper` (icon) |
| `theme` | | Optional area color |
| `url` | | Source (lab news, DOI) |

Wording:

```yaml
text: Selected for the SeoulTech International Joint Research Scholarship ($3.3K, 2026).
text: Talk at the Education Workshop, CHI 2024.
```

## cv.yaml

| Field | Notes |
| :-- | :-- |
| `section` | `education` \| `patents` \| `honors` \| `earlier` \| `skills` |
| `title` | Main line |
| `detail` | Second line |
| `period` | `Mar 2025 – present` |
| `order` | Sort inside the section |

Papers and projects are pulled into the CV automatically; do not repeat them here.

## Images

- `public/profile.jpg`: square, at least 512×512, the full photo (not zoomed in).
- `public/favicon.svg`.
