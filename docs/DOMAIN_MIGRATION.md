# Moving from GitHub Pages to sdaif.org

The domain appears in exactly one place: the `SITE_URL` value used at build time.
Canonical URLs, Open Graph tags, JSON-LD, the sitemap and `robots.txt` are all derived from it,
and every internal link goes through `url()` in `src/lib/url.ts`. No code changes are needed.

## Before you start

Today the site is a project site at `https://safe-and-deployable-ai-in-finance.github.io/website/`
(`BASE_PATH=/website`). On a custom domain it is served from the root (`BASE_PATH=/`). The deploy
workflow reads both values from the repository's Pages settings, and every internal link goes through
`url()`, so the move needs no code change.

## Steps

1. **Register the domain** (any registrar; Cloudflare Registrar sells at cost).
2. **Verify the domain for the organization** (GitHub: Organization settings > Pages > Add a domain).
   This prevents anyone else from claiming it on GitHub Pages.
3. **DNS records** at the registrar:
   - Apex `sdaif.org`: four `A` records to 185.199.108.153, 185.199.109.153, 185.199.110.153,
     185.199.111.153 (and optionally the matching `AAAA` records).
   - `www`: `CNAME` to `safe-and-deployable-ai-in-finance.github.io`.
   Check GitHub's "Managing a custom domain for your GitHub Pages site" page for the current values.
4. **Repository settings > Pages > Custom domain**: enter `sdaif.org`, save, wait for the DNS
   check, then tick **Enforce HTTPS** once the certificate is issued.
   With GitHub Actions deployments no `CNAME` file is needed in the repository.
5. **Re-run the deploy workflow** (Actions > Deploy to GitHub Pages > Run workflow). It reads the new
   address from the Pages settings; set the `SITE_URL`/`BASE_PATH` variables only to override it.
6. **Check the result.** Check that canonical tags and `sitemap-index.xml` now use sdaif.org.
7. **Search Console**: add the `sdaif.org` property, submit the new sitemap, and use the
   change-of-address tool from the old property if it was registered.

GitHub Pages redirects the old github.io address to the custom domain once it is set,
so old links keep working.
