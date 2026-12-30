import type { Metadata } from "next";
import { DEFAULT_LOCALE, LOCALE_META, LOCALES, localizedPath, type Locale } from "@/lib/i18n/config";
import { OG_IMAGE, SITE_NAME } from "./site";

type PageMetadataInput = {
  title: string;
  description: string;
  /** Site-relative English path, e.g. "/merge-pdf". Resolved against metadataBase. */
  path: string;
  /** Language of this version of the page. */
  locale?: Locale;
  /** The page exists in every language: emits hreflang links to each version. */
  translated?: boolean;
};

/** hreflang map for a page offered in every language; x-default points to English. */
export function languageAlternates(path: string): Record<string, string> {
  return {
    ...Object.fromEntries(LOCALES.map((locale) => [locale, localizedPath(path, locale)])),
    "x-default": path,
  };
}

/**
 * Builds page metadata with canonical, hreflang, Open Graph and Twitter fields.
 * Next.js replaces (rather than merges) nested openGraph objects, so each page
 * must restate them to get its own title and URL in link previews.
 */
export function createPageMetadata({ title, description, path, locale = DEFAULT_LOCALE, translated = false }: PageMetadataInput): Metadata {
  const url = localizedPath(path, locale);
  return {
    title,
    description,
    alternates: { canonical: url, ...(translated ? { languages: languageAlternates(path) } : {}) },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      locale: LOCALE_META[locale].ogLocale,
      title,
      description,
      url,
      images: [OG_IMAGE],
    },
    twitter: { card: "summary_large_image", title, description, images: [OG_IMAGE.url] },
  };
}
