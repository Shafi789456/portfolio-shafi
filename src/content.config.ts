import { defineCollection } from 'astro:content';
import { file } from 'astro/loaders';
import { z } from 'astro/zod';
import { achievementGroups } from './data/site';

/** Text in both languages. A missing one stops the build. */
const text = z.object({ en: z.string().min(1), bn: z.string().min(1) });

const education = defineCollection({
  loader: file('src/content/education.json'),
  schema: z.object({ order: z.number(), title: text, detail: text, note: text })
});

const achievements = defineCollection({
  loader: file('src/content/achievements.json'),
  schema: z.object({
    group: z.enum(achievementGroups),
    /** The place in its group. */
    order: z.number(),
    title: text,
    /** The result. */
    detail: text.optional(),
    /** The school or college. */
    note: text.optional(),
    /** As exact as is known: 2024, 2024-05 or 2024-05-17. Two years are 2023/2024. Leave out if unknown. */
    date: z
      .string()
      .regex(/^\d{4}(\/\d{4}|-(0[1-9]|1[0-2])(-(0[1-9]|[12]\d|3[01]))?)?$/)
      .optional()
  })
});

export const collections = { education, achievements };
