<div align="center">

# dy-76.github.io

**Personal academic site of Dongyub Lee, Ph.D. student at HAI Lab, SeoulTech.**

Human-centered AI for an augmented society: AI for Better Learning, AI for Everyone, AI for Industrial Innovation.

[![Deploy](https://github.com/DY-76/DY-76.github.io/actions/workflows/deploy.yml/badge.svg)](https://github.com/DY-76/DY-76.github.io/actions/workflows/deploy.yml)
[![Astro](https://img.shields.io/badge/Astro-5-BC52EE?logo=astro&logoColor=white)](https://astro.build)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Site](https://img.shields.io/badge/live-dy--76.github.io-1f1f1f)](https://dy-76.github.io)

[**Live site**](https://dy-76.github.io) · [CV](https://dy-76.github.io/cv/) · [Google Scholar](https://scholar.google.com/citations?user=2mKKTmQAAAAJ)

<a href="https://dy-76.github.io"><img src="docs/screenshot.png" alt="Home page: name, interest areas and profile photo over moving shapes" width="860"></a>

</div>

## Contents

- [Features](#features)
- [Quick start](#quick-start)
- [Updating the site](#updating-the-site)
- [Project structure](#project-structure)
- [Tech stack](#tech-stack)
- [Deployment](#deployment)
- [Documentation](#documentation)
- [Working with AI agents](#working-with-ai-agents)
- [History](#history)

## Features

- **Content in YAML, not in code.** Every fact on the site lives in `content/*.yaml`. Edit, push, done.
- **Schema-checked.** Each file is validated by a zod schema, so a typo fails the build instead of breaking the live page.
- **Moving shapes, Google Labs style.** Rounded polygons drift, morph and follow the scroll; heading text changes color exactly where a shape passes over it.
- **Research Venn.** Three overlapping areas with *Human-centered AI* in the center. Click an area to filter the project cards; `?area=aied` links straight to a filter.
- **Draggable cards.** Project and publication carousels support drag, scroll-snap, arrow keys and buttons.
- **Funding in USD.** Grants are stored in KRW and shown in USD at one rate set in `src/lib/money.ts`.
- **Printable CV.** `/cv/` has a *Save as PDF* button with print styles.
- **Accessible by default.** Keyboard focus, semantic landmarks, `prefers-reduced-motion` respected.

## Quick start

Requires Node.js 18.20+ (20 or 22 recommended).

```bash
git clone https://github.com/DY-76/DY-76.github.io.git
cd DY-76.github.io
npm install
npm run dev        # http://localhost:4321
```

| Command | Action |
| :-- | :-- |
| `npm install` | Install dependencies |
| `npm run dev` | Start the local dev server at `localhost:4321` |
| `npm run build` | Build the production site to `./dist/` (also validates content) |
| `npm run preview` | Serve the built site locally |

## Updating the site

Most updates touch one YAML file. Field-by-field reference: [`docs/CONTENT.md`](docs/CONTENT.md).

| To add… | Edit | Example |
| :-- | :-- | :-- |
| A paper | `content/publications.yaml` | add an entry with `doi`, set `selected: true` to show it on the home page |
| A project | `content/projects.yaml` | `theme: aied \| hci \| ax`, `funding` in KRW, `outputs: [paper-id]` |
| A talk, award, patent, scholarship | `content/news.yaml` (Footprints) | `kind: talk \| award \| patent` |
| Education, honors, skills | `content/cv.yaml` | appears on `/cv/` |
| Intro, links, email | `content/profile.yaml` | |
| Profile photo | `public/profile.jpg` | square, 512×512 or larger |

Then:

```bash
npm run build      # optional: catches schema errors before you push
git add -A && git commit -m "Add CHI 2027 paper"
git push           # deploys in about a minute
```

## Project structure

```text
.
├── content/                 # ← all site content (YAML)
│   ├── profile.yaml         #   name, role, intro, links
│   ├── themes.yaml          #   the three research areas
│   ├── projects.yaml        #   research project cards
│   ├── publications.yaml    #   papers
│   ├── news.yaml            #   Footprints: talks, awards, patents, scholarships
│   └── cv.yaml              #   CV-only items
├── public/                  # static files copied as-is (profile.jpg, favicon.svg)
├── src/
│   ├── content.config.ts    # zod schemas for every YAML file
│   ├── pages/               # index (home), cv, 404
│   ├── layouts/Base.astro   # header, footer, <head>
│   ├── components/          # Shapes, Art (card illustrations), Icon, PublicationList
│   ├── scripts/shapes.ts    # moving-shape and text-recolor engine
│   ├── lib/                 # money.ts (KRW→USD), cite.ts (APA citation)
│   └── styles/global.css    # design tokens and shared classes
├── docs/                    # documentation for humans and AI agents
├── .github/workflows/       # GitHub Pages deploy
├── AGENTS.md                # instructions for AI coding agents
└── CLAUDE.md                # points Claude to AGENTS.md
```

## Tech stack

- **Framework:** [Astro 5](https://astro.build), static output, content collections with `file()` loaders
- **Language:** TypeScript, plain CSS (no UI framework)
- **Type:** [Google Sans Flex](https://fonts.google.com/specimen/Google+Sans+Flex) variable font via Fontsource
- **Icons:** [Lucide](https://lucide.dev), [Simple Icons](https://simpleicons.org) for brand marks
- **Hosting:** GitHub Pages via GitHub Actions

## Deployment

Every push to `main` runs [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) (`withastro/action` → `deploy-pages`). In the repository settings, **Pages → Source** must be **GitHub Actions**.

## Documentation

| Doc | For |
| :-- | :-- |
| [`docs/CONTENT.md`](docs/CONTENT.md) | Every YAML field, writing rules, examples |
| [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) | How the code is organized; the shape engine |
| [`docs/DESIGN.md`](docs/DESIGN.md) | Colors, type, motion, copy rules |
| [`docs/DECISIONS.md`](docs/DECISIONS.md) | Why things are the way they are |
| [`docs/ROADMAP.md`](docs/ROADMAP.md) | Open items and ideas |
| [`CHANGELOG.md`](CHANGELOG.md) | Release history |

## Working with AI agents

This repo is set up so any coding agent can pick up where the last one stopped.

- **Start with [`AGENTS.md`](AGENTS.md).** It holds the rules, the do-not-change list and the check-before-commit steps. Codex, Cursor, Copilot and most agents read it automatically.
- **Claude Code** reads [`CLAUDE.md`](CLAUDE.md), which imports `AGENTS.md`.
- Before changing look or copy, read [`docs/DECISIONS.md`](docs/DECISIONS.md) so settled choices are not undone.
- After a change, record it in [`CHANGELOG.md`](CHANGELOG.md) and, if it was a judgment call, in `docs/DECISIONS.md`.

## History

The 2023 Jekyll blog is archived at [DY-76/DY-76-blog-2023](https://github.com/DY-76/DY-76-blog-2023). This repository started fresh in December 2026.

---

<div align="center">
<sub>Code © Dongyub Lee. Content, photos and text are not licensed for reuse.</sub>
</div>
