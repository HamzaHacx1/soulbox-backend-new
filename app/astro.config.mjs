// SoulBox web app. Static build: every page is plain files on the CDN, so the quiz never depends on the server.
// ASTRO_BASE lets the interim preview live under /app on the backend's Vercel project.
import { defineConfig } from 'astro/config';

export default defineConfig({
  output: 'static',
  base: process.env.ASTRO_BASE || '/',
  trailingSlash: 'ignore',
  build: { inlineStylesheets: 'auto', assets: '_astro' },
  compressHTML: true,
  vite: { build: { assetsInlineLimit: 0 } },
});
