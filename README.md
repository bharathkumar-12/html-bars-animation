# Animotion

A gallery of 27 copy-paste CSS animations: loaders, progress bars, pulses and small effects. Every card shows a live demo, lets you change the duration, easing and colour, and gives you the exact CSS and HTML you are looking at.

It is a static page with no dependencies and no build step. It is **not** a stylesheet you link to: you copy the snippet you want into your own project.

![Animotion gallery, light theme](docs/screenshots/01-hero-light.jpg)

## What it does

- **One source of truth.** The demo you see and the code you copy come from the same template, so they cannot drift apart. The CSS shown in a card is the CSS injected to run its demo.
- **Tweak before you copy.** Duration (0.2 to 6 s), easing (9 presets) and colour update the demo and the code together. *Reset to original* puts everything back.
- **Copy CSS / Copy HTML** with a clipboard fallback for browsers or contexts where the Clipboard API is blocked (the code is selected and you are told to copy it yourself).
- **Replay, pause, play all.** *Replay* restarts a demo from frame zero. Demos that scroll off screen pause themselves to keep the page light.
- **Search and filter.** Multi-word search over name, category, tags and description (`/` focuses the box, `Esc` clears it), category chips with counts, and a **Bars** filter for the 9 bar-based animations. The filter is mirrored in the URL (`?q=glow&cat=effects`) and any card can be deep-linked with `#equalizer`.
- **Saved.** Star animations to keep a shortlist; it is stored in `localStorage` on your device only.
- **Light and dark themes**, following the system setting until you pick one.
- **Reduced motion.** If the system asks for reduced motion, every demo starts paused with a short note and a *Play all* button. A snippet that disables the animations for your own visitors is included on the page.
- **Prefixed class names.** All classes and keyframes start with `am-` (`.am-pulse`, `@keyframes am-pulse`), so pasting a snippet will not clash with Bootstrap's `.fade` or your own `.pulse`.
- **Self-contained.** Fonts (Space Grotesk and JetBrains Mono, both under the SIL Open Font License) are bundled in `assets/fonts/`. Nothing is loaded from a CDN, nothing is tracked and no request leaves the page.

| Tweak and copy | Dark theme |
| --- | --- |
| ![Bars filter with the Tweak panel open](docs/screenshots/03-bars-tweak-light.jpg) | ![Effects, dark theme](docs/screenshots/04-effects-dark.jpg) |

| Mobile | Reduced motion |
| --- | --- |
| ![Mobile layout](docs/screenshots/06-mobile-gallery.jpg) | ![Demos start paused when reduced motion is requested](docs/screenshots/07-reduced-motion.jpg) |

## The animations

| Category | Animations |
| --- | --- |
| **Basic** (11) | Bouncing Ball, Pulse, Rotating Square, Sliding Bar, Fade, Scale, Floating, Spinner, Progress Bar Fill, Indeterminate Bar, Striped Progress |
| **Advanced** (7) | Wave, Gradient, Morphing, Heartbeat, Flip, Equalizer, Settled Bar Wave |
| **Effects** (9) | Typing, Shake, Border, Glitch, Neon, Ripple, Shimmer, Pulse Bar, Color Fade Bar |

Nine of them are bars (progress bars, wave, equalizer and so on); the **Bars** chip shows just those.

## Run it

There is nothing to install. Either open `index.html` in a browser (it works from `file://`), or serve the folder:

```bash
python3 -m http.server 8080
```

Then visit <http://localhost:8080>. Any static host works (GitHub Pages, Netlify, an S3 bucket): upload the folder as it is.

## Use a snippet

1. Pick an animation, open **Tweak** if you want to change it.
2. **Copy CSS** and **Copy HTML**, and paste them into your project.
3. If your users may ask for less motion, add the reduced-motion rule from the *How to use* section of the page:

```css
@media (prefers-reduced-motion: reduce) {
  [class^='am-'],
  [class^='am-'] *,
  [class^='am-']::before,
  [class^='am-']::after {
    animation: none !important;
  }
}
```

