import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const resources = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/resources' }),
  schema: z.object({
    name: z.string(),
    category: z.enum(['repo-webide', 'llm', 'tools', 'infra', 'network', 'hosting']),
    status: z.enum(['using', 'trial', 'planned', 'abandoned']),
    website: z.string().url(),
    docs: z.string().url().optional(),
    apis: z.array(z.string()).default([]),
    last_verified: z.coerce.string(),
    tags: z.array(z.string()).default([]),
    summary: z.string().default(''),
  }),
});

export const collections = { resources };
