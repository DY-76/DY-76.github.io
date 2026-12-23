# dy-76.github.io

Personal academic site of Dongyub Lee (https://DY-76.github.io). Built with Astro and deployed to GitHub Pages on every push to `main`.

## Updating

All content lives in `content/`. Edit a file, push, and the site rebuilds.

| File | What it holds |
|---|---|
| `profile.yaml` | Name, role, one-line statement, links |
| `themes.yaml` | The three research areas (AIED, HCI, AX) |
| `projects.yaml` | Research projects, one line each; `outputs` links to publication ids |
| `publications.yaml` | Papers; `selected`, `award`, `doi` are optional |
| `news.yaml` | Short news items, newest first |
| `cv.yaml` | Education, patents, honors, earlier projects, skills |

The build fails with a clear message if a field is missing or misspelled, so a broken entry never reaches the live site.

## Local preview

```
npm install
npm run dev
```

The CV page has a "Save as PDF" button that uses print styles.

The 2023 Jekyll site is kept on the `legacy-2023` branch.
