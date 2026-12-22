// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// The public address of the site. Netlify sets URL at build time to the
// site's primary domain (pinhighai.netlify.app today, pinhighai.com once the
// domain is attached), so canonical links, share tags and the sitemap follow it.
// SITE_URL overrides it if ever needed.
const site = process.env.SITE_URL || process.env.URL || 'https://pinhighai.netlify.app';

// Static marketing site. `npm run build` writes plain HTML/CSS to dist/.
export default defineConfig({
  site,
  // Netlify serves /about/ and redirects /about to it, so link with the slash.
  trailingSlash: 'always',
  build: {
    // Keep CSS and JS in files so the Content Security Policy can stay strict.
    inlineStylesheets: 'never',
  },
  vite: {
    build: { assetsInlineLimit: 0 },
  },
  integrations: [
    sitemap({
      filter: (page) => !/\/(thanks|unsubscribe|unsubscribed|404)\/?$/.test(page),
    }),
  ],
});
