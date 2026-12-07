// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://delos31.com',
  trailingSlash: 'always',
  redirects: { '/adhesion/': '/contact/' },
  integrations: [sitemap()],
});
