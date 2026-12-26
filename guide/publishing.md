# Publishing

The site is hosted on [Vercel](https://vercel.com). Merging `dev` into `live` puts the changes online.

## Set up Vercel (once)

1. Import the repository in Vercel. It recognises Astro, so the build settings can stay as they are.
2. In the project's settings, open the **Production** environment and set its branch to `live`. Vercel uses `main` unless you change this.
3. Turn on **Analytics** in the project if you want visitor counts.

No environment variables are needed. Vercel provides the site's address during the build, and the links, sitemap and preview image use it.

## Publish

1. Check that everything passes on `dev`:

   ```bash
   npm run check
   npm run build
   ```

2. On GitHub, open a pull request from `dev` into `live`.
3. Look at the preview that Vercel adds to the pull request, on a phone too.
4. Merge it. Vercel then builds and publishes the site.

## Before the first time

- [ ] Shafi has read the Bangla page, including the names of the olympiads
- [ ] A real message from the contact form has reached the right inbox
- [ ] Shafi agrees to his email and phone number being public
- [ ] The production branch in Vercel is `live`

## After publishing

- Open the site and `/bn/` on a phone.
- Send the link to yourself in WhatsApp to see the preview image. Apps remember old previews, so a changed image can take a while to appear.

## Undo

In Vercel, open **Deployments**, choose the last good one and use **Instant Rollback**. Then fix the problem on `dev` and publish again.
