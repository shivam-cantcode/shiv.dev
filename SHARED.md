# SHARED BUILD SPEC — poster portfolio

The editable content source is [`v4-poster/portfolio-data.js`](v4-poster/portfolio-data.js).
Update that file to change profile copy, projects, GitHub/live links, social
links, experience, skills, education, open-source work, hackathons, and posts.
The markup and renderers below describe the site structure; do not edit page
HTML to change portfolio content.

The portfolio is a static site: `index.html`, `work.html`, `contact.html`,
`style.css`, `app.js`, nothing else. No build step. Serve via `python3 -m http.server`
(never double-click from file:// — Barba needs HTTP; wiring below degrades gracefully).

## 1. Content pack (identical voice everywhere; placeholder, swap later)

- **Name:** shivam yadav — lowercase display voice like the reference site
- **Title:** Backend & AI Engineer
- **Status line:** open to backend & AI roles
- **Location:** New Delhi, India · live IST clock in the persistent header (`Asia/Kolkata`, `HH:MM:SS`, updates 1s; header is PERSISTENT chrome, outside the Barba container)
- **Bio (hero/about, coder voice):**
  "i'm a backend & ai engineer. i build the parts of products no one applauds: queues that never drop a job, routers that know which model to trust, and voice agents that survive a real customer's phone line. currently designing llm agent infrastructure at voiceloom ai. before that: fintech queues at stackqueue labs and c++ kernels at kernelworks."
- **Work (3 entries, newest first):**
  1. ai engineer intern @ voiceloom ai · **jul 2026 – present · new delhi** — "own the prompt-router for multilingual voice agents: 20+ languages, live customer calls, zero dead air. i write and iterate agent personas, debug calls off raw transcripts, and wire the platform into client crms with fastapi." tags: python · llm prompting · fastapi · voice ai
  2. backend engineering intern @ stackqueue labs · **jan 2026 – jun 2026 · remote** — "rebuilt the payment webhook pipeline on redis streams; retries went from minutes to milliseconds and the on-call pager got quieter. postgres schema work cut p99 query time 4x." tags: typescript · redis streams · postgresql
  3. systems intern @ kernelworks · **jun 2025 – aug 2025 · noida** — "wrote the ring-buffer telemetry for a studio rendering tool in c++; fixed a race so rare the ticket had a birthday party. shipped a linux profiling dashboard still in use." tags: c++ · linux · cmake
- **Projects (6 featured; mark the first three `featured`):**
  1. **promptrouter** — llm gateway that routes subagents across gateways without code changes. `typescript` `npm` `llm` ★ 512
  2. **whiskers** — a cat that lives in your editor and purrs while you merge. `typescript` `vscode` ★ 318
  3. **voice-queue** — call orchestration on redis streams; slots, retries, mid-call fallbacks. `python` `redis` `voice` ★ 204
  4. **tinybox** — a self-hosted agent sandbox that idles at 40 mb. `rust` `containers` ★ 97
  5. **fraud-graph** — scam + loan default risk for the same customer; 1st place @ syntax terrors hack. `python` `lightgbm` ★ 61
  6. **papertrail** — llm-verified release changelogs for open source. `next.js` `scripts` ★ 58
- **all-experience page adds:** github/os section (promptrouter maintenance, 12 merged prs), 2 hackathon wins (syntax terrors 1st · flying kites 2nd), education (b.tech cse, mdu rohtak, 2023–present)
- **skills chips:** python · typescript · rust · c++ · fastapi · node.js · postgresql · redis · docker · nginx · aws · linux
- **blog posts (work page):**
  - "the zero that dropped: debugging a live voice agent" · oct 2026
  - "routing subagents on a zero-ops budget" · sep 2026
  - "small services, small regrets" · aug 2026
- **Links:** github.com/shivamyadav (placeholder) · linkedin.com/in/shivamyadav (placeholder) · hi@shivamyadav.dev (placeholder mailto) · resume.pdf (placeholder href `#`)
- **Footer (all pages):** `© 2026 shivam yadav — still scrolling? say hi → [contact link]`
- **Meta:** `<title>` per page: `shivam yadav — backend & ai engineer` / `shivam yadav — work` / `shivam yadav — say hi`

## 2. Canonical shell (every page — verbatim shape)

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>…</title>
  <meta name="description" content="shivam yadav — backend & ai engineer. …">
  <link rel="icon" href="data:image/svg+xml,…">   <!-- per-world inline SVG, see §6 -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="FONTS_URL" rel="stylesheet">        <!-- per-world, see §6 -->
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <div class="overlay" data-transition aria-hidden="true"></div>  <!-- per-world wipe sprite -->
  <header class="site-head">                                     <!-- PERSISTENT: outside container -->
    <a href="index.html" data-nav>…name…</a>
    <nav>
      <a href="index.html" data-nav data-page="index">home</a>
      <a href="work.html" data-nav data-page="work">work</a>
      <a href="contact.html" data-nav data-page="contact">say hi</a>
    </nav>
    <span class="clock" data-ist><!-- HH:MM:SS IST --></span>
  </header>
  <main data-barba="wrapper">
    <div data-barba="container" data-barba-namespace="index|work|contact">
      …page content, including its own footer…
    </div>
  </main>
  <script src="https://unpkg.com/@barba/core@2.10.3/dist/barba.umd.js" defer></script>
  <script src="https://unpkg.com/lenis@1.3.11/dist/lenis.min.js" defer></script>
  <script src="app.js" defer></script>
</body>
</html>
```

Rules:
- Persistent header (name, nav, IST clock) and the transition overlay are **siblings of the barba container** — they never re-render.
- **Nav active state:** at `DOMContentLoaded` and on every Barba `enter`, set `aria-current="page"` / a `.is-active` class on the link whose `data-page` matches `document.location.pathname.split('/').pop()` (or 'index' default).
- Each page opens with its own intro reveal; content must be visible by default (reveal classes only *add* motion — no `opacity:0` without a `.no-motion` guard).

## 3. Canonical `app.js` wiring

```js
const REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)');
const TITLES  = { 'index.html': 'shivam yadav — backend & ai engineer',
                  'work.html':  'shivam yadav — work',
                  'contact.html':'shivam yadav — say hi' };

