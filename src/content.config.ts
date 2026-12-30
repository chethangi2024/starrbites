import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const insights = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/insights' }),
  schema: z.object({
    title: z.string(),
    seoTitle: z.string().optional(),
    seoDescription: z.string().optional(),
    seoKeywords: z.string().optional(),
    description: z.string(),
    pubDate: z.coerce.date(),
    category: z.enum(['News', 'Guides', 'Listings']),
    coverImage: z.string().optional(),
    coverAlt: z.string().optional(),
    oldUrl: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    seoTitle: z.string().optional(),
    seoDescription: z.string().optional(),
    footerDescription: z.string().optional(),
    tagline: z.string(),
    status: z.string(),
    location: z.string(),
    summary: z.string(),
    heroImage: z.string(),
    heroAlt: z.string(),
    externalUrl: z.string().url(),
    mapUrl: z.string().url().optional(),
    intro: z.string(),
    highlights: z.array(z.object({ title: z.string(), description: z.string() })),
    gallery: z.array(z.object({ src: z.string(), alt: z.string() })),
    order: z.number().default(1),
  }),
});

export const collections = { insights, projects };
