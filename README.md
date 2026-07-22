# ApplyKit

An ATS-friendly CV generator with a built-in job application tracker. Fully client-side —
your data lives in your browser's local storage, with JSON export/import as a portable backup.

**Live app:** https://arlian.github.io/ats-cv-generator/

## Features

- **CV Builder** - a two-pane editor (form + live A4 preview) for Contact, Professional
  Summary, Work Experience, Education, Skills, Certifications, and Projects. Supports
  multiple named CVs and named snapshots of a CV's history.
- **ATS checklist** - a live panel that scores the current CV and flags missing contact
  fields, unquantified bullets, an overly long summary, missing dates, and unsupported
  characters, with specific fixes.
- **ATS-friendly export** - single-column layout, standard section headings, real
  selectable text. Export a PDF via the browser's print dialog (print stylesheet, not an
  image-based export) or a plain-text `.txt` fallback.
- **Tracker** - track applications by company, role, status, and the exact CV snapshot you
  sent. Table and board (kanban) views, per-application notes with a follow-up-due flag,
  and response/interview-rate analytics. Export the table to CSV.
- **Data portability** - one JSON export/import restores everything (all CVs, snapshots,
  and applications).

## Local development

```bash
npm install
npm run dev
```

Open the printed local URL. The app persists to `localStorage` automatically; use the
Import/Export buttons in the top bar to back up or move data between browsers.

```bash
npm run build    # type-check and produce a production build in dist/
npm run preview  # preview the production build locally
npm run lint      # run oxlint
```

## Deploying to GitHub Pages

This repo includes `.github/workflows/deploy.yml`, which builds the app and deploys `dist/`
to GitHub Pages on every push to `main`.

**One manual step required:** in this repository's settings, go to **Settings > Pages** and
set **Source** to **GitHub Actions**. After that, pushes to `main` deploy automatically.

Notes on the deploy setup:

- `vite.config.ts` sets `base: '/ats-cv-generator/'` to match this repo's name, since GitHub
  Pages project sites are served from a `/<repo-name>/` subpath. If you fork this repo under
  a different name, update `base` to match.
- The app uses a `HashRouter`, so client-side routes (like a specific CV or tab) survive a
  full page refresh on Pages without needing a server-side rewrite rule.
