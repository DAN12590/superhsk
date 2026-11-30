/** The site speaks the app's ten languages. English is the default, at the root. */
export const LANGS = ['en', 'es', 'pt', 'fr', 'de', 'it', 'pl', 'vi', 'th', 'id'] as const;
export type Lang = (typeof LANGS)[number];
/** The other pages exist in English and Spanish; the other languages link to the English ones. */
export type DocLang = 'en' | 'es';
export type Page = 'home' | 'method' | 'levels' | 'faq' | 'privacy' | 'terms' | 'legal';

export const EMAIL = 'danapps.dev@gmail.com';

/** A path inside the site, with the site base. */
export const url = (path = '') => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path}`;

export const docLang = (lang: Lang): DocLang => (lang === 'es' ? 'es' : 'en');

const docs: Record<DocLang, Record<Exclude<Page, 'home'>, string>> = {
  en: { method: 'method/', levels: 'levels/', faq: 'faq/', privacy: 'privacy/', terms: 'terms/', legal: 'legal/' },
  es: { method: 'es/metodo/', levels: 'es/niveles/', faq: 'es/preguntas/', privacy: 'es/privacidad/', terms: 'es/terminos/', legal: 'es/aviso-legal/' },
};

/** Where a page lives for a language. */
export const route = (lang: Lang, page: Page) =>
  page === 'home' ? (lang === 'en' ? '' : `${lang}/`) : docs[docLang(lang)][page];

/** The language each page is written in, for `lang` and hreflang. */
export const pageLangs = (page: Page): readonly Lang[] => (page === 'home' ? LANGS : ['en', 'es']);

/** The pages in the header menu, in order. */
export const NAV = ['home', 'method', 'levels', 'faq', 'privacy'] as const;
