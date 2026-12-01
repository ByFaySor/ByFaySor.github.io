// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // Dominio personalizado publicado en GitHub Pages.
  site: 'https://faysor.com',
  // El sitio se sirve en la raíz del dominio.
  base: '/',
  trailingSlash: 'always',
  // Genera HTML estático optimizado para SEO y para lectores de IA.
  build: {
    inlineStylesheets: 'auto',
  },
  // Internacionalización: español por defecto (raíz) e inglés en /en/.
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'es',
        locales: {
          es: 'es-VE',
          en: 'en-US',
        },
      },
    }),
  ],
});
