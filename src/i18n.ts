import { DOC_LANGS } from './copy/docs';

/** English is the default site language, at the root. */
export const LANGS = ['en', 'es', 'pt', 'fr', 'de', 'it', 'pl', 'vi', 'th', 'id', 'ar', 'ko', 'ja'] as const;
export type Lang = (typeof LANGS)[number];
export type DocLang = (typeof DOC_LANGS)[number];
export type Page = 'home' | 'method' | 'levels' | 'faq' | 'privacy' | 'terms' | 'legal';

export const EMAIL = 'danapps.dev@gmail.com';
export const GOOGLE_PLAY_URL = 'https://play.google.com/store/apps/details?id=io.github.dan12590.superhsk';

/** A path inside the site, with the site base. */
export const url = (path = '') => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path}`;

export const docLang = (lang: Lang): DocLang => DOC_LANGS.find((locale) => locale === lang) ?? 'en';

const spanishDocs = { method: 'es/metodo/', levels: 'es/niveles/', faq: 'es/preguntas/' };

/** Where a page lives for a language. */
export function route(lang: Lang, page: Page) {
  if (page === 'home') return lang === 'en' ? '' : `${lang}/`;
  if (page === 'privacy' || page === 'terms' || page === 'legal') return `${page}/`;

  const locale = docLang(lang);
  if (locale === 'es') return spanishDocs[page];
  return `${locale === 'en' ? '' : `${locale}/`}${page}/`;
}

/** The language each page is written in, for `lang` and hreflang. */
export function pageLangs(page: Page): readonly Lang[] {
  if (page === 'home') return LANGS;
  if (page === 'privacy' || page === 'terms' || page === 'legal') return ['en'];
  return DOC_LANGS;
}

/** The pages in the header menu, in order. */
export const NAV = ['home', 'method', 'levels', 'faq'] as const;
