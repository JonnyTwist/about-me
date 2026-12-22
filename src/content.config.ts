import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const media = z.discriminatedUnion('type', [
  z.object({
    type: z.literal('video'),
    src: z.string(),
    alt: z.string().optional(),
    poster: z.string().optional(),
    caption: z.string().optional(),
    autoplay: z.boolean().optional(),
    loop: z.boolean().optional(),
  }),
  z.object({
    type: z.enum(['image', 'gif', 'diagram']),
    src: z.string(),
    alt: z.string(),
    caption: z.string().optional(),
  }),
]);

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    repository: z.url().optional(),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
    technologies: z.array(z.string()).default([]),
    introMedia: media.optional(),
    media: z.array(media).default([]),
    thumbnail: z.object({ src: z.string(), alt: z.string() }).optional(),
    resources: z.array(z.object({ label: z.string(), src: z.string() })).default([]),
  }),
});

export const collections = { projects };
