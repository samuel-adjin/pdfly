import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getToolPageByPath, LocalizedToolPage, TOOL_PAGES, toolPageMetadata } from "@/features/tool-pages";
import { isPrefixedLocale, PREFIXED_LOCALES } from "@/lib/i18n/config";

// Every tool in every language is prerendered; anything else reaches notFound().
export function generateStaticParams() {
  return PREFIXED_LOCALES.flatMap((locale) => TOOL_PAGES.map((page) => ({ slug: locale, tool: page.path.slice(1) })));
}

async function resolve(params: PageProps<"/[slug]/[tool]">["params"]) {
  const { slug, tool } = await params;
  const page = getToolPageByPath(`/${tool}`);
  return isPrefixedLocale(slug) && page ? { locale: slug, page } : null;
}

export async function generateMetadata({ params }: PageProps<"/[slug]/[tool]">): Promise<Metadata> {
  const found = await resolve(params);
  return found ? toolPageMetadata(found.page, found.locale) : {};
}

export default async function LocalizedToolRoute({ params }: PageProps<"/[slug]/[tool]">) {
  const found = await resolve(params);
  if (!found) notFound();
  return <LocalizedToolPage page={found.page} locale={found.locale} />;
}
