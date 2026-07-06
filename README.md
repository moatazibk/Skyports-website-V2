# Sky Ports Corporate Website

The Sky Ports corporate website, built with React, Vite, and Tailwind CSS.

## Stack

- **Vite** — dev server and build tool
- **React 19** + **React Router** — component-based pages and client-side routing
- **Tailwind CSS v4** — utility-first styling, configured in `src/index.css` via `@theme`

## Getting started

```bash
npm install
npm run dev       # start the dev server
npm run build     # production build to dist/
npm run preview   # preview the production build locally
```

## Project structure

```text
src/
  components/     Header, Footer, Layout, Preloader, Reveal, Counter, ui.jsx (design-system primitives)
  context/        LanguageContext — EN/AR state, persisted to localStorage, plus the <T> translation helper
  lib/            config.js (SP_CONFIG — all contact/social/domain values), contact.js (form submission),
                  useDocumentHead (per-page title/canonical/OG/Twitter tags), nav.js (nav links)
  pages/          One component per route: Home, About, Services, Technology, Operations, Careers, Contact
public/
  assets/         Images, logos, favicon
  robots.txt, sitemap.xml, _redirects (Netlify), .htaccess (Apache)
vercel.json       Vercel SPA rewrite config
deploy/           Hosting config examples not shipped as static files (e.g. nginx.conf.example)
```

## Deployment — SPA refresh fallback

This app uses `react-router-dom`'s `BrowserRouter`, so the host must rewrite all paths to
`/index.html` or a direct refresh on `/about`, `/technology`, etc. will 404. Configs are included
for the common targets — use whichever matches your host, the others are inert:

- **Vercel** — `vercel.json` at the project root (rewrites already configured).
- **Netlify** — `public/_redirects` (copied to `dist/_redirects` on build).
- **Apache** — `public/.htaccess` (copied to `dist/.htaccess` on build).
- **Nginx** — `deploy/nginx.conf.example`; adapt `root`/`server_name` and drop the `location /` block
  into your server config.

## Bilingual content (EN/AR)

Every piece of copy is written inline as `<T en="..." ar="..." />`. The active language lives in
`LanguageProvider` (`src/context/LanguageContext.jsx`), persists to `localStorage`, and drives the
`lang`/`dir` attributes on `<html>` directly — so RTL layout (mirrored nav, flipped spacing, flipped
decorative accents) comes from Tailwind's `rtl:` variant and logical properties (`ps-`, `start-`, etc.)
rather than a parallel set of `body.lang-ar` overrides.

## Known items pending real business input

- `src/lib/config.js` (`SP_CONFIG`) holds the phone number, emails, address, Google Maps link,
  social links, and production domain in one place — all currently professional placeholders.
  Replace them there once Sky Ports confirms final values; nothing else in the app hardcodes them.
- The contact form (`src/pages/Contact.jsx` + `src/lib/contact.js`) currently submits via a
  `mailto:` link pre-filled with all fields, since no backend/CRM is available yet. Swap
  `submitInquiry()` in `src/lib/contact.js` for a real API call when one exists — it's the single
  integration point.
- The Careers page links to `CAREERS_URL` in `src/lib/nav.js` — confirm this is the permanent
  recruitment site before launch.
- Leadership section on the About page uses a general statement rather than named profiles —
  update it once approved names/titles/photos are available.
- Arabic and English currently share one URL per page (toggled client-side), with self-referencing
  `hreflang` tags as a minimal compromise. True independent Arabic search indexing would require
  serving `/ar/...` routes — a structural decision, not a quick patch.

## Suggested production steps

1. Confirm and fill in final values in `src/lib/config.js`.
2. Confirm the Careers redirect URL is final.
3. Connect `submitInquiry()` to a real backend/CRM if one becomes available.
4. Add official leadership names, titles, bios, and photos.
5. Review Arabic copy with an official corporate reviewer.
6. Decide on the Arabic URL/`hreflang` architecture before launch if organic Arabic search matters.
7. Confirm the production domain in `src/lib/config.js` matches `robots.txt`/`sitemap.xml`.
8. Run Lighthouse performance/accessibility checks before deployment.
