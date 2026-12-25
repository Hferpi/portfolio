// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://hferpi.com',
  vite: {
    plugins: [tailwindcss()]
  },

  integrations: [
    // /console/ lleva noindex: no debe aparecer en el sitemap
    sitemap({ filter: (page) => !page.includes('/console') })
  ]
});