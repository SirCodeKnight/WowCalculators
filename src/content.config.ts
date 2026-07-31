import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const calculatorsCollection = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/calculators" }),
  schema: z.object({
    title: z.string().optional(),
    description: z.string().optional(),
    category: z.string().optional(),
    icon: z.string().optional(),
    isEmbeddable: z.boolean().default(false),
    seoTitle: z.string().optional(),
    faq: z.array(z.object({
      question: z.string(),
      answer: z.string()
    })).optional()
  }),
});

export const collections = {
  'calculators': calculatorsCollection,
};
