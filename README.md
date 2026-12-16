# SDAIF website

Website of **SDAIF: Safe and Deployable AI in Finance**. Static site built with
[Astro](https://astro.build), deployed to GitHub Pages by GitHub Actions. No server, no database, no paid services.

## Quick start

```bash
npm ci
npm run dev        # http://localhost:4321
npm run build      # production build into dist/
npm run check      # type and content-schema check
```

Preview with placeholder and unapproved entries (adds `noindex`, never deploy this):

```bash
PUBLIC_SHOW_PLACEHOLDERS=true npm run dev
```

## One-time GitHub setup

The repository is `Safe-and-Deployable-AI-in-Finance/website`, so GitHub Pages serves the site at
**https://safe-and-deployable-ai-in-finance.github.io/website/**. The deploy workflow reads that address
from GitHub (`actions/configure-pages`), so no URL needs to be configured.

1. **Settings > Pages > Build and deployment > Source: GitHub Actions.**
2. **Settings > Branches**: protect `main` (require a pull request and the "Build check" workflow).
3. Optional overrides (Settings > Secrets and variables > Actions > Variables): `SITE_URL`, `BASE_PATH`.

Every push to `main` deploys. Every pull request runs `.github/workflows/ci.yml`, which also builds the site
under a sub-path to catch hard-coded links.

## Domain portability

The domain exists only in `SITE_URL`. Canonical URLs, Open Graph, JSON-LD, sitemap and robots.txt derive
from it, and every internal link uses `url()` from `src/lib/url.ts`. **Never write `href="/..."` directly.**
Moving to `sdaif.org` is a DNS and Pages-settings change; the workflow picks up the new address automatically: see [docs/DOMAIN_MIGRATION.md](docs/DOMAIN_MIGRATION.md).

## Project structure

```
src/
  config/site.ts          name, tagline, email, social links, navigation  (edit here)
  content.config.ts       schemas for all content collections
  content/research/*.md   research areas (one file each)
  content/projects/*.md   projects
  content/news/*.md       news items
  data/publications.yaml  publications
  data/team.yaml          team profiles (opt-in)
  styles/tokens.css       design tokens: colours, type scale, spacing
  styles/global.css       base styles and layout utilities
  components/             Header, Footer, cards, hero, UI primitives
  layouts/BaseLayout.astro  <head>, SEO metadata, header/footer
  pages/                  one file per route
public/                   favicon, Open Graph image, team photos
docs/                     operational guides
```

## Editing content

All content is Markdown or YAML validated by the schemas in `src/content.config.ts`; a build fails on a
missing or mistyped field, so mistakes are caught in the pull request.

- **Publication**: add an entry to `src/data/publications.yaml`. Prefer a DOI (links are built from it).
- **Team member**: add an entry to `src/data/team.yaml`; put a square photo in `public/team/`.
- **News**: add `src/content/news/<slug>.md` with `title`, `date`, `category`, `summary`.
- **Project / research area**: add a Markdown file in the matching folder.

### Visibility rule

Every entry has `public` (default `false`). **Only `public: true` entries appear on the live site.**
Set it only after the people involved have approved the text. Entries with `placeholder: true` are layout
examples; delete them once real content exists.

## Confidentiality

This repository is public-facing. Never add unpublished manuscripts, results, datasets, internal code,
API keys or internal discussions. Research code stays in the private research repositories; the website
links only to material already approved for release. Demos run as separate applications and are linked
from `src/pages/demo.astro`; the site never depends on them.

## Design

Minimal academic identity from the SDAIF branding concept: dark navy and white with subtle blue and cyan
accents, Source Serif 4 for headings, Inter for text (both self-hosted, no third-party font requests).
The shield logo in `src/components/ui/LogoMark.astro` is an SVG approximation of the concept; replace it
with the final vector export when available.
