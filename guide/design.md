# Design

The site should look like it belongs to a future doctor, and it should be easy to read on a phone.

## Colours

All colours are variables at the top of `src/styles/global.scss`, once for each theme. Components only use the variables, so a colour is changed in one place.

| Theme | Colours |
|---|---|
| Dark (default) | Navy, sky blue and indigo, the same as the portfolio of his brother, Nafi |
| Light | White and the green of surgical scrubs |

The main ones:

| Variable | Used for |
|---|---|
| `--page`, `--tint` | Backgrounds of the sections, in turn |
| `--ink` | Text |
| `--accent` | Icons, details and drawings |
| `--hero…` | The top of the page |
| `--deep…` | The Contact section and the footer |
| `--tube`, `--steel…` | The stethoscope |

Don't use pink or pinkish colours. Text needs a contrast of at least 4.5 to 1 with its background.

## Fonts

Noto Serif for English and Noto Serif Bengali for Bangla. They are part of the site, so nothing is loaded from Google. They are set in `src/layouts/Base.astro` and `src/styles/global.scss`. After changing the font, run `tools/name-outlines.py` again with the new font file (see [Editing](editing.md#change-the-name)).

## Background

The class `pattern` puts faint medical icons behind a block, and a soft light moves down them with the scroll. Add `lab` for the second set, with microscopes and DNA. The two sets are `public/pattern-care.svg` and `public/pattern-lab.svg`.

`--scan` sets how bright the moving light is. A higher number makes the text harder to read.

## Animations

| Where | What happens | File in `src/components/` |
|---|---|---|
| Navbar | A heartbeat line shows how far down the page you are | `Heartbeat.astro` |
| Top | The name writes itself | `WrittenName.astro` |
| Top | The stethoscope draws itself around the photo | `Stethoscope.astro` |
| Headings | The icon draws itself and sends out two rings | `Section.astro` |
| Beside each section | A large drawing: heart, brain, microscope or stethoscope | `Watermark.astro` |
| About | A heart trace with a pulse running along it | `EcgLine.astro` |
| Education | The points pop in and a signal runs down the line | `EntryList.astro` |
| Achievements | Each entry comes into focus | `EntryList.astro` |
| Contact | The icons ring and the fields rise in turn | `Contact.astro` |

`src/scripts/scroll.ts` starts them:

- `data-reveal` makes a part appear as it scrolls into view. It resets when you scroll back up.
- `data-replay` restarts the animations inside a block when it comes back on screen.

Two rules for new animations:

- Put them inside `@media (prefers-reduced-motion: no-preference)`. Everything must be visible without them.
- Give each `@keyframes` its own name. The names are shared by the whole site, so two with the same name break each other.

## Add a section

1. Add its id to the list in `src/data/site.ts`. The navbar reads this list.
2. Add its title under `sections` in `src/i18n/en.ts` and `src/i18n/bn.ts`.
3. Give it an icon in `src/components/SectionIcon.astro` and a drawing in `src/components/Watermark.astro`.
4. Add a `<Section>` to `src/pages/[...lang]/index.astro`, in the same order as the list.

`npm run check` reports steps 2 and 3 if you miss them.

## Check before finishing

- Widths of 360, 768 and 1280 pixels, with no sideways scrolling
- Both themes and both languages
- With the keyboard only
- With reduced motion turned on
