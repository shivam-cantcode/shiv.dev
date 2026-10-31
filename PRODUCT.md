# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Static HTML/CSS/JS, no build step. Barba.js + Lenis via CDN (user-pinned tech). One risograph poster portfolio in `v4-poster/`: `index.html`, `work.html`, `contact.html`, `style.css`, and `app.js`. Inferred: no existing codebase, greenfield.

## Users

Primary: recruiters and hiring teams reviewing Shivam Yadav's full-stack development projects — looking for evidence of practical skills and clear communication. Secondary: developers who reach the site via GitHub/social, judging personality.

## Product Purpose

A personal portfolio that presents Shivam Yadav's projects with taste and life in it — the visitor should finish knowing what Shivam builds and how to get in touch. Success = a recruiter reaches contact within one visit, and a dev peer remembers the site.

## Positioning

A coder's portfolio that is itself a designed artifact — one risograph print world carrying the tejas.is-a.dev design DNA (lowercase chapter headings, kinetic doubled-letter nav, chip/tags, IST-clock meta, playful footer, command-driven "get in touch") through neo-brutalist paper, spot-color ink, an interactive cat sticker, and a cat cursor companion.

## Operating Context

Reference site: https://tejas.is-a.dev/ (user-provided design-language seed). Deploy context unknown — the site must work from any static host and `python3 -m http.server`. Fonts via Google Fonts CDN; Barba 2.10.3 + Lenis 1.3.11 via unpkg CDN. Project screenshots are user-supplied local assets; decorative illustrations are authored in SVG/CSS and the meow audio is a local asset. The interactive cat sticker and fine-pointer cat cursor are required, discoverable interactions.

## Capabilities and Constraints

- Real Barba.js page transitions between the 3 pages; Lenis smooth scroll on every page; JS must re-init per Barba container (`data.next.container`), not `document`.
- Project details and links come from the user's supplied project list; keep them swappable in the portfolio data file. Do not invent employment history.
- No stock/profile photos; optional project screenshots are user-supplied. No emoji as icons; icons authored SVG. Accessibility: focus states, reduced-motion respect, contrast floor.

## Brand Commitments

- Name: Shivam Yadav. Title: Full Stack Developer. Location: New Delhi, India (IST clock live in header).
- Pinned vibes: "coder", tejas.is-a.dev design language as DNA, interactive cat sticker and cat cursor companion.
- Pinned tech: Barba.js, Lenis, static no-build.

## Evidence on Hand

User supplied five full-stack project descriptions, technology lists, repository/demo links, and project image filenames on 2026-10-31. No work experience was supplied; the portfolio should remain project-focused.

## Product Principles

1. The artifact leads: the portfolio commits fully to its print-shop world; no generic portfolio in a costume.
2. Copy of a coder: lowercase voice, terminal-adjacent language, no marketing fluff.
3. The sticker cat and its cursor companion feel alive and reward interaction.
4. Motion is one authored moment per page + transitions, not scattered effects.

## Accessibility & Inclusion

Respect `prefers-reduced-motion` (disable typers/parallax, keep content visible). Keyboard-focusable transitions stays unbroken. Body text ≥4.5:1 contrast; decorative cat never blocks content or interaction.
