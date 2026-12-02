import { cookies, headers } from 'next/headers';
import { DEFAULT_LOCALE, LOCALE_COOKIE, isLocale, type Locale } from './i18n';

/**
 * The visitor's language: the `lang` cookie set by the selector, otherwise
 * the browser's first preferred language (Spanish → es, anything else → en).
 */
export async function getLocale(): Promise<Locale> {
  const saved = (await cookies()).get(LOCALE_COOKIE)?.value;
  if (isLocale(saved)) return saved;

  const preferred = (await headers()).get('accept-language')?.split(',')[0]?.trim().toLowerCase() ?? '';
  if (preferred.startsWith('es')) return 'es';
  return DEFAULT_LOCALE;
}
