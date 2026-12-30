import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';

// A file's path is its URL: posts/foo/index.md is served at /posts/foo/.
const writing = defineCollection({
  loader: glob({ base: './src/content/writing', pattern: '**/*.md' }),
  schema: z.strictObject({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    kind: z.enum(['essay', 'post']).default('post'),
    archived: z.boolean().default(false),
    series: z.string().optional(),
    external: z.url().optional(), // published elsewhere; also add a redirect in astro.config.mjs
  }),
});

const talks = defineCollection({
  loader: file('src/data/talks.yaml'),
  schema: z.strictObject({
    date: z.coerce.date(),
    title: z.string(),
    event: z.string().optional(),
    slides: z.url().optional(),
    code: z.url().optional(),
    video: z.url().optional(),
  }),
});

export const collections = { writing, talks };
