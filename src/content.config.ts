import { defineCollection, z } from 'astro:content';
import { file } from 'astro/loaders';

const theme = z.enum(['aied', 'hci', 'ax']);

const profile = defineCollection({
  loader: file('content/profile.yaml'),
  schema: z.object({
    name: z.string(),
    role: z.string(),
    affiliation: z.string(),
    location: z.string(),
    statement: z.string(),
    intro: z.string(),
    email: z.string(),
    links: z.array(z.object({ label: z.string(), url: z.string() })),
  }),
});

const themes = defineCollection({
  loader: file('content/themes.yaml'),
  schema: z.object({
    label: z.string(),
    keyword: z.string(),
    tagline: z.string(),
    name: z.string(),
    summary: z.string(),
    order: z.number(),
  }),
});

const projects = defineCollection({
  loader: file('content/projects.yaml'),
  schema: z.object({
    title: z.string(),
    theme,
    years: z.coerce.string(),
    ongoing: z.boolean().default(false),
    summary: z.string(),
    partner: z.string().optional(),
    funding: z.number().optional(),
    fundingPer: z.string().optional(),
    outputs: z.array(z.string()).default([]),
    art: z.string().optional(),
    order: z.number().default(0),
  }),
});

const publications = defineCollection({
  loader: file('content/publications.yaml'),
  schema: z.object({
    title: z.string(),
    authors: z.array(z.string()),
    venue: z.string(),
    short: z.string(),
    year: z.number(),
    type: z.enum(['journal', 'conference', 'workshop', 'domestic']),
    theme,
    award: z.string().optional(),
    url: z.string().optional(),
    doi: z.string().optional(),
    selected: z.boolean().default(false),
  }),
});

const news = defineCollection({
  loader: file('content/news.yaml'),
  schema: z.object({
    date: z.coerce.string(),
    text: z.string(),
    kind: z.enum(['paper', 'talk', 'award', 'patent']).default('paper'),
    theme: theme.optional(),
    url: z.string().optional(),
  }),
});

const cv = defineCollection({
  loader: file('content/cv.yaml'),
  schema: z.object({
    section: z.enum(['education', 'patents', 'honors', 'earlier', 'skills']),
    title: z.string(),
    detail: z.string().optional(),
    period: z.coerce.string().optional(),
    order: z.number().default(0),
  }),
});

export const collections = { profile, themes, projects, publications, news, cv };
