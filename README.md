# Pinhigh AI website

Marketing site for Pinhigh AI, built with [Astro](https://astro.build). It compiles to plain static HTML and CSS: no database, no server, nothing to patch.

## Run it

```bash
npm install
npm run dev      # http://localhost:4321, reloads as you edit
npm run build    # writes the finished site to dist/
npm run preview  # serves dist/ to check the build
```

Needs Node 22 or newer.

## Where things live

| What | File |
| --- | --- |
| Company email, phone, nav links | `src/data/site.ts` |
| Homepage copy, leaks, metrics, prices | `src/data/home.ts` |
| Homepage layout | `src/pages/index.astro` |
| About us and mission statement | `src/pages/about.astro` |
| Audit request form | `src/components/ContactForm.astro` |
| Colors, fonts, all styling | `src/styles/global.css` |
| Logo mark | `src/components/Mark.astro`, `public/favicon.svg` |

Brand: Clubhouse green `#13251C`, Rough `#1A3026`, Brass `#C9A86A` (dark brass `#8A6A33` on ivory), Ivory `#F4F1E8`, Sage `#BCC6BE`. Manrope for headlines, Inter for body text, JetBrains Mono for labels. Fonts are self-hosted through Fontsource, so there are no Google Fonts calls.

Prices on the homepage are placeholders until confirmed. Email and phone are blank in `site.ts` and hidden until filled in.

## Deploying

Live at **https://pinhighai.netlify.app** (Netlify project `pinhighai`, free tier). The audit form uses Netlify Forms, so there is no backend.

This repository is public on purpose: Netlify's free plan won't build private repositories owned by a GitHub organization. Keep secrets out of it; put any keys in Netlify's environment variables instead.

To set it up again from scratch:

1. In Netlify, choose *Add new site → Import from Git* and pick `pinhighai/website`. Build settings come from `netlify.toml`.
2. Under *Forms*, turn on form detection, then add an email notification for the `audit` form.
3. Under *Domain management*, add `pinhighai.com` and follow the DNS steps.

Every push to `main` then redeploys automatically, and every pull request gets its own preview link.

Vercel or Cloudflare Pages also work for the pages themselves, but the form would need a service such as Formspree: change the form's `action` in `ContactForm.astro` to the service's URL and remove the `data-netlify` attributes.
