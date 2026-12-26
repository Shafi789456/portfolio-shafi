/** The one list of sections, in order. Their titles are in src/i18n. */
export const sections = ['about', 'education', 'achievements', 'contact'] as const;

export type SectionId = (typeof sections)[number];
