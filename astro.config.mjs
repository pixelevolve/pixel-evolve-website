import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://pixel-evolve.com',
  integrations: [
    tailwind(),
    sitemap(),
  ],
  output: 'static',
  // Redirects live in public/_redirects (real 301s on Cloudflare Pages).
});
