# shivam.dev — portfolio

A portfolio presented as a risograph print run: warm paper, neo-brutalist
typography, bold spot-color inks, and a draggable cat sticker. The site has
home, work, and contact pages, with Barba.js transitions and Lenis smooth
scrolling. Pet or keyboard-activate the sticker cat for a meow and floating
hearts; drag her to stamp a new spot or double-click for a flip. A small cursor
cat follows the mouse and greets the sticker cat when they meet. The supplied
`cat-meow.wav` plays after a user interaction enables audio, as required by
browsers. Sound and motion are muted for reduced-motion preferences.

## Edit all portfolio content in one file

Open [`shiv.dev/portfolio-data.js`](shiv.dev/portfolio-data.js) and edit the
`window.PORTFOLIO` object. It is the single source for the name, role, bio,
location, availability, skills, projects, project links, social links, email,
resume, and education.

The optional `profile.activity` list displays coding activity cards beside
the about text. Each entry can include a `label`, profile `url`, and chart
`image`; add another entry for a LeetCode chart later. The current GitHub chart
is loaded from ghchart.rshah.org, a third-party service, and links to the
GitHub profile.

To add a project, copy one object in the `projects` array and change its fields:

```js
{
  name: "my project",
  description: "what it does.",
  image: "images/my-project.png",
  tags: ["typescript", "api"],
  categories: ["backend", "web"],
  stars: 0,
  note: "",
  github: "https://github.com/your-name/my-project",
  live: "https://my-project.example.com"
}
```

Set `live` or `github` to `""` to hide that link. Add social links as
`{ label: "site name", url: "https://..." }` entries in `links.social`.
Project images are optional. Put image files in `shiv.dev/images/` and set
`image` to a path relative to `shiv.dev/` (for example,
`images/my-project.png`), or use an HTTPS image URL. Leave it empty to omit
the image.
After saving, refresh the site. No HTML edits are needed to change or add these
content entries.

## Run it

Barba.js fetches pages over HTTP, so serve the site instead of opening the HTML
files directly:

```sh
npm run dev
# → http://localhost:8000 (opens the poster portfolio)
```

Or serve the portfolio folder directly:

```sh
cd shiv.dev
python3 -m http.server 8000
# → http://localhost:8000
```

No build step or npm install is needed. Any static server works.

Run the JavaScript syntax check:

```sh
npm test
```

## Before publishing

Review your contact details and project descriptions and links before
publishing.

Project screenshots are stored in `shiv.dev/images/`. The portfolio's
decorative graphics are authored with CSS and SVG.

## Technical notes

- Barba.js `@barba/core@2.10.3` swaps page containers; page-specific scripts
  initialize against the active container.
- Lenis `1.3.11` smooth scrolling is recreated after each Barba navigation.
- Reduced-motion preferences are respected, and audio only plays after user
  interaction.
- Fonts load from Google Fonts; icons and the interactive cat sticker are
  authored inline or in CSS.
- `shiv.dev/cat-meow.wav` supplies the cat's meow sound.

© 2026 shivam yadav.
