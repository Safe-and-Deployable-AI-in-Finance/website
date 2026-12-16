/**
 * Single source of truth for site-wide identity and links.
 * Values marked TODO must be confirmed by the SDAIF leads before launch.
 * No domain belongs here: the site URL comes from astro.config.mjs (SITE_URL).
 */
export const site = {
  name: 'SDAIF',
  fullName: 'Safe and Deployable AI in Finance',
  tagline: 'Building trustworthy, verifiable, and practical AI systems for real-world financial applications.',
  description:
    'SDAIF is an independent research initiative on safe, trustworthy, verifiable and deployable AI systems for finance.',
  // TODO: replace with the official address once the mailbox exists.
  email: 'contact@example.org',
  social: {
    github: 'https://github.com/Safe-and-Deployable-AI-in-Finance',
    linkedin: '', // leave empty to hide
    scholar: '',
  },
  locale: 'en',
} as const;

export const nav = [
  { label: 'Home', href: '/' },
  { label: 'Research', href: '/research' },
  { label: 'Publications', href: '/publications' },
  { label: 'Team', href: '/team' },
  { label: 'News', href: '/news' },
  { label: 'Demo', href: '/demo' },
  { label: 'Join / Contact', href: '/join' },
] as const;

export const footerNav = [
  { label: 'About', href: '/about' },
  { label: 'Research', href: '/research' },
  { label: 'Projects', href: '/projects' },
  { label: 'Publications', href: '/publications' },
  { label: 'Team', href: '/team' },
  { label: 'News', href: '/news' },
  { label: 'Demo', href: '/demo' },
  { label: 'Join / Contact', href: '/join' },
] as const;
