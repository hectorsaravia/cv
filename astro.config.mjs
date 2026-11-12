// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

// Inline theme script (is:inline) is not hashed automatically by Astro CSP.
const themeInitHash = `sha256-${createHash('sha256')
  .update(readFileSync(new URL('./src/scripts/theme-init.js', import.meta.url)))
  .digest('base64')}`;

// https://astro.build/config
export default defineConfig({
  site: 'https://hectorsaravia.info',
  output: 'static',
  // No code blocks in content; Shiki's inline styles conflict with CSP.
  markdown: { syntaxHighlight: false },
  security: {
    csp: {
      directives: [
        "default-src 'self'",
        "img-src 'self' data:",
        "font-src 'self'",
        "connect-src 'self'",
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'none'",
        'upgrade-insecure-requests',
      ],
      scriptDirective: {
        hashes: [/** @type {any} */ (themeInitHash)],
      },
    },
  },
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
