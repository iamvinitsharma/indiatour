import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// PROTOTYPE: replace `site` with the production domain before launch.
export default defineConfig({
  site: 'https://www.example-india-journeys.com',
  trailingSlash: 'always',
  integrations: [sitemap()],
  image: { responsiveStyles: false },
  devToolbar: { enabled: false },
});
