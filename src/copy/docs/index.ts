import type { Lang } from '../../i18n';
import en, { type DocCopy } from './en';
import es from './es';
import pt from './pt';
import fr from './fr';
import de from './de';
import it from './it';

export const docCopy = { en, es, pt, fr, de, it } satisfies Partial<Record<Lang, DocCopy>>;
export const DOC_LANGS = Object.keys(docCopy) as (keyof typeof docCopy)[];
