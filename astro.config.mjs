import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://proteinomat.pt',
  i18n: {
    defaultLocale: 'pt',
    locales: ['pt', 'en'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
});
