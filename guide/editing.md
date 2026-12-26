# Editing the site

Every text exists twice, in English (`en`) and Bangla (`bn`). Change both.

| To change | Open |
|---|---|
| Name, About text, headings, buttons, messages | `src/i18n/en.ts` and `src/i18n/bn.ts` |
| Education | `src/content/education.json` |
| Achievements | `src/content/achievements.json` |
| Email, phone, WhatsApp, form key | `src/data/contact.ts` |
| Photo | `src/assets/shafi.jpg` |

The part behind "View more about Shafi" is `moreAbout`, a list of titles and texts. It repeats some results from Education and Achievements, so change both if one of those changes.

After a change, run both checks. They stop with an error if a translation is missing or a date is wrong.

```bash
npm run check
npm run build
```

Then look at the page on a phone-sized screen, in both languages.

## Add an achievement

Add a block to `src/content/achievements.json`:

```json
{
  "id": "short-unique-name",
  "group": "cultural",
  "order": 2,
  "title": { "en": "Name of the event", "bn": "অনুষ্ঠানের নাম" },
  "detail": { "en": "1st place", "bn": "প্রথম স্থান" },
  "note": { "en": "Name of the college", "bn": "কলেজের নাম" },
  "date": "2026-12"
}
```

- `group` is `academic`, `cultural`, `olympiad`, `coaching`, `research` or `miscellaneous`. A group shows on the page once it has an entry.
- `order` sets its place in the group. The lowest number comes first. The first three always show, and the rest open with the "View more" button, so give the best ones the lowest numbers.
- `detail` is the result and `note` is the school or college. Leave out either one if there is nothing to say.
- `date` can be a year (`2026`), a month (`2026-12`), a day (`2026-12-26`) or two years (`2023/2024`). The site writes it out in each language. Leave the line out if the date isn't known.
- Put a comma between blocks, but not after the last one.

Education entries are similar, but have no `group` or `date`, and always need a `detail` and a `note`, such as the GPA.

## Each new year of study

His year appears in four files. Change it in all of them:

1. `src/content/education.json`: the `note` of Sir Salimullah Medical College
2. `src/i18n/en.ts`: `description`, `role` and `about`
3. `src/i18n/bn.ts`: the same three
4. `README.md`: the first line

When he qualifies, also change:

- "Medical student" in the preview image, `public/og-cover.png`, and in the text that describes it, `og:image:alt` in `src/layouts/Base.astro`
- the contact `note`, which says he is still a student

## Change the photo

Replace `src/assets/shafi.jpg` with a square picture, at least 640 × 640 pixels, with his face near the middle. The site cuts it into a circle and makes the smaller sizes. If he is dressed differently, update `photoAlt` in both language files.

## Change the name

The name at the top is drawn from traced letters, so changing it takes one more step:

1. Change `name` in `src/i18n/en.ts` or `src/i18n/bn.ts`.
2. Run the tool. It needs [Python](https://www.python.org).

   ```bash
   pip install fonttools brotli uharfbuzz skia-pathops
   python tools/name-outlines.py
   ```

If you forget, the build stops and says so. The name is also in the preview image and its description.

## Contact form

Messages go to the email address that the Web3Forms key was created with, which isn't always the address shown on the page. To send them somewhere else, create a new key at [web3forms.com](https://web3forms.com) and put it in `formKey` in `src/data/contact.ts`. The key is meant to be public, so it doesn't need to be hidden.

## Before adding anything

- Only publish facts that Shafi has confirmed.
- Don't call him "Dr." until he has qualified.
- Never publish anything that could identify a patient, including in photos.
- The email and phone number are visible to everyone.
