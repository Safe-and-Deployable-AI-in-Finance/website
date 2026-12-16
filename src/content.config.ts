import { defineCollection, reference } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Every entry has `public`. Only `public: true` entries are rendered in a
 * production build. Placeholders stay `public: false`, so nothing unconfirmed
 * or confidential is ever published by accident. Set
 * PUBLIC_SHOW_PLACEHOLDERS=true locally to preview layouts with them.
 */
const visibility = {
  public: z.boolean().default(false),
  placeholder: z.boolean().default(false),
};

const links = z
  .object({
    website: z.url().optional(),
    github: z.url().optional(),
    scholar: z.url().optional(),
    openreview: z.url().optional(),
    orcid: z.string().optional(), // e.g. 0000-0002-1825-0097
    linkedin: z.url().optional(),
  })
  .default({});

const research = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/research' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    icon: z.enum(['shield', 'chip', 'chart', 'scale', 'graph', 'spark']),
    order: z.number(),
    highlight: z.boolean().default(false),
    ...visibility,
  }),
});

const team = defineCollection({
  loader: file('src/data/team.yaml'),
  schema: z.object({
    name: z.string(),
    role: z.string(),
    group: z.enum(['lead', 'researcher', 'collaborator', 'student']),
    affiliation: z.string().optional(),
    bio: z.string().optional(),
    photo: z.string().optional(), // path under /public/team/
    links,
    // Optional: a member with `sections` gets a full profile page at /team/<id>.
    sections: z
      .array(z.object({ title: z.string(), meta: z.string().optional(), items: z.array(z.string()) }))
      .default([]),
    order: z.number().default(100),
    ...visibility,
  }),
});

const publications = defineCollection({
  loader: file('src/data/publications.yaml'),
  schema: z.object({
    title: z.string(),
    authors: z.array(z.object({ name: z.string(), orcid: z.string().optional() })),
    type: z.enum(['conference', 'journal', 'workshop', 'preprint', 'report', 'abstract']),
    status: z.enum(['published', 'accepted', 'preprint', 'under-review']),
    venue: z.string(),
    venueShort: z.string().optional(),
    year: z.number(),
    archival: z.boolean().default(true),
    abstract: z.string().optional(),
    doi: z.string().optional(), // bare DOI: 10.xxxx/yyyy
    url: z.url().optional(),
    pdf: z.url().optional(),
    code: z.url().optional(),
    bibtex: z.string().optional(),
    areas: z.array(reference('research')).default([]),
    featured: z.boolean().default(false),
    ...visibility,
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    status: z.enum(['ongoing', 'completed']),
    areas: z.array(reference('research')).default([]),
    collaborators: z.array(z.string()).default([]),
    links: z
      .object({ code: z.url().optional(), demo: z.url().optional(), paper: z.url().optional() })
      .default({}),
    order: z.number().default(100),
    ...visibility,
  }),
});

const news = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/news' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    category: z.enum(['announcement', 'publication', 'event', 'opportunity', 'update']),
    summary: z.string(),
    ...visibility,
  }),
});

export const collections = { research, team, publications, projects, news };
