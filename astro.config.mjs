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
  // SmartLang is discontinued; keep its old URL working.
  redirects: {
    '/translate': '/products/#smartlang',
  },
});
