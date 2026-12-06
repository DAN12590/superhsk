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
import ar from './ar';
import ko from './ko';
import ja from './ja';

export const docCopy = { en, es, pt, fr, de, it, pl, vi, th, id, ar, ko, ja } satisfies Partial<Record<Lang, DocCopy>>;
export const DOC_LANGS = Object.keys(docCopy) as (keyof typeof docCopy)[];
