import { en } from './en';
import { fr } from './fr';

/** Supported languages. The first is the default and lives at the site root. */
export const locales = ['en', 'fr'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'en';

export const dictionaries = { en, fr } satisfies Record<Locale, typeof en>;
export type Dict = typeof en;

/** BCP 47 tags for <html lang> and Open Graph. */
export const htmlLang: Record<Locale, string> = { en: 'en-GH', fr: 'fr' };
export const ogLocale: Record<Locale, string> = { en: 'en_GH', fr: 'fr_FR' };
export const languageName: Record<Locale, string> = { en: 'English', fr: 'Français' };

/** getStaticPaths for every page under src/pages/[...lang]/ */
export function langPaths() {
  return locales.map((l) => ({ params: { lang: l === defaultLocale ? undefined : l } }));
}

export function getLocale(param: string | undefined): Locale {
  return (locales as readonly string[]).includes(param ?? '') ? (param as Locale) : defaultLocale;
}

export function t(locale: Locale): Dict {
  return dictionaries[locale];
}

const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/**
 * Build a link to a page in a given language.
 * path is the page's language-neutral path, e.g. '/', '/about/', '/arms/farms/'.
 */
export function href(locale: Locale, path = '/'): string {
  const clean = '/' + path.replace(/^\/+/, '');
  const prefix = locale === defaultLocale ? '' : `/${locale}`;
  const out = `${base}${prefix}${clean}`;
  return out === '' ? '/' : out;
}

/** A link to a file in /public, with the base path. */
export function asset(path: string): string {
  return `${base}/${path.replace(/^\/+/, '')}`;
}

/** Strip base and language prefix from a URL pathname to get the neutral path. */
export function neutralPath(pathname: string): string {
  let p = pathname;
  if (base && p.startsWith(base)) p = p.slice(base.length);
  for (const l of locales) {
    if (l === defaultLocale) continue;
    if (p === `/${l}` || p.startsWith(`/${l}/`)) p = p.slice(l.length + 1);
  }
  if (!p.startsWith('/')) p = '/' + p;
  return p;
}
