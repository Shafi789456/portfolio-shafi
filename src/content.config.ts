import { defineCollection } from 'astro:content';
import { file } from 'astro/loaders';
import { z } from 'astro/zod';

/** Text in both languages. A missing one stops the build. */
const text = z.object({ en: z.string().min(1), bn: z.string().min(1) });

const education = defineCollection({
  loader: file('src/content/education.json'),
  schema: z.object({ order: z.number(), title: text, detail: text, note: text })
});

const achievements = defineCollection({
  loader: file('src/content/achievements.json'),
  schema: z.object({
    order: z.number(),
    title: text,
    detail: text,
    /** Year and month, such as 2024-05. Leave out when it isn't known. */
    date: z
      .string()
      .regex(/^\d{4}-(0[1-9]|1[0-2])$/)
      .optional()
  })
});

export const collections = { education, achievements };
