# Portfolio of Samsul Alam Shafi

A static Astro and TypeScript site for Samsul Alam Shafi, who is studying medicine at Sir Salimullah Medical College, Dhaka.

## Commands

- `npm run dev`: local site at http://localhost:4321
- `npm run check`: type check
- `npm run build`: build into `dist/`

Run `check` and `build` before every commit. Keep TypeScript on version 6 until `@astrojs/check` supports 7.

## Branches

- `dev`: finished work. Make a `feature/<name>` branch from it for each big task, and merge it back once the checks pass. Small fixes can go straight to `dev`.
- `live`: the published site. Merging `dev` into it deploys to Vercel, so merge only when the user asks, and never while placeholder text remains.
- `main`: the starting README. Not deployed.

## Content

- Never invent facts about Shafi. Use only what the user provides, and leave a placeholder for the rest.
- Don't call him "Dr." or a doctor until the user confirms he has qualified. He is a 3rd-year MBBS student (December 2026).
- Never publish anything that could identify a patient, including in photos.
- `src/data/site.ts` holds the name, the description, the About text and the one list of sections. The navbar and home page both read it.
- `src/data/education.ts` and `src/data/achievements.ts` hold those lists. His MBBS year is in `education.ts`, `site.ts` and `Hero.astro`, so change all three each year. The user's source notes are in `docs/`, which is private and must not be committed.
- `src/data/contact.ts` holds the email, WhatsApp number and Web3Forms key. Use only details the user gives for Shafi, never the user's own.

## Design

- It must look like a doctor's site: surgical-scrubs green and white, with Shafi's photo in the hero, framed by a stethoscope and a faint, animated medical drawing in each section (under the heading on wide screens, never cut off). No pink or pinkish colours.
- Dark is the default theme. The button switches to light, and the choice is saved.
- Colours are CSS variables in `src/styles/global.scss`. Set both the light and dark values, and don't write colours in components.
- `scripts/scroll.ts` runs the scroll animations. Add `data-reveal` to anything that should appear as it scrolls into view; it resets when scrolled back up. Everything must still show without scripts and with reduced motion.
- Icons come from `@lucide/astro`, except the WhatsApp logo in `WhatsAppIcon.astro`. Icons beside text get `aria-hidden="true"`; a button with only an icon needs an `aria-label`.
- The font is Anek Latin.
- Check changes at 360 px, 768 px and 1280 px, in both themes, by keyboard, and with reduced motion.

## Files to know

- `src/assets/shafi.jpg`: his photo, cropped square and shown round. `Stethoscope.astro` is drawn around that circle.
- `src/layouts/Base.astro`: the shell of every page, with the meta tags, theme script and Vercel Analytics.
- `src/components/SectionIcon.astro`: the icon of each section. A new section needs one here and a drawing in `Watermark.astro`.
- `public/og-cover.png`: the 1200 × 630 preview image for shared links. It shows his name and college, so redo it if those change.
