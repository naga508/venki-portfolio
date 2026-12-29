# venki.dev Portfolio

Single-page developer portfolio for Naga Venkat Marneni. Terminal / git-log theme,
built with Next.js 14 (App Router), plain React, and plain CSS. No backend; it
exports to static HTML.

## Run locally
```bash
npm install
npm run dev
```
Then open http://localhost:3000 (needs Node.js 18.17+).

## Edit
- `app/page.jsx`: hero, git-log timeline, work, projects, and education.
- `content/posts.js`: blog posts.
- `app/globals.css`: the theme. The `:root` variables at the top control colors
  (`--green` is the cyan accent, `--amber` the git-log hash color).

## Deploy
Push to GitHub and import the repo at vercel.com (it auto-detects Next.js). For a
custom domain, add `venki.dev` under Project, Settings, Domains and set the DNS
records Vercel shows.
