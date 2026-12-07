# Selling Without a Tie (Astro + EmDash on Cloudflare)

Landing page and blog for Selling Without a Tie, a free workshop with Bryan Durkin. EmDash CMS on Astro, Cloudflare Workers with D1 (content) and R2 (media). Same setup and design system as MVPTeamPro/mvp-teampro-astro (mvpteampro.com).

## Content rule
All visible page text lives in EmDash and is editable in the admin (/_emdash/admin). Never hard-code page words in .astro files. src/content/ holds the approved default copy that seeds each entry and shows when a field is empty. After changing a file in src/content/, run `npm run seed` to rebuild seed/seed.json.

## What editors change in the admin
- Workshop Page (collection `workshop`, entry `selling-without-a-tie`): event date, time, format, duration, seat limit, registration link, and every headline and paragraph on the landing page.
- Site Settings (collection `site_info`, entry `main`): site name, footer text, blog title and intro.
- Blog Posts (collection `posts`) at /blog and /blog/[slug].
- Footer menu (menu `footer`).

## Registration
The GHL form "Selling Without a Tie - Dec 18 Registration" (Springboard sub-account, form ID in the Workshop Page `registration_form_id`) is embedded in the closing section (#register), and every "Reserve My Free Seat" button scrolls to it. Submissions, the `swat-dec18` tag, confirmation emails and reminders are handled in GHL. If `registration_url` is set instead, the buttons go to that page. With neither, a "registration opens soon" note shows. Never fake a successful registration.

## Design
src/styles/site.css is copied from mvpteampro.com unchanged. Page-specific sections are in src/styles/workshop.css (.w-*) and use only site.css tokens. Manrope is served from this site via @fontsource.

## Search engines
src/utils/site-url.ts: `LAUNCHED = false` keeps every address noindexed (header and robots.txt). Set it to true only when the event details and registration form are final.

## Rules
- No invented facts, numbers or testimonials. No em dashes in page text.
- 2027 is the sales-plan year, not the event date.
- Never deploy or push without Bryan's approval.

## Commands
```bash
npm install
npm run dev      # http://localhost:4321, admin at /_emdash/admin
npm run seed     # rebuild seed/seed.json from src/content/
npm run deploy   # build + wrangler deploy
npx emdash seed seed/seed.json   # load starter content into a fresh database
```
