# Samsul Alam Shafi: portfolio

The personal portfolio of **Samsul Alam Shafi** (সামছুল আলম শাফি), a third-year MBBS student at Sir Salimullah Medical College, Dhaka, Bangladesh.

![The name Samsul Alam Shafi beside a stethoscope, on a navy background](public/og-cover.png)

**Status:** the site is built, and finished work is on the `dev` branch. It goes public when `dev` is merged into `live`.

## What it has

- **Two languages:** English at `/` and Bangla at `/bn/`. The language button keeps your place on the page.
- **Two themes:** dark by default, and light. The choice is remembered.
- **Sections:** About, Education, Achievements and Contact.
- **Contact:** a form, phone and WhatsApp links, and an email address that copies itself when clicked.
- **Medical look:** a stethoscope around his photo, a pattern of medical icons, and an animation in each section.
- **For everyone:** works on phones, with a keyboard, with reduced motion and without scripts.

## Guides

| Guide | Read it to |
|---|---|
| [Editing](guide/editing.md) | Change texts, education, achievements, contact details or the photo |
| [Design](guide/design.md) | Change colours, fonts or animations, or add a section |
| [Publishing](guide/publishing.md) | Set up Vercel, put changes online, or undo them |

## Getting started

You need [Node.js](https://nodejs.org) 22.23.4 or newer.

```bash
git clone https://github.com/Shafi789456/portfolio-shafi.git
cd portfolio-shafi
git switch dev
npm install
npm run dev
```

The site opens at http://localhost:4321.

| Command | What it does |
|---|---|
| `npm run dev` | Runs the site locally and reloads on changes |
| `npm run check` | Checks the types |
| `npm run build` | Builds the site into `dist/` |
| `npm run preview` | Serves the built site locally |

## Built with

| Part | Choice |
|---|---|
| Framework | [Astro](https://astro.build) with TypeScript, built to static HTML |
| Styles | SCSS with CSS variables |
| Fonts | Noto Serif and Noto Serif Bengali, from [Fontsource](https://fontsource.org) |
| Icons | [Lucide](https://lucide.dev), and the WhatsApp logo from [Simple Icons](https://simpleicons.org) |
| Contact form | [Web3Forms](https://web3forms.com) |
| Hosting and visitor counts | [Vercel](https://vercel.com) |

## Folders

```
guide/               the guides above
public/              files copied as they are: favicon, preview image, background patterns
src/
  assets/            his photo
  components/        the parts of the page, such as the navbar and each drawing
  content/           education and achievements, in both languages
  content.config.ts  the rules those files must follow
  data/              list of sections, contact details, outlines of his name
  i18n/              every other text: en.ts and bn.ts
  layouts/Base.astro the shell of every page
  pages/             home page (both languages), 404 page and robots.txt
  scripts/           theme button, scroll animations, contact form
  styles/global.scss colours and base styles
tools/               traces the letters of his name for the writing animation
```

## Branches

| Branch | Purpose |
|---|---|
| `dev` | Finished work, ready to publish |
| `live` | The published site. Merging `dev` into it puts the changes online |
| `feature/…` | One branch for each big task, merged into `dev` when it is done |
| `main` | The starting point of the repository. Not deployed |
