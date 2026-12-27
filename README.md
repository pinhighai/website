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
| Company email, phone, nav links, main button label | `src/data/site.ts` |
| Homepage copy, leaks, calculator examples, offers, FAQ | `src/data/home.ts` |
| Founders, bios and headshots | `src/data/team.ts`, photos in `public/team/` |
| Homepage layout | `src/pages/index.astro` |
| Hero golf hole drawing | `src/scripts/hole.ts` |
| Leak calculator | `src/components/Calculator.astro` |
| Sample audit report (made-up course) | `src/data/sampleAudit.ts`, `src/pages/sample-audit.astro` |
| About us and mission statement | `src/pages/about.astro` |
| Audit request form | `src/components/ContactForm.astro` |
| Email opt-out page and its confirmation | `src/pages/unsubscribe.astro`, `src/pages/unsubscribed.astro` |
| Colors, fonts, all styling | `src/styles/global.css` |
| Logo mark and icons | `src/components/Mark.astro`, `public/` (favicon, app icons, `og.png` share image) |
| Security headers, redirects | `netlify.toml` |
| Privacy policy, terms of use | `src/pages/privacy.astro`, `src/pages/terms.astro` |

Brand: Clubhouse green `#13251C`, Rough `#1A3026`, Brass `#C9A86A` (dark brass `#7B5D2B` on ivory, for contrast), Ivory `#F4F1E8`, Sage `#BCC6BE`. Manrope for headlines, Inter for everything else. Fonts are self-hosted through Fontsource (Latin subset only, declared and preloaded in `src/layouts/Base.astro`), so there are no Google Fonts calls.

No prices are shown: the homepage says once that everything after the audit is scoped first. Email and phone are blank in `site.ts` and hidden until filled in.

**Headshots:** drop a square photo (at least 400×400px, face centered) in `public/team/` and set `photo` for that person in `src/data/team.ts`. Until then a monogram tile is shown.

**Site address:** canonical links, share tags and the sitemap use Netlify's `URL` build variable, which is the site's primary domain. It's `pinhighai.netlify.app` today and switches to `pinhighai.com` automatically once that domain is set as primary in Netlify. Set `SITE_URL` in Netlify to override it.

**Form:** with JavaScript the form validates in place, sends in the background, shows a sending state and keeps what was typed if sending fails; without JavaScript it posts normally. Links can preselect the request type, e.g. `/?interest=website#contact` (values: `audit`, `website`, `ai`, `unsure`; older links with `public` or `private` select `ai`). Links from social pages can say where the visitor came from, e.g. `/?ref=instagram#contact`; it arrives with the form as `source`. `src/scripts/links.ts` carries `ref` from page to page and keeps section links from reloading the page, which would wipe the form and calculator.

**Unsubscribe form:** `/unsubscribe/` is linked from the footer of every outreach email. It is hidden from search engines and the site menu. Submissions land in Netlify under Forms > `unsubscribe`, separate from audit requests; mark each one as opted out in the prospect tracker within 10 business days. Keep the page working for at least 30 days after the last outreach email.

**Content Security Policy:** `netlify.toml` allows scripts only from the site itself, so don't add inline `<script>` tags or third-party scripts (analytics, chat widgets) without updating the policy.

## Security

This is a static site: no database, no login, no admin page and no server code, so most of the usual website-security checklist (admin URLs, plugin updates, firewalls for login pages) has nothing to attack here. What is in place:

- **HTTPS everywhere.** Netlify issues and renews the certificate automatically, for `pinhighai.com` too once it's attached. `netlify.toml` adds HSTS so browsers always use HTTPS, plus a strict Content Security Policy and other hardening headers.
- **Form spam.** The audit form has a hidden honeypot field, and Netlify Forms runs every submission through Akismet spam filtering. No CAPTCHA, which would mean loading Google scripts and adding tracking.
- **Updates.** Dependabot (`.github/dependabot.yml`) opens a weekly pull request when Astro or the fonts have updates, and security fixes right away. The `Build and check` workflow builds every pull request and fails on high-severity vulnerabilities.
- **Backups.** The code lives in GitHub (and every clone), and Netlify keeps every past deploy, so any version can be restored with one click under *Deploys*. Turn on email notifications for the `audit` form so every submission also lands in an inbox.
- **Privacy.** No cookies, analytics or third-party scripts, so no cookie banner is needed. If analytics are ever added, update the privacy policy and the CSP, and revisit whether a consent banner is required.

Account security lives outside this repository: two-factor authentication on GitHub, Netlify and the domain registrar, and domain privacy plus auto-renew at the registrar.

## Deploying

Live at **https://pinhighai.netlify.app** (Netlify project `pinhighai`, free tier). The audit form uses Netlify Forms, so there is no backend.

This repository is public on purpose: Netlify's free plan won't build private repositories owned by a GitHub organization. Keep secrets out of it; put any keys in Netlify's environment variables instead.

To set it up again from scratch:

1. In Netlify, choose *Add new site → Import from Git* and pick `pinhighai/website`. Build settings come from `netlify.toml`.
2. Under *Forms*, turn on form detection, then add an email notification for the `audit` form.
3. Under *Domain management*, add `pinhighai.com` and follow the DNS steps.

Every push to `main` then redeploys automatically, and every pull request gets its own preview link.

Vercel or Cloudflare Pages also work for the pages themselves, but the form would need a service such as Formspree: change the form's `action` in `ContactForm.astro` to the service's URL and remove the `data-netlify` attributes.