/* ---------- gentle reveal (scoped, fresh per init) ---------- */
let revealIO = null;
function initReveals(scope) {
  if (revealIO) revealIO.disconnect();
  revealIO = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add('in'); revealIO.unobserve(e.target); }
  }, { threshold: 0.15 });
  scope.querySelectorAll('[data-reveal]').forEach((el) => revealIO.observe(el));
}

/* ---------- page-specific init: EXACTLY ONE idempotent function ---------- */
function pageInit(scope) {
  // scope = the barba container (or document.body on first load)
  // 1. initReveals(scope)
  // 2. per-world interactions (terminal typer, cat, filters, sound), all
  //    using scope.querySelectorAll(...) and guarded so double init can't duplicate listeners
}

/* ---------- IST clock (persistent, init ONCE on document) ---------- */
function initClock() {
  const el = document.querySelector('.clock'); if (!el || el.dataset.live) return;
  el.dataset.live = '1';
  const fmt = new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' });
  const tick = () => { el.textContent = fmt.format(new Date()) + ' IST'; };
  tick(); setInterval(tick, 1000);
}

/* ---------- Lenis ---------- */
let lenis = null;
function startLenis() {
  if (lenis) { lenis.destroy(); lenis = null; }
  if (REDUCED.matches) return;
  lenis = new Lenis({ lerp: 0.11, wheelMultiplier: 1 });
  const raf = (t) => { lenis && lenis.raf(t); lenis && requestAnimationFrame(raf); };
  requestAnimationFrame(raf);
}
function scrollToTop(immediate = true) { window.scrollTo({ top: 0, behavior: 'auto' }); }
function anchorScroll(hash) {
  const el = document.querySelector(hash); if (!el) return false;
  if (lenis) lenis.scrollTo(el, { offset: -90, duration: 1 }); else el.scrollIntoView({ behavior: REDUCED.matches ? 'auto' : 'smooth' });
  return true;
}
document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href^="#"]'); if (!a) return;
  if (anchorScroll(a.getAttribute('href'))) e.preventDefault();
});

/* ---------- nav active state ---------- */
function setNav() {
  const file = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('[data-page]').forEach((a) => {
    const on = (a.dataset.page + '.html') === file;
    a.classList.toggle('is-active', on); if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  });
}

