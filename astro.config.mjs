// @ts-check
import { defineConfig } from 'astro/config';

// Static marketing site. `npm run build` writes plain HTML/CSS to dist/,
// which any static host (Netlify, Vercel, Cloudflare Pages) can serve.
export default defineConfig({
  site: 'https://pinhighai.com',
  trailingSlash: 'ignore',
});
