/**
 * Languages the tool pages are offered in. English pages live at the site
 * root; every other language under /{locale}/…, with the same slugs.
 */
export const LOCALES = ["en", "es", "pt-BR", "fr", "de", "it", "sv", "id", "hi"] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "en";

/** Locales served under a path prefix. */
export const PREFIXED_LOCALES = LOCALES.filter((locale): locale is Exclude<Locale, "en"> => locale !== DEFAULT_LOCALE);
export type PrefixedLocale = (typeof PREFIXED_LOCALES)[number];

type LocaleMeta = {
  /** Name in its own language, for the language switcher. */
  nativeName: string;
  /** Open Graph locale. */
  ogLocale: string;
};

export const LOCALE_META: Record<Locale, LocaleMeta> = {
  en: { nativeName: "English", ogLocale: "en_US" },
  es: { nativeName: "Español", ogLocale: "es_ES" },
  "pt-BR": { nativeName: "Português (Brasil)", ogLocale: "pt_BR" },
  fr: { nativeName: "Français", ogLocale: "fr_FR" },
  de: { nativeName: "Deutsch", ogLocale: "de_DE" },
  it: { nativeName: "Italiano", ogLocale: "it_IT" },
  sv: { nativeName: "Svenska", ogLocale: "sv_SE" },
  id: { nativeName: "Bahasa Indonesia", ogLocale: "id_ID" },
  hi: { nativeName: "हिन्दी", ogLocale: "hi_IN" },
};

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

export function isPrefixedLocale(value: string): value is PrefixedLocale {
  return (PREFIXED_LOCALES as readonly string[]).includes(value);
}

/** Path of a page in a language: "/merge-pdf" → "/es/merge-pdf". */
export function localizedPath(path: string, locale: Locale): string {
  if (locale === DEFAULT_LOCALE) return path;
  return path === "/" ? `/${locale}` : `/${locale}${path}`;
}
