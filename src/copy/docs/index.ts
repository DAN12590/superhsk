import type { Lang } from '../../i18n';
import en, { type DocCopy } from './en';
import es from './es';
import pt from './pt';
import fr from './fr';
import de from './de';
import it from './it';
import pl from './pl';
import vi from './vi';
import th from './th';
import id from './id';

export const docCopy = { en, es, pt, fr, de, it, pl, vi, th, id } satisfies Partial<Record<Lang, DocCopy>>;
export const DOC_LANGS = Object.keys(docCopy) as (keyof typeof docCopy)[];
