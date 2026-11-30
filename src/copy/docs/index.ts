import type { Lang } from '../../i18n';
import en, { type DocCopy } from './en';
import es from './es';

export const docCopy = { en, es } satisfies Partial<Record<Lang, DocCopy>>;
export const DOC_LANGS = Object.keys(docCopy) as (keyof typeof docCopy)[];
