import type { Metadata } from "next";
import { ToolPage } from "@/components/layouts/tool-page";
import type { Locale } from "@/lib/i18n/config";
import { pick } from "@/lib/i18n/messages";
import { UI_MESSAGES } from "@/lib/i18n/ui-messages";
import { createPageMetadata } from "@/lib/seo/metadata";
import { getTool } from "@/config/tools";
import { TOOL_PAGE_TEXT } from "./locales";
import type { ToolPageEntry, ToolPageText } from "./registry";

export function toolPageText(page: ToolPageEntry, locale: Locale): ToolPageText {
  return locale === "en" ? page.en : (TOOL_PAGE_TEXT[locale][page.id] ?? page.en);
}

export function toolPageMetadata(page: ToolPageEntry, locale: Locale): Metadata {
  const text = toolPageText(page, locale);
  return createPageMetadata({ title: text.title, description: text.description, path: page.path, locale, translated: true });
}

/** A tool page in any language: translated heading, guide and questions around the tool. */
export function LocalizedToolPage({ page, locale }: { page: ToolPageEntry; locale: Locale }) {
  const text = toolPageText(page, locale);
  const m = pick(UI_MESSAGES, locale);
  const tools: Record<string, { name: string } | undefined> = m.tools;
  const tool = getTool(page.id);
  return (
    <ToolPage
      path={page.path}
      name={tools[page.id]?.name ?? text.heading}
      description={text.description}
      category={tool ? m.categories[tool.category] : ""}
      heading={text.heading}
      intro={text.intro}
      guide={text.guide}
      relatedToolIds={page.related}
      locale={locale}
    >
      {page.render()}
    </ToolPage>
  );
}
