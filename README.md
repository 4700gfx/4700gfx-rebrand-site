# 4700gfx.org (Next.js)

The 4700 GFX Studios website, built from the approved design ("4700 GFX website design", Dec 18, 2026).

## What's here
- `app/` routes: `/`, `/work`, `/work/[slug]` (5 case studies), `/services`, `/pricing`, `/about`, `/audit`, `/book`, `/checklist`, `/contact`, `/insights`, `/insights/[slug]`, `/privacy`, `/terms`, plus a 404, `sitemap.xml`, `robots.txt`, icons and a sharing image.
- `content/` each page's markup from the design. The home page and case studies are pre-rendered at build so their text is in the HTML.
- `public/assets/` the design's CSS and shared script; `public/js/pages/` each page's animation script; `public/js/lead.js` sends forms.
- `app/api/lead` takes the audit, contact and checklist forms and passes them to Formspree, which emails them.
- `tools/` regenerates `content/` and `public/` from the design folder (`build-from-design.sh`) and checks pages in headless Chrome.

## Run it
```
npm install
npm run build && npm start
```

## Go live on Vercel
`vercel.json` turns off automatic Vercel deploys for the `nextjs-site` branch, so pushes here don't build on the old site's Vercel project. Remove that line (or point a new Vercel project at this branch) when you're ready to deploy.

1. Push this folder to a private GitHub repo.
2. In Vercel: Add New > Project > import the repo (framework: Next.js, no settings to change).
3. Environment variable: `FORMSPREE_FORM_ID` = the id from your Formspree form URL (formspree.io/f/<id>). Without it the forms show "That didn't send".
4. Deploy, check the preview link, then add the domain 4700gfx.org under Settings > Domains and update DNS as Vercel shows.

## Before launch
Fill or remove the dashed placeholders: origin story and founder photo (About), audit turnaround (Audit), Calendly link and call length (Book), real checklist pages (Checklist), business email and phone (Contact), final posts (Insights), legal text and dates (Privacy, Terms), and the two "to add" case study details. The legal name reads "4700 GFX Studios"; rebuild with `LEGAL_NAME="4700 GFX Studios LLC"` once the LLC is active.
