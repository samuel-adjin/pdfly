import { describe, expect, it } from "vitest";
import { PREFIXED_LOCALES } from "@/lib/i18n/config";
import { TOOL_PAGES } from "../registry";
import { TOOL_PAGE_TEXT } from "./index";

describe.each(PREFIXED_LOCALES)("tool page translations: %s", (locale) => {
  const pages = TOOL_PAGE_TEXT[locale];

  it("covers every tool, and nothing else", () => {
    expect(Object.keys(pages).sort()).toEqual(TOOL_PAGES.map((page) => page.id).sort());
  });

  it.each(TOOL_PAGES.map((page) => [page.id, page] as const))("%s matches the English structure", (_id, page) => {
    const text = pages[page.id];
    expect(text, `${locale} is missing ${page.id}`).toBeDefined();
    if (!text) return;
    expect(text.guide.steps).toHaveLength(page.en.guide.steps.length);
    expect(text.guide.faq).toHaveLength(page.en.guide.faq.length);
    const strings = [
      text.title,
      text.description,
      text.heading,
      text.intro,
      text.guide.howToTitle,
      ...text.guide.steps.flatMap((step) => [step.title, step.body]),
      ...text.guide.faq.flatMap((item) => [item.q, item.a]),
    ];
    for (const value of strings) expect(value.trim()).not.toBe("");
    // Search results cut long titles and descriptions.
    expect(text.title.length, text.title).toBeLessThanOrEqual(80);
    expect(text.description.length, text.description).toBeLessThanOrEqual(230);
    // Questions must be unique: they are React keys and FAQ entries.
    expect(new Set(text.guide.faq.map((item) => item.q)).size).toBe(text.guide.faq.length);
  });
});
