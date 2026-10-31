# Poster portfolio design

The portfolio is a risograph print shop: warm uncoated paper, bold spot-color
ink, halftone texture, and an interactive cat sticker. The site carries a
coder's direct, lowercase voice through a tactile print-inspired visual
language.

## Design direction

- **Palette:** warm cream stock, near-black ink, risograph red, blue, and yellow.
- **Typography:** Archivo Black for display, Archivo for body copy, and
  JetBrains Mono for technical details.
- **Navigation:** kinetic doubled-letter labels, compact status information,
  and a live Indian Standard Time clock.
- **Content:** work and projects read as printed proofs and editorial rows,
  not generic dashboard cards.
- **Motion:** poster sheets cascade away and a fresh sheet drops into place.
  The sticker cat can be dragged, leaves a paw-print trail, stamps the page
  with a meow when dropped, and reacts to a double-click. A small cat follows
  the pointer and greets the sticker cat when they meet.

## Technical and accessibility principles

- Barba.js swaps page containers while persistent site chrome remains in place.
- Page-specific behavior initializes against the active Barba container.
- Lenis smooth scrolling is recreated after navigation.
- Reduced-motion preferences are respected; content remains visible without
  motion, and audio effects are not played. Browser audio starts only after
  the visitor interacts with the sticker.
- The cat meow is the supplied `v4-poster/cat-meow.wav` audio asset.
- Keyboard focus is visible, controls are named for their actions, and the
  decorative cat does not block content or interaction.
- Test responsive layouts at 375px, 768px, and 1280px widths.

## Before publishing

Edit [`v4-poster/portfolio-data.js`](v4-poster/portfolio-data.js) to update
all profile details, projects and live links, experience, socials, and contact
information from one place.

## Run

```sh
npm run dev
# → http://localhost:8000
```
