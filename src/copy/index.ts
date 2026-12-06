import type { Lang } from '../i18n';
import type { Copy } from './en';
import en from './en';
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

export const copy: Record<Lang, Copy> = { en, es, pt, fr, de, it, pl, vi, th, id, ar, ko, ja };
export type { Copy };
