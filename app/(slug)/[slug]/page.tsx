import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ToolPage } from "@/components/layouts/tool-page";
import { getLandingPage, LANDING_PAGES, LandingLinks, landingPath, LandingTool } from "@/features/landing-pages";
import { ToolsIndex } from "@/features/tool-pages";
import { ROUTES } from "@/config/routes";
import { isPrefixedLocale, PREFIXED_LOCALES } from "@/lib/i18n/config";
import { pick } from "@/lib/i18n/messages";
import { UI_MESSAGES } from "@/lib/i18n/ui-messages";
import { createPageMetadata } from "@/lib/seo/metadata";

// Landing pages and language homes are prerendered; any other top-level path reaches notFound().
export function generateStaticParams() {
  return [...LANDING_PAGES.map((page) => ({ slug: page.slug })), ...PREFIXED_LOCALES.map((locale) => ({ slug: locale }))];
}

export async function generateMetadata({ params }: PageProps<"/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  if (isPrefixedLocale(slug)) {
    const m = pick(UI_MESSAGES, slug);
    return createPageMetadata({ title: m.index.title, description: m.index.description, path: ROUTES.home, locale: slug, translated: true });
  }
  const page = getLandingPage(slug);
  if (!page) return {};
  return createPageMetadata({ title: page.title, description: page.description, path: landingPath(page) });
}

export default async function SlugPage({ params }: PageProps<"/[slug]">) {
  const { slug } = await params;
  if (isPrefixedLocale(slug)) return <ToolsIndex locale={slug} />;
  const page = getLandingPage(slug);
  if (!page) notFound();
  return (
    <ToolPage
      path={landingPath(page)}
      name={page.name}
      description={page.description}
      category={page.category}
      heading={page.heading}
      intro={page.intro}
      guide={page.guide}
      relatedToolIds={page.related}
      footer={<LandingLinks family={page.family} exceptSlug={page.slug} parent={page.parent} />}
    >
      <LandingTool tool={page.tool} />
    </ToolPage>
  );
}
