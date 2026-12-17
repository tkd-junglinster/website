import { ui, defaultLang, type Lang, type UiKey } from './ui';

/**
 * The belt exam practice quiz puts its language at the END of the address
 * (/practice/en, /practice/de) and has no French version. /practice/ on its
 * own is a page for choosing the language.
 */
const PRACTICE = '/practice';
const isPracticePath = (pathname: string) =>
  pathname === PRACTICE || pathname.startsWith(`${PRACTICE}/`);

/** Work out the current language from the page URL (e.g. /en/about -> 'en'). */
export function getLangFromUrl(url: URL): Lang {
  const segments = url.pathname.split('/').filter(Boolean);
  const first = segments[0];
  if (first && first in ui) return first as Lang;
  // Practice pages: /practice/de -> 'de'.
  const last = segments.at(-1);
  if (isPracticePath(url.pathname) && last && last in ui) return last as Lang;
  return defaultLang;
}

/** Address of the practice quiz for a site language (French -> the chooser). */
export function practicePath(lang: Lang): string {
  return lang === 'fr' ? `${PRACTICE}/` : `${PRACTICE}/${lang}`;
}

/** Returns a translation function `t('some.key')` for the given language. */
export function useTranslations(lang: Lang) {
  return function t(key: UiKey): string {
    return ui[lang][key] ?? ui[defaultLang][key];
  };
}

/**
 * Swap the language segment of a path so the language switcher can link to
 * the same page in another language (e.g. /fr/about + 'en' -> /en/about).
 */
export function getLocalizedPath(pathname: string, targetLang: Lang): string {
  if (isPracticePath(pathname)) return practicePath(targetLang);
  const segments = pathname.split('/');
  if (segments[1] && segments[1] in ui) {
    segments[1] = targetLang;
  } else {
    segments.splice(1, 0, targetLang);
  }
  const path = segments.join('/');
  return path === '' ? `/${targetLang}/` : path;
}

/** Build a path within the current language (e.g. lang 'fr', 'about' -> /fr/about). */
export function localePath(lang: Lang, path = ''): string {
  return path ? `/${lang}/${path}` : `/${lang}/`;
}
