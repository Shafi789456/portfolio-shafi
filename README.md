# Samsul Alam Shafi: portfolio

The personal portfolio of **Samsul Alam Shafi**, who is studying medicine at Sir Salimullah Medical College, Dhaka, Bangladesh.

**Status:** in progress. The base of the site is built, and the site is in English and Bangla. The contact form works, and his email and phone number are in `src/data/contact.ts`.

## Stack

| Part | Choice |
|---|---|
| Framework | [Astro](https://astro.build) with TypeScript, built to static HTML |
| Content | JSON files in English and Bangla, checked by a schema at build time |
| Languages | English at `/`, Bangla at `/bn/` |
| Styles | SCSS with CSS variables, in dark (default) and light themes |
| Icons | [Lucide](https://lucide.dev), and the WhatsApp logo from [Simple Icons](https://simpleicons.org) |
| Contact form | [Web3Forms](https://web3forms.com) |
| Hosting | [Vercel](https://vercel.com) |

## Sections

About, Education, Achievements and Contact. The list is in `src/data/site.ts`, and both the navbar and the home page read it from there.

## Folders

```
public/              files copied as they are, such as the favicon
src/
  components/        navbar, footer, hero, section, theme button, language button
  content/           education and achievements, in both languages
  content.config.ts  the rules those files must follow
  data/              list of sections and contact details
  i18n/              every other text: en.ts and bn.ts
  layouts/Base.astro the shell of every page
  pages/             home page (both languages), 404 page and robots.txt
  scripts/           theme button, scroll animations and contact form
  styles/global.scss colours and base styles
```

## Branches

| Branch | Purpose |
|---|---|
| `dev` | All work on the site happens here |
| `live` | The published site. Merging `dev` into `live` deploys it |
| `feature/…` | One branch for each big task, merged into `dev` when it is done |
| `main` | The starting point of the repository. Not deployed |

To publish, open a pull request from `dev` into `live` and merge it.

### Vercel setup (once)

Vercel deploys `main` to production by default, so this needs changing after the repository is imported:

1. Open the project in Vercel and go to its settings for the **Production** environment.
2. Set the production branch to `live`.

Pushes to other branches then create preview deployments, not changes to the published site.

## Getting started

```bash
git clone https://github.com/Shafi789456/portfolio-shafi.git
cd portfolio-shafi
git switch dev
npm install
npm run dev
```

Needs Node.js 22.23.4 or newer. The site opens at http://localhost:4321.

| Command | What it does |
|---|---|
| `npm run dev` | Runs the site locally and reloads on changes |
| `npm run check` | Checks the types |
| `npm run build` | Builds the site into `dist/` |
| `npm run preview` | Serves the built site locally |
