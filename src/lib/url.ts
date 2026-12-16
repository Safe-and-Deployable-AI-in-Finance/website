/**
 * Build an internal link that respects the configured base path.
 * Always use this (never a hard-coded "/path") so the site works at
 * a GitHub Pages project site (/website), an organization site, or sdaif.org unchanged.
 */
export function url(path = '/'): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${base}${clean}` || '/';
}

/** Absolute URL (for canonical, Open Graph, JSON-LD), derived from SITE_URL. */
export function absoluteUrl(path: string, site: URL | undefined): string {
  if (!site) return url(path);
  return new URL(url(path), site).toString();
}

/** True when `href` is the current page or a parent section of it. */
export function isActive(href: string, pathname: string): boolean {
  const target = url(href).replace(/\/$/, '') || '/';
  const current = pathname.replace(/\/$/, '') || '/';
  if (target === (url('/').replace(/\/$/, '') || '/')) return current === target;
  return current === target || current.startsWith(`${target}/`);
}
