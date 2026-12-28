// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { fileURLToPath } from 'node:url';

export default defineConfig({
  site: 'https://policeinparis.com',
  output: 'static',
  trailingSlash: 'never',
  build: { format: 'directory' },
  redirects: {
    '/press': '/pk',
  },
  integrations: [
    sitemap({
      filter: (page) => !/\/(thanks|404|pk|epk|press)(\/|$)/.test(new URL(page).pathname),
      serialize(item) {
        if (new URL(item.url).pathname === '/') item.url = 'https://policeinparis.com';
        return item;
      },
    }),
  ],
  vite: { plugins: [tailwindcss()], resolve: { alias: { '@site': fileURLToPath(new URL('./src', import.meta.url)) } } },
});