/* ---------- boot + Barba ---------- */
initClock(); setNav();
const REFRESH = (/^file:/.test(location.protocol)); // file:// → no XHR; native nav
window.addEventListener('DOMContentLoaded', () => {
  startLenis(); pageInit(document.body);
  if (!window.barba || REFRESH) return; // graceful no-Barba mode
  barba.init({
    preventRunning: true,
    transitions: [
      { name: 'WORLD-WIPE-TYPE', // ← name per world
        async leave(target) {
          const done = new Promise((res) => setTimeout(res, REDUCED.matches ? 40 : 620));
          document.documentElement.classList.add('wipe-out'); // CSS drives the per-world wipe on .overlay + content
          await done;
        },
        async enter(target) {
          scrollToTop(); startLenis();
          const file = (target.next.url && target.next.url.path) || 'index.html';
          await new Promise((res) => setTimeout(res, REDUCED.matches ? 40 : 620)); // cover-in time
          document.documentElement.classList.remove('wipe-out');
          document.documentElement.classList.add('wipe-in');
          setNav();
          titleSwap(file);
          pageInit(target.next.container);
          setTimeout(() => document.documentElement.classList.remove('wipe-in'), 800);
        },
      },
    ],
  });
});
function titleSwap(file) { if (TITLES[file]) document.title = TITLES[file]; }
```

Notes: `startLenis` between pages is fresh (Barba swapped the scrollable). Scroll restoration: `scrollToTop()` on enter. Reduced motion: all transition waits collapse to 40 ms, all typers render instantly, cats idle-animate never.

## 4. Poster transition CSS pattern

```css
[data-transition] { position: fixed; inset: 0; z-index: 90; pointer-events: none; opacity: 0; }
html.wipe-out [data-transition] { opacity: 1; pointer-events: all; animation: cover-out 620ms var(--ease) forwards; }
html.wipe-in  [data-transition] { opacity: 1; animation: cover-in 620ms var(--ease) forwards; }
html.wipe-out main .swap-out { animation: sink-out 560ms var(--ease) forwards; }
html.wipe-in  main .swap-in  { animation: rise-in 560ms var(--ease) forwards; }
```
The `.overlay` element carries the poster sheet transition. `--ease: cubic-bezier(0.22, 1, 0.36, 1)`.

## 5. Craft-floor absolutes (binding; the detector hunts these)

- **Contrast:** body ≥4.5:1 on every surface; placeholder/muted text is tinted from the world's hue, never pure gray.
- **No kicker/eyebrow labels above headings** (the ban). Headings carry their own weight. NO "01/02/03" section numbers.
- **No same-size icon+heading+text card grids** as page structure; no nested cards. Project rows are rows/ledger lines/poster proofs — not unified stat cards.
- **No gradient text.** Emphasis = weight/size. No colored 1px+ borders as fake hierarchy, no glass-blur decoration (glass only where a world's material literally is glass), no sparkles/progress rings for content.
- **Type:** body measure 65–75ch; display ≤6rem (the poster scale may exceed this, with a 2.5vw minimum on mobile); tracking floor −0.04em; real copy must not overflow at 375px, 768px, 1280px.
- **Motion:** ONE authored moment per page + the Barba transition; exponential ease-out; elements visible by default; `prefers-reduced-motion` honored everywhere.
- **Browser surfaces themed:** `::selection`, `:focus-visible`, scrollbar (webkit + scrollbar-color), caret color, underline offsets, tabular numerals where columns exist.
- **Icons:** authored inline SVG only; no emoji anywhere; monospace only for code/data/prompt matter, never as decoration on prose.
- **Cat:** the site has a findable, living cat sticker. It is drawn in CSS/SVG, never an image file or emoji, and never blocks text or focus order; `aria-hidden="true"` on decorative art plus a visible non-cat equivalent of the interaction's meaning.
- **Copy:** controls name their action; empty/filter states say what to do ("no rust projects — loosen the filter"); no marketing fluff.
- **States everywhere:** hover, focus, disabled, active filter, empty list. Every page works at 375px width.
- Deep shadow ban exception: offset-block shadows are allowed in the poster design, where they are the depth system.

## 6. Poster art direction

| Element | Poster direction |
|---|---|
| Material | Warm paper with neo-brutalist spot-color ink |
| Fonts | Archivo Black, Archivo, and JetBrains Mono |
| Transition | Poster sheet drop with a cascading exit |
| Cats | Draggable ink sticker: dropping stamps the paper and meows; a small cursor-following cat greets it when they meet |

The quality bar carries the reference site's DNA: lowercase chapter headings,
stack chips, playful "still scrolling?" footer energy, stats-as-ledger, and
kinetic doubled-letter navigation.

Tokens to keep consistent: `--ease: cubic-bezier(0.22, 1, 0.36, 1)`; focus
ring = 2px offset outline in the poster accent; body text min 16px; sticky
header height ≤72px; sections separated by the poster's divider language (not
generic hr).
