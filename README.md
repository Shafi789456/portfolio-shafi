# Samsul Alam Shafi: portfolio

The personal portfolio of **Samsul Alam Shafi**, who is studying medicine at Sir Salimullah Medical College, Dhaka, Bangladesh.

**Status:** planning. The site is not built yet, and its content is still being collected.

## Planned stack

| Part | Choice |
|---|---|
| Framework | [Astro](https://astro.build) with TypeScript, built to static HTML |
| Content | Markdown and JSON files, checked by a schema at build time |
| Styles | SCSS with CSS variables, in light and dark themes |
| Hosting | [Vercel](https://vercel.com) |

## Planned sections

The list may change as the content comes in.

- Introduction and about
- Education
- Clinical training and experience
- Research and publications
- Skills, certificates and activities
- Contact

## Branches

| Branch | Purpose |
|---|---|
| `dev` | All work on the site happens here |
| `live` | The published site. Merging `dev` into `live` deploys it |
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
```

Install and run commands will be added here once the Astro project is set up.
