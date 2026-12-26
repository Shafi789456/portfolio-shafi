# Portfolio of Samsul Alam Shafi

A static Astro and TypeScript site for Samsul Alam Shafi, who is studying medicine at Sir Salimullah Medical College, Dhaka.

The README and `guide/` (editing, design, publishing) explain the site to people. Update them when what they describe changes.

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
- His name in Bangla is সামছুল আলম শাফি, as the user spelled it.
- Never publish anything that could identify a patient, including in photos.
- The site is in English (`/`) and Bangla (`/bn/`). Every text needs both. Page texts are in `src/i18n/en.ts` and `bn.ts`; a text missing from `bn.ts` fails the type check.
- `src/data/site.ts` holds the one list of sections and the groups of achievements (academic, cultural, olympiad, coaching, research, miscellaneous; an empty group is hidden). A new group also needs a title and a short text in `src/i18n` and an icon in `AchievementGroup.astro`, which shows three entries and puts the rest behind a "View more" button. A new section also needs its title in `src/i18n` and a place in `src/pages/[...lang]/index.astro`.
- `src/content/education.json` and `achievements.json` hold those lists, checked by `src/content.config.ts`. His MBBS year is in `education.json`, `en.ts` and `bn.ts`, so change all three each year. The user's source notes are in `docs/`, which is private and must not be committed.
- `src/data/contact.ts` holds the email, phone number (calls and WhatsApp) and Web3Forms key. Use only details the user gives for Shafi, never the user's own.

## Design

- It must look like a doctor's site: in light, surgical-scrubs green and white; in dark, the navy, sky blue and indigo of Nafi's own portfolio, as the user asked (Shafi is his brother). It has Shafi's photo in the hero, framed by a stethoscope and a faint, animated medical drawing in each section (under the heading on wide screens, never cut off). No pink or pinkish colours. Keyframe names are shared by the whole site, so each needs its own name.
- Dark is the default theme. The button switches to light, and the choice is saved.
- Colours are CSS variables in `src/styles/global.scss`. Set both the light and dark values, and don't write colours in components.
- `scripts/scroll.ts` runs the scroll animations. Add `data-reveal` to anything that should appear as it scrolls into view; it resets when scrolled back up. Everything must still show without scripts and with reduced motion.
- Icons come from `@lucide/astro`, except the WhatsApp logo in `WhatsAppIcon.astro`. Icons beside text get `aria-hidden="true"`; a button with only an icon needs an `aria-label`.
- The user chose the fonts: Noto Serif and Noto Serif Bengali.
- The class `pattern` puts faint medical icons behind a block (`public/pattern-care.svg`, or `pattern-lab.svg` with `lab`). Every block of the page has it.
- Check the mobile view after every change; the user asked for this.
- Check changes at 360 px, 768 px and 1280 px, in both themes, by keyboard, and with reduced motion.

## Files to know

- `src/assets/shafi.jpg`: his photo, cropped square and shown round. `Stethoscope.astro` is drawn around that circle.
- `src/components/WrittenName.astro`: the name at the top, which writes itself from the outlines in `src/data/name-outlines.json`. If the name or its font changes, run `tools/name-outlines.py` again (its first lines say how); the build fails if the name doesn't match.
- `src/layouts/Base.astro`: the shell of every page, with the meta tags, theme script and Vercel Analytics.
- `src/components/SectionIcon.astro`: the icon of each section. A new section needs one here and a drawing in `Watermark.astro`.
- `public/og-cover.png`: the 1200 × 630 preview image for shared links. It shows his name and college, so redo it if those change.
