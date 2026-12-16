import { getCollection, type CollectionKey } from 'astro:content';

const showPlaceholders = import.meta.env.PUBLIC_SHOW_PLACEHOLDERS === 'true';

/**
 * Entries that may be rendered. Production: only `public: true`.
 * Preview (PUBLIC_SHOW_PLACEHOLDERS=true): everything, with badges marking
 * placeholders and entries awaiting approval. Preview builds are noindex.
 */
export async function visible<C extends CollectionKey>(name: C) {
  const all = await getCollection(name);
  return all.filter((e: any) => e.data.public || showPlaceholders);
}

export const previewMode = showPlaceholders;

export function formatDate(d: Date): string {
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
}

export const pubTypeLabel: Record<string, string> = {
  conference: 'Conference paper',
  journal: 'Journal article',
  workshop: 'Workshop paper',
  preprint: 'Preprint',
  report: 'Technical report',
  abstract: 'Abstract',
};

export const statusLabel: Record<string, string> = {
  published: 'Published',
  accepted: 'Accepted',
  preprint: 'Preprint',
  'under-review': 'Under review',
};
