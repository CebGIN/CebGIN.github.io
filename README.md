# cebrian-portfolio

Personal portfolio and process blog for **Cebrián Iriarte** — game developer & tools programmer.

Built with [Astro](https://astro.build) (static output), bilingual English/Spanish, no UI framework.

## What is inside

- **Home** (`/` EN, `/es/` ES): hero, featured projects, more projects, stack, about, latest writing, contact.
- **Blog** (`/blog/` EN, `/es/blog/` ES): process notes stored as Markdown in `src/content/blog/{en,es}/`.
- **CV downloads**: `public/cv/*.pdf` (generated from `~/Documentos/Papeles/CV/nuevo/generar_cv.py`).
- **Media slot**: `public/media/` for project videos and screenshots.

## Develop

Requires Node 22+ (currently installed at `~/.local/node-v22.12.0-linux-x64/bin`).

```bash
export PATH="$HOME/.local/node-v22.12.0-linux-x64/bin:$PATH"
npm install
npm run dev      # http://localhost:4321
npm run build    # static output in dist/
npm run preview
```

## Write a blog post

Create a Markdown file in `src/content/blog/en/` (English) or `src/content/blog/es/` (Spanish):

```md
---
title: "Post title"
description: "One-sentence summary shown in cards and meta tags."
date: 2026-12-20
tags: ["godot", "process"]
lang: en          # en | es
draft: false      # true = hidden from lists and routes
---

Your content here (Markdown).
```

The file name becomes the URL slug. Add an image with `![alt](/media/my-image.png)` after placing it in `public/media/`.

To add a video, place it in `public/media/` and embed it in Markdown or in a project card with:

```html
<video controls playsinline preload="metadata" poster="/media/my-poster.jpg" style="width:100%;border-radius:12px">
  <source src="/media/my-clip.mp4" type="video/mp4" />
</video>
```

## Deploy

### Cloudflare Pages (recommended)

- Connect the GitHub repo `CebGIN/cebrian-portfolio`.
- Framework preset: **Astro** (or None).
- Build command: `npm run build` · Output directory: `dist`.
- Node version: 22.
- Custom domain: `cebrian.dev` (add the domain in Cloudflare, then Pages → Custom domains).
- Email routing: Cloudflare → Email → Email Routing → route `hola@cebrian.dev` to `iriarteN.cebrianG@gmail.com`.

### Vercel (alternative)

- Import the repo, framework **Astro**, build `npm run build`, output `dist`.
- Add domain `cebrian.dev` in Project → Settings → Domains.

Free fallback URLs before a custom domain: `https://cebrian.pages.dev` or `https://cebrian.vercel.app`.

## Pending placeholders

- `cebrian.dev` appears in CVs and metadata; deploy and attach the domain (or update those files) before sharing them widely.
- Project cards for **Resonancia**, **Iniciativa Pupitre** and others do not include screenshots/videos yet: see `MEDIA.md`.
- **Campre** case study and **Resonancia** process docs are intentionally omitted until permission is confirmed with the people involved.
