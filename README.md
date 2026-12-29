# venki.dev Portfolio (Next.js)

A single-page developer portfolio for Naga Venkat Marneni. Terminal / git-log
theme, dark cyan palette, built with **Next.js 14 (App Router)** and plain React
components. No database, no backend. It exports to fully static HTML.

## Stack
- Next.js 14 (App Router)
- React 18
- Plain CSS (`app/globals.css`), system monospace fonts, no UI library

## Project structure
```
app/
  layout.jsx      # <html> shell + page metadata
  page.jsx        # all content (hero, git-log, work, projects, education, footer)
  globals.css     # the whole theme
components/
  Nav.jsx         # sticky nav + scroll-spy active link ("use client")
next.config.mjs   # output: 'export' makes a static site
package.json
```

## Run locally
You need Node.js 18.17+ installed.
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Edit the content
Almost everything lives in `app/page.jsx`:
- `PROJECTS` array: add or remove projects.
- `COMMITS` array: the git-log timeline entries.
- The hero text, work cards, and education are written inline in the same file.
- Blog posts live in `content/posts.js`.
- Colors and spacing are in `app/globals.css` (see the `:root` variables at the top;
  `--green` is the cyan accent, `--amber` the git-log hash color).

## Deploy

### Option A: Vercel (same as the reference site, recommended)
1. Push this folder to a GitHub repo.
2. Go to vercel.com, "Add New Project", import the repo. Vercel auto-detects Next.js.
3. Deploy. Then in Project, Settings, Domains, add `venki.dev` and follow the DNS steps.

### Option B: Static host (Cloudflare Pages / Netlify / GitHub Pages)
Because of `output: 'export'`, a build produces a static site:
```bash
npm run build      # creates ./out
```
Upload the `out/` folder (drag-and-drop on Cloudflare Pages or Netlify), or push it
to a GitHub Pages branch. Point `venki.dev` at the host in its dashboard.

`.dev` domains require HTTPS, and all of the hosts above provide it automatically.
