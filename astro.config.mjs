import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

/** Pages kept out of search results (noindex, or a redirect to one): the legal pages. */
const HIDDEN = /\/(privacy|terms|legal|es\/privacidad|es\/terminos|es\/aviso-legal)\/?$/;

export default defineConfig({
  site: 'https://superhsk.danapps.dev',
  base: '/',
  trailingSlash: 'ignore',
  integrations: [sitemap({ filter: (page) => !HIDDEN.test(page) })],
});
