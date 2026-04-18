# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Architecture

Single Next.js (App Router, TypeScript) app. All content — projects and writing — lives as MDX files in the repo. **No database, no backend, no API.** Server components read from the filesystem at build/request time; pages are prerendered as static HTML.

```
app/                      Next.js App Router pages
  layout.tsx              Root layout — loads next/font/google (Instrument Serif, Inter, JetBrains Mono)
  page.tsx                Home — hero, § 01 Recent Work, § 02 From the Desk, § 03 The Dossier
  projects/page.tsx       /projects — featured + grid, reads lib/projects.ts
  writing/page.tsx        /writing  — editorial index, reads lib/writing.ts
  globals.css             Design tokens + .ink-link / .lift / .dropcap / .mono utilities
components/Masthead.tsx   Shared masthead (server component, don't client-ify)
content/
  projects/*.mdx          One file per project — frontmatter is the card
  writing/*.mdx           One file per post — frontmatter is metadata, body is future long-form
lib/
  projects.ts             fs + gray-matter + zod reader for content/projects
  writing.ts              fs + gray-matter + zod reader for content/writing
```

### Content is files, not a database
The editorial surface area is small and owner-edited (~5 projects, ~4 essays, updated rarely). Files in git beat any database on this scale: version history is automatic, preview deploys get new content for free, and the deploy is a single static Next build with no Python runtime, no connection pool, no cold starts.

If a web editor ever matters: layer **Keystatic** on top of the same files. It commits back via the GitHub API without changing the content shape.

### How `lib/projects.ts` and `lib/writing.ts` work
Both readers:
1. `fs.readdirSync()` the relevant `content/*` directory
2. Parse each `.mdx` with `gray-matter` (frontmatter + body)
3. Validate the frontmatter with a `zod` schema — a malformed file **fails the build loudly**, not silently
4. Return a sorted array (projects by `order` asc, posts by `publishedAt` desc)

The slug comes from the filename. Don't add a `slug` frontmatter field — it would drift from the filename.

### Project ordering
`order` in project frontmatter is an integer; lower appears first on `/projects`. Default is `100` if omitted, which sends new entries to the back until promoted. The first project after sort is rendered as the featured article (dropcap lede, double rule above, larger headline).

### Why no `api/`, no MongoDB, no rewrites
An earlier revision had FastAPI + Atlas + a `vercel.json` with `/api/*` rewrites. All of it got removed when content moved to files — there are no API routes to rewrite, no Python function to deploy, no Mongo client to manage. `next build` produces the whole backend.

## Common commands

```bash
npm install
npm run dev          # dev server on :3000
npm run typecheck    # tsc --noEmit
npm run lint         # next lint
npm run build        # static production build
```

No `.env.local` is required for development or deployment.

## Deployment

Hosted on **Netlify** via the official `@netlify/plugin-nextjs` runtime. Config lives in `netlify.toml` at the repo root (build command, Node 20 pin, plugin registration — publish dir is auto-detected, don't set it manually).

The normal workflow is Git-driven: push to `main`, Netlify rebuilds. For ad-hoc deploys with the CLI:

```bash
npm install -g netlify-cli   # one-time
netlify login                # one-time
netlify link                 # one-time — connects repo to site
netlify deploy --build       # preview deploy
netlify deploy --build --prod  # production
```

Custom domain `sreekanthpayyavula.com` points at Netlify's nameservers (registrar stays at Network Solutions). Let's Encrypt SSL is auto-provisioned by Netlify once DNS propagation completes.

## Design direction

Intentional blend of **Apple** product-page scale, **NYT** front-page editorial typography, **Lynn Fisher** art-directed sections, **Lee Robinson** integrated-publication flow, **Rauno Freiberg** state-transition polish, and **Brittany Chiang** disciplined monospace meta. The hybrid is load-bearing — do not dilute it with a generic UI kit, Tailwind utility spray, shadcn components, or a "dashboard" look.

### Palette & type (light paper)
- Warm cream ground (`--color-paper`) with a slightly deeper band (`--color-paper-deep`) used to differentiate sections. Near-black ink, muted grays for hairlines, editorial red as the only accent. All oklch; tokens in `app/globals.css`.
- Three font families via `next/font/google`, exposed as CSS variables so the cascade is driven by design tokens, not hardcoded stacks:
  - `--font-serif` = **Instrument Serif** — all display, headlines, ledes, emphasis
  - `--font-sans` = **Inter** — body prose
  - `--font-mono` = **JetBrains Mono** — every piece of meta (dates, tags, section numbers, contact rows, byline)
- System `-apple-system` / `Segoe UI` remain in the fallback chain. Never hardcode `font-family: ...` — always reference the variables.

### Signature elements
- Kickers in accent-red, uppercase, wide tracking (see `.kicker`-style classes in module CSS). `§ 01 — Section Name` labels in mono.
- Rules stack: 3px double rule above section headers, thin hairlines between items, an editorial byline row (`By <strong>Name</strong> · Role · Date`) in mono.
- Dropcap on lead paragraphs via the `.dropcap` utility in `globals.css`. Headlines in italic serif for emphasis, not color.
- Brittany-style **monospace meta everywhere**: use `.mono` utility or local mono blocks for dates, tags, section numbers, file metadata, contact keys. Body and headlines stay serif/sans — mono is reserved for data and small signals.

### Layout & rhythm
- **Lynn Fisher — art-direct each section.** Every section on the home page has a distinct register. Hero is centered editorial, Recent Work is asymmetric feature-grid, From the Desk sits on `--color-paper-deep` for a visible rhythm break, The Dossier is two-column prose+data. Do not let sections collapse into one repeated `kicker+headline+body` shape.
- **Lee Robinson — one publication.** Home surfaces **three** routes — `/projects`, `/writing`, `mailto:` — as three sections of the same masthead, not as separate apps. Nav on every page lists Work · Writing · Contact. When adding a new surface, fold it into the masthead and the home index.
- Hero headline clamps up to ~9rem — the Apple half of the equation. Don't shrink it.

### Motion & states (Rauno thread)
- Global utilities in `globals.css`:
  - `.ink-link` — animated underline reveals on hover/focus, color tweens to accent. Use on **every** text link (nav, back, CTA, meta links).
  - `.ink-link--muted` — variant where the underline is already visible (for list rows and inline links where the reveal would be too noisy).
  - `.lift` — 2px translateY on hover, for cards/items.
- Keep motion compositor-friendly (`transform`, `opacity`). No marquee/parallax/spring libs unless justified. `prefers-reduced-motion` is respected in `globals.css` — do not regress this.
- Focus-visible styling is global (accent outline + offset). Don't remove it from individual components.

### Rules of engagement
- No dark mode by default. Paper-first. If dark mode is requested later, design both themes intentionally — not `filter: invert`.
- Component styles use CSS Modules colocated with the component/page (`*.module.css`). Global design tokens and interaction utilities stay in `app/globals.css`.
- When adding a page, lead with the masthead + kicker + serif headline + rule stack. The visual grammar should feel continuous from page to page.
- When adding a link, reach for `.ink-link`. When adding meta (date, tag, number, byline), reach for mono. When adding a new section, art-direct it — don't copy the previous section's shape.
- When adding a project or essay, create the MDX file and commit. Don't add a DB, don't add a CMS, don't add an API. Re-read "Content is files, not a database" above before wavering.
