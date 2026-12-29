import type { MetadataRoute } from "next";
import { ROUTES } from "@/config/routes";
import { TRANSLATED_PATHS } from "@/config/tools";
import { GUIDES, guidePath } from "@/features/guides";
import { LANDING_PAGES, landingPath } from "@/features/landing-pages";
import { getSiteUrl } from "@/lib/env/site";
import { LOCALES, localizedPath } from "@/lib/i18n/config";
import { languageAlternates } from "@/lib/seo/metadata";

/** Every public page, derived from config and registries so new pages are listed automatically. */
export default function sitemap(): MetadataRoute.Sitemap {
  const site = getSiteUrl();
  const absolute = (path: string) => new URL(path, site).toString();
  const entry = (path: string, priority: number, changeFrequency: "weekly" | "monthly") => ({
    url: absolute(path),
    changeFrequency,
    priority,
  });
  // Pages offered in every language: one entry per language, each listing all versions.
  const translated = (path: string, priority: number, changeFrequency: "weekly" | "monthly") => {
    const languages = Object.fromEntries(Object.entries(languageAlternates(path)).map(([lang, href]) => [lang, absolute(href)]));
    return LOCALES.map((locale) => ({ ...entry(localizedPath(path, locale), priority, changeFrequency), alternates: { languages } }));
  };
  return [
    ...translated(ROUTES.home, 1, "weekly"),
    ...TRANSLATED_PATHS.flatMap((path) => translated(path, 0.8, "monthly")),
    ...LANDING_PAGES.map((page) => entry(landingPath(page), 0.7, "monthly")),
    entry(ROUTES.guides, 0.6, "weekly"),
    ...GUIDES.map((guide) => entry(guidePath(guide), 0.6, "monthly")),
  ];
}
