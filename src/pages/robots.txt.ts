import type { APIRoute } from 'astro';

// Generated from SITE_URL, so it stays correct after moving to sdaif.org.
export const GET: APIRoute = ({ site }) => {
  const preview = import.meta.env.PUBLIC_SHOW_PLACEHOLDERS === 'true';
  const sitemap = new URL(`${import.meta.env.BASE_URL.replace(/\/$/, '')}/sitemap-index.xml`, site).toString();
  const body = preview ? 'User-agent: *\nDisallow: /\n' : `User-agent: *\nAllow: /\n\nSitemap: ${sitemap}\n`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain' } });
};
