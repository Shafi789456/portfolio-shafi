import { bn } from './bn';
import { en } from './en';

const texts = { en, bn };

export type Lang = keyof typeof texts;

/** Each language's own name and home page. */
export const languages: Record<Lang, { label: string; home: string }> = {
  en: { label: 'English', home: '/' },
  bn: { label: 'বাংলা', home: '/bn/' }
};

/** The language of the page being built, from Astro.currentLocale, with its texts. */
export function useLang(locale: string | undefined) {
  const lang: Lang = locale === 'bn' ? 'bn' : 'en';
  const other: Lang = lang === 'en' ? 'bn' : 'en';
  return { lang, t: texts[lang], home: languages[lang].home, other: { lang: other, ...languages[other] } };
}
