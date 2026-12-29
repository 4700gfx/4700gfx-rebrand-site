# 4700gfx.org (Next.js)

The 4700 GFX Studios website, built from the approved Blueprint design (v6, approved Dec 25, 2026).

## What's here
- `app/` routes: `/`, `/work`, `/work/[slug]` (5 case studies), `/services`, `/pricing`, `/about`, `/audit`, `/book`, `/checklist`, `/contact`, `/insights`, `/insights/[slug]`, `/privacy`, `/terms`, plus a 404, `sitemap.xml`, `robots.txt`, icons and a sharing image.
- `content/` each page's markup from the design. Case studies are pre-rendered at build so their text is in the HTML.
- `public/assets/` the design's CSS (bp.css + pages.css as site.css) and shared script (bp.js as core.js); `public/js/pages/` each page's animation script; `public/js/lead.js` sends forms.
- `app/api/lead` takes the audit, contact and checklist forms and passes them to Formspree, which emails them.
- `public/img/s/` and `public/img/g/s/` hold 720px copies of each image for phones; `python3 tools/phone-images.py` remakes them after an image changes.
- `tools/` regenerates `content/` and `public/` from the design folder (`build-from-design.sh <design dir> <app dir>`) and checks pages in headless Chrome.

## Run it
```
npm install
npm run build && npm start
```

## Go live on Vercel
`vercel.json` sets the framework to Next.js (the Vercel project was set up for the old Vite site) and turns off deploys for the old `nextjs-site` branch. `main` deploys to production.

1. Push this folder to a private GitHub repo.
2. In Vercel: Add New > Project > import the repo (framework: Next.js, no settings to change).
3. Optional environment variable: `FORMSPREE_FORM_ID` = the id from your Formspree form URL (formspree.io/f/<id>). Without it the forms use `mldrwalo`, the 4700 GFX site form.
4. Deploy, check the preview link, then add the domain 4700gfx.org under Settings > Domains and update DNS as Vercel shows.

## Before launch
Fill or remove the dashed placeholders: origin story and founder photo (About), audit turnaround (Audit), Calendly link and call length (Book), real checklist pages (Checklist), business email and phone (Contact), final posts (Insights), legal text and dates (Privacy, Terms), the two "to add" case study details, the Scale payment plan (4 x $625 or 4 x $500), and the TikTok, Facebook and Threads links in the footer (Instagram points to @4700gfx). The legal name reads "4700 GFX Studios"; rebuild with `LEGAL_NAME="4700 GFX Studios LLC"` once the LLC is active.
