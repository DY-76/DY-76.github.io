# AGENTS.md

Instructions for AI coding agents (Claude, Codex, Cursor, Copilot, …) working on this repository. Read this file fully before making changes.

## What this is

The personal academic site of **Dongyub Lee** (Ph.D. student, HAI Lab, SeoulTech; advisor Prof. Kyoungwon Seo), live at https://dy-76.github.io. Its main audience is faculty reviewing **North America postdoc** applications. The owner updates it regularly with new papers, talks, awards and grants.

- Language on the site: **English only.**
- Owner's working language with agents: Korean. Key technical terms stay in English; when a Korean term is needed write it as `English(한국어)`.

## Ground rules

1. **Content lives in `content/*.yaml`.** Never hard-code a fact (a paper, a date, an amount) in `.astro` files. If a new kind of fact is needed, add a field to the schema in `src/content.config.ts` and document it in `docs/CONTENT.md`.
2. **Do not invent facts.** Co-authors, titles, amounts and dates must come from the owner or from a verifiable source (DOI, lab news at hai.seoultech.ac.kr). Leave a `# TODO:` comment instead of guessing.
3. **Respect settled decisions.** `docs/DECISIONS.md` lists choices the owner made on purpose (wording, colors, section names). Do not revert them without asking.
4. **Keep it light on text.** The owner wants a clean, concise site that does not read as AI-written: short lines, no marketing tone, no filler. Prefer an icon or illustration over a sentence.
5. **Small, reviewable commits** with imperative messages (`Add CHI 2027 paper`, `Fix Venn overflow on mobile`).

## Do not change without asking

- Section headings: *Augmenting people, advancing society* · *From ideas to publications* · *Footprints* · *Feel free to reach out*
- Venn center: *Human-centered AI*, description *Human-centered AI for an augmented society.*
- Area taglines: *AI for Better Learning (AIED)*, *AI for Everyone (Accessibility)*, *AI for Industrial Innovation (AX)*
- Color meaning: blue = AIED, pink = Accessibility, green = AX, **yellow (`--sun`) only for scholarships and awards**
- KRW→USD rate: 1,500 (`src/lib/money.ts`); cards show **total** grant amounts only
- The moving-shape engine and the text-recolor ("ink") effect
- Profile photo framing: full photo, not cropped or zoomed

## Common tasks

| Task | Where |
| :-- | :-- |
| Add a paper | `content/publications.yaml`; link it from a project's `outputs` |
| Add a project card | `content/projects.yaml`; illustration in `src/components/Art.astro` (falls back gracefully if missing) |
| Add a talk / award / patent / scholarship | `content/news.yaml` (shown as *Footprints*) |
| Update CV | `content/cv.yaml` |
| Change colors or spacing | tokens at the top of `src/styles/global.css` |
| Change shapes in a section | the `shapes` array passed to `<Shapes>` in `src/pages/index.astro` or `src/layouts/Base.astro` |

Writing formats the owner fixed:

- Scholarship (Footprints): `Selected for the <Name> Scholarship ($<USD>, <years>).`
- Talk: `Talk at the <Workshop>, <Venue Year>.`
- Footprints shows talks, awards, patents and scholarships, **not** ordinary paper presentations.
- CV earlier (undergraduate) projects: one line each.

## Check before you commit

```bash
npm run build        # must pass: it validates every YAML file against the schema
npm run preview      # look at the page
```

Then look at the home page at **1440px, 900px and 390px** wide (a headless browser screenshot is fine) and confirm:

- [ ] no horizontal overflow; the Venn center circle stays inside its container
- [ ] shapes move and heading text recolors where shapes overlap
- [ ] carousels drag and the area filter works (`/?area=hci#research`)
- [ ] `/cv/` renders and prints

## After you finish

- Add a line to `CHANGELOG.md` under *Unreleased*.
- If the owner made a judgment call (chose between options, rejected wording, asked for a fix and said why), add it to `docs/DECISIONS.md`.
- If you leave something unfinished, add it to `docs/ROADMAP.md`.

## Environment notes

- Deploys on push to `main` via GitHub Actions; Pages source must be *GitHub Actions*.
- The owner's local clone is on Windows (`D:\VSC\DY-76-homepage`) and is pushed from `cmd`.
- Do not commit `node_modules/`, `dist/` or `.astro/`.
