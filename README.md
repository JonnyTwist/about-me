# Personal portfolio

An Astro site that will grow into a personal software developer portfolio. It is intentionally a small foundation rather than a finished portfolio: project, contact, and skills content can be added when it is ready.

## Development

Requires Node.js 22.23.4 or newer.

```sh
npm install
npm run dev
npm run check
npm run build
```

The site uses Astro's static output. No hosting provider or deployment adapter is configured.

## Project content

Add Markdown files under `src/content/projects/`. Each project needs a title and description. Optional fields are `featured` (defaults to `false`), `draft` (defaults to `false`), and `technologies` (defaults to an empty list). Draft entries are excluded from the homepage and generated project pages.

```md
---
title: Project title
description: A short, accurate project description.
featured: true
draft: true
technologies: []
---

Add project details here when they are ready to share.
```

Keep `draft: true` until the project details have been reviewed. The file name becomes the project URL slug.

## Structure

- `src/components/` — reusable page components
- `src/content/projects/` — project Markdown/MDX content
- `src/layouts/` — shared and project detail layouts
- `src/pages/` — homepage and statically generated project route
- `src/styles/` — global styles and design tokens
- `public/assets/` — static assets
