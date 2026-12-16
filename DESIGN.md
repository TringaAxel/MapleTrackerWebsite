# Design direction

The look of mapletracker.ca and the reason for each choice. Changes to `styles.css` should follow it; a change that goes against it changes this file first.

Reading this as: a product landing page for permanent residents counting days toward Canadian citizenship, in a calm product-first style close to the app itself, dial ENERGY 2 / RHYTHM 3 / MOTION 2.

Dial: ENERGY 2 / RHYTHM 3 / MOTION 2

## Identity

- **The app is the hero.** Every section shows real app screens, or a drawing of what the app computes, before it explains. Visitors are checking an immigration deadline: they need to see the product, not a mood.
- **One accent: the maple red** (`--red`, #ff3b30 on dark and #d62d22 on light). It marks the italic half of each heading, days outside Canada and the privacy panel. It is the colour of the app icon and of the leaf on the dashboard.
- **Identity motif: the maple leaf that fills up.** It appears on the hero phone, on the watch in "Coming in version 1.4" and in the leaf gauge in "How it works". These three are the only elements with a soft red glow, because in the app the leaf glows as days add up.

## Palette

| Token | Dark (default) | Light | Used for |
|---|---|---|---|
| `--bg` | #09090b | #f8f6f1 | page |
| `--fg` | #ffffff | #0b0b0c | headings and body text |
| `--muted` | #a8a8a4 | #55544f | secondary text |
| `--dim` | #8a8a85 | #6a6964 | captions (at least 4.5:1 on every surface) |
| `--paper` | #f3f0e9 | #efe9dd | the warm bands (figures, screens, rule, closing) |
| `--red` | #ff3b30 | #d62d22 | the one accent |
| `--green` | #34c759 | #187a34 | "counted" and "done" states only |

Reason: ink, paper and maple red are the app's own palette. Green appears only where the app uses it, for days that count. Every text pair is at least 4.5:1, checked with the antislop contrast checker.

## Themes

Dark is the default and the only theme without JavaScript, because the app's screenshots and phones are dark and read best there. Light is offered in the header and follows the system setting on a first visit, because many visitors read on a phone set to light mode. The calculator card, the app-icon tiles, the phones, the watches and the red privacy panel keep their own colours in both themes: they show the app, not the page.

## Type

- **Inter** (variable) for everything: the Android app ships Inter, and it stays close to the iPhone system font used by the iPhone app.
- **Instrument Serif italic** for the second half of each heading only, in red. It is the one typographic voice that is the site's own.
- Section labels are short sentences in sentence case (`--muted`, 15px, 650), not uppercase tracked eyebrows.

## Layout

- Bento grids for features (RHYTHM 3): tiles of different sizes, because the features are not equal. Profiles and the dashboard come first.
- Dark and paper bands alternate, so the page has a pace without decorations.
- Tap targets are at least 44×44 px, inline text links excepted.

## Surfaces and depth

- Glass (backdrop blur) only on the header, which scrolls over content. Floating cards and chips are solid.
- Shadows are neutral (`--shade`); glow is reserved for the two leaves above.
- No badges such as "New": the headings say what is new. What is announced before its release says so in its label ("Coming in version 1.4") and in a line that gives what is known about the date.
- The Apple Watch screens are drawn in HTML from the app's own captures and measures (46 mm, 208 × 248 points), with the app's wording in each language, because the captures exist in French only.

## Motion (MOTION 2)

- Sections fade up once as they enter the screen (`motion.js`), and tiles follow the pointer with a light on hover. Buttons and links react on hover and on press (`:active`).
- Nothing moves on its own in a loop. With "reduce motion" set, nothing moves at all.
