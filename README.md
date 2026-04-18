# Portfolio

Personal portfolio site for **sreekanthpayyavula.com**. Next.js (App Router, TypeScript), content stored as MDX files in the repo, hosted on Netlify. No database, no backend.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Editing content

- **Projects** live in [`content/projects/*.mdx`](content/projects). Each file is one project; frontmatter drives the card.
- **Writing** lives in [`content/writing/*.mdx`](content/writing). Frontmatter for metadata, MDX body for the eventual long-form essay.

Add a file, fill in frontmatter, commit. Netlify redeploys on push to `main`. That's the whole editorial workflow.

Required frontmatter:

**Projects**
```yaml
---
title: Project name
order: 1                # lower = appears first on /projects
tags: [Product, AI]
summary: "One sentence."
details: "An optional paragraph of extended context rendered on the card."
liveUrl: https://example.com     # optional
repoUrl: https://github.com/...  # optional
---
```

**Writing**
```yaml
---
title: "Essay title."
publishedAt: "2026-02-14"
kind: essay             # essay | note | talk
readMinutes: 8
excerpt: "One or two sentences for the index page."
---
```

## Deploy

Git-driven: push to `main` and Netlify rebuilds. For ad-hoc deploys:

```bash
npm install -g netlify-cli
netlify login
netlify link            # one-time — connects this repo to your Netlify site
netlify deploy --build --prod
```

Config is in [`netlify.toml`](netlify.toml). No environment variables required.

## Stack

- Next.js 15, React 19, TypeScript
- `gray-matter` for frontmatter, `zod` for validation
- CSS Modules + custom properties for design tokens
- Netlify (`@netlify/plugin-nextjs` runtime)
