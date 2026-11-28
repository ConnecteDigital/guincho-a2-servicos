import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://a2servicosguincho.com.br',
  trailingSlash: 'always',
  integrations: [sitemap()],
});
