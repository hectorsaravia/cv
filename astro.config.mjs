// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import cloudflare from '@astrojs/cloudflare';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://hectorsaravia.info',
  adapter: cloudflare(),
  integrations: [
    sitemap({
      filter: (page) => !page.includes('robots.txt'),
      changefreq: 'monthly',
      priority: 1,
      lastmod: new Date(),
      namespaces: {
        news: false,
        xhtml: false,
        image: false,
        video: false,
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()]
  }
});