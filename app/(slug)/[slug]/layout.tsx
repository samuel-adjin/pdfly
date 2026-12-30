import type { Metadata } from "next";
import { RootDocument } from "@/components/layouts/root-document";
import { SiteFooter } from "@/components/layouts/site-footer";
import { SiteHeader } from "@/components/layouts/site-header";
import { LANDING_PAGES } from "@/features/landing-pages";
import { DEFAULT_LOCALE, isPrefixedLocale, PREFIXED_LOCALES } from "@/lib/i18n/config";
import { baseMetadata } from "@/lib/seo/base-metadata";
import "../../globals.css";

export const metadata: Metadata = baseMetadata();

/** Top-level dynamic segment: English landing pages, and /{locale} for translated pages. */
export function generateStaticParams() {
  return [...LANDING_PAGES.map((page) => ({ slug: page.slug })), ...PREFIXED_LOCALES.map((locale) => ({ slug: locale }))];
}

/** Root layout: the slug decides the page language, so <html lang> is right for every version. */
export default async function SlugLayout({ children, params }: LayoutProps<"/[slug]">) {
  const { slug } = await params;
  const locale = isPrefixedLocale(slug) ? slug : DEFAULT_LOCALE;
  return (
    <RootDocument locale={locale}>
      <SiteHeader locale={locale} />
      <div className="flex-1">{children}</div>
      <SiteFooter locale={locale} />
    </RootDocument>
  );
}
