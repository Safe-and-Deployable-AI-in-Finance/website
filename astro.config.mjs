// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

/**
 * Domain and path live ONLY here, read from environment variables.
 * In GitHub Actions they are filled in automatically from the repository's
 * Pages settings (see .github/workflows/deploy.yml):
 *
 *   Now (project site, repo "website"):
 *     SITE_URL=https://safe-and-deployable-ai-in-finance.github.io  BASE_PATH=/website
 *   Later (custom domain set in Settings > Pages):
 *     SITE_URL=https://sdaif.org                                    BASE_PATH=/
 *
 * Nothing else in the codebase contains a domain. Internal links go through
 * `url()` in src/lib/url.ts, which prefixes BASE_PATH, and canonical URLs,
 * Open Graph tags, the sitemap and robots.txt are all derived from SITE_URL.
 */
const SITE_URL = process.env.SITE_URL ?? 'https://safe-and-deployable-ai-in-finance.github.io';
const BASE_PATH = process.env.BASE_PATH ?? '/';

export default defineConfig({
  site: SITE_URL,
  base: BASE_PATH,
  trailingSlash: 'ignore',
  output: 'static',
  integrations: [sitemap()],
  build: { format: 'directory' },
});
