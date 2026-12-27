// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { fileURLToPath } from 'node:url';

export default defineConfig({
  site: 'https://badgrub.ru',
  output: 'static',
  trailingSlash: 'never',
  build: { format: 'directory' },
  redirects: {
    '/press': '/epk',
  },
  integrations: [
    sitemap({
      filter: (page) => !/\/(thanks|404)\/?$/.test(new URL(page).pathname),
    }),
  ],
  vite: { plugins: [tailwindcss()], resolve: { alias: { '@site': fileURLToPath(new URL('./src', import.meta.url)) } } },
});
