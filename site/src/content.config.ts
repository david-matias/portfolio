import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: z.object({
    lang: z.enum(['pt-br', 'en']),
    slugId: z.string(),
    code: z.string(),
    priorityOrder: z.number(),
    title: z.string(),
    status: z.enum(['completed', 'in-progress', 'planned']),
    domain: z.string(),
    summary: z.string(),
    dataSourceName: z.string(),
    dataSourceUrl: z.string().url(),
    repoUrl: z.string().url(),
    pbixReleaseUrl: z.string().url().optional(),
    previewVideo: z.string().optional(),
    walkthroughEmbedUrl: z.string().url().optional(),
    stack: z.array(z.string()),
    businessQuestions: z.array(z.string()),
    deliverables: z.array(z.string()),
    dashboardKpis: z.array(z.string()),
    methodologicalCaveat: z.string(),
    scores: z.object({
      sql: z.number().min(1).max(5),
      dw: z.number().min(1).max(5),
      etl: z.number().min(1).max(5),
      cloud: z.number().min(1).max(5),
      bi: z.number().min(1).max(5),
      ml: z.number().min(1).max(5),
    }),
  }),
});

export const collections = { projects };
