import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projets = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projets' }),
  schema: ({ image }) =>
    z.object({
      titre: z.string(),
      type: z.string(), // Performance, Exposition, Installation…
      date: z.coerce.date(), // sert au tri et à l'agenda
      dateAffichee: z.string(), // ce qui s'affiche, ex. « 22 avril 2026 »
      lieu: z.string().optional(),
      artistes: z.array(z.string()).default([]),
      image: image(),
      alt: z.string(),
      galerie: z.array(z.object({ src: image(), alt: z.string() })).default([]),
    }),
});

export const collections = { projets };
