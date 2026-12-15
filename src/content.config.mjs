import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Un article = un fichier .md dans src/content/blog
const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    titre: z.string(),
    date: z.coerce.date(),
    categorie: z.string(),
    resume: z.string(),
    message: z.string().optional(), // message WhatsApp en fin d'article
  }),
});

export const collections = { blog };
