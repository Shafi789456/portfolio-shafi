import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Vercel sets this at build time, so the address is never written by hand.
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export default defineConfig({
  site: host ? `https://${host}` : 'http://localhost:4321',
  i18n: { defaultLocale: 'en', locales: ['en', 'bn'] },
  integrations: [sitemap({ i18n: { defaultLocale: 'en', locales: { en: 'en', bn: 'bn' } } })]
});
