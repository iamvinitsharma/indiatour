import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// PROTOTYPE: replace `site` with the production domain before launch.
// For the GitHub Pages preview the workflow sets SITE_URL and BASE_PATH (the site lives at /indiatour/).
export default defineConfig({
  site: process.env.SITE_URL || 'https://www.example-india-journeys.com',
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'always',
  integrations: [sitemap()],
  image: { responsiveStyles: false },
  devToolbar: { enabled: false },
});
