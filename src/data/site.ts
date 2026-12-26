/** The one list of sections, in order. Their titles are in src/i18n. */
export const sections = ['about', 'education', 'achievements', 'contact'] as const;

export type SectionId = (typeof sections)[number];

/** The groups of achievements, in order. A group shows once it has an entry. */
export const achievementGroups = ['academic', 'cultural', 'olympiad', 'coaching', 'research', 'miscellaneous'] as const;

export type AchievementGroupId = (typeof achievementGroups)[number];