A few snippets need a small amount of context, and say so in a comment inside the code (for example *Sliding Bar* needs a parent with `overflow: hidden`, and *Typing* is built for a monospace font because it counts characters with `ch` units).

## Project layout

```text
index.html              page structure, theme bootstrap, icon sprite
assets/
  css/styles.css        the gallery's own styling (not the snippets)
  js/animations.js      the catalogue: every animation lives here
  js/highlight.js       small CSS syntax highlighter (about 70 lines)
  js/app.js             cards, tweak panel, search, filters, copy, theme, saved
  fonts/                Space Grotesk and JetBrains Mono (woff2) with their OFL licences
  favicon.svg
docs/screenshots/       images used in this README
```

The scripts are classic `<script defer>` files, so the page runs without a server or a bundler.

## Add an animation

Add an object to `ANIMATIONS` in `assets/js/animations.js`. The card, the search index, the filter counts and the code panel are all generated from it.

```js
{
  id: 'my-bar',                 // used for the #deep-link
  name: 'My Bar',
  category: 'basic',            // basic | advanced | effects
  tags: ['bars', 'loader'],     // 'bars' also puts it under the Bars chip
  use: 'One sentence on when to reach for it.',
  color: '#3b6cff',
  duration: 1.2,                // seconds
  easing: 'standard',           // an id from EASINGS
  html: '<div class="am-my-bar"></div>',
  css: `.am-my-bar {
  width: 120px;
  height: 12px;
  background: {{color}};
  animation: am-my-bar {{duration}} {{easing}} infinite;
}

@keyframes am-my-bar {
  50% { opacity: 0.4; }
}`,
}
```

Tokens available in `css`: `{{duration}}`, `{{easing}}`, `{{color}}`, `{{color2}}` (an analogous colour) and `{{rgb}}` (for `rgba()` with your own alpha). Keep the `am-` prefix on every class and keyframe. Optional flags: `once: true` for animations that run a single time (the demo replays when tweaked) and `controlEasing: false` when an easing choice would break the effect (as with `steps()` in *Typing*).

## What was checked

These checks were run against this version in Chromium (Playwright) with the page served locally and also opened from `file://`:

- Catalogue integrity for all 27 animations: the code on screen equals the CSS injected for the demo, no unfilled `{{tokens}}`, every demo actually animates.
- Pause, play, replay, tweak (including timing and colour reaching both the code and the computed style), reset, copy buttons and the copy-failure fallback, filters, search and empty states, saved items across reloads, URL and deep-link restore, theme following and persistence, reduced motion, off-screen pausing.
- 67 end-to-end assertions pass.
- axe-core reports no violations in light and dark, at 1280 px and 390 px, with the default view, an open Tweak panel with the copy toast showing, an empty search and the Bars filter.
- No horizontal overflow at 390 px; no console errors; no external network requests.

The test scripts are not part of this repository.

## Known limits

- Only Chromium has been tested. The CSS uses `inset`, `clip-path` and `calc()` with custom properties, so any current evergreen browser should work, but Firefox and Safari have not been checked.
- Animations that change `box-shadow`, `clip-path`, `width` or shape (Neon, Typing, Morphing, Progress Bar Fill) repaint every frame. That is fine for one element, not for hundreds.
- Typing counts characters, so it is meant for a short line in a monospace font.
- Because class names are now prefixed with `am-`, snippets copied from earlier versions of this page (`.pulse`, `.fade`, ...) will not match the new ones. Wave, Ripple, Settled Bar Wave and Typing were also redesigned.
- No licence file has been added to this repository yet, so reuse is not formally granted. Add one if you intend others to use the code.

## Credits

Created by Bharath Kumar. Fonts: [Space Grotesk](https://github.com/floriankarsten/space-grotesk) and [JetBrains Mono](https://github.com/JetBrains/JetBrainsMono), both SIL Open Font License 1.1 (licence texts in `assets/fonts/`).
