import { describe, expect, it } from "vitest";
import { createPageMetadata, languageAlternates } from "./metadata";

describe("createPageMetadata", () => {
  it("uses the localized canonical URL and Open Graph locale", () => {
    const meta = createPageMetadata({ title: "T", description: "D", path: "/merge-pdf", locale: "fr", translated: true });
    expect(meta.alternates?.canonical).toBe("/fr/merge-pdf");
    expect(meta.openGraph).toMatchObject({ locale: "fr_FR", url: "/fr/merge-pdf" });
    expect(meta.alternates?.languages).toMatchObject({ en: "/merge-pdf", "pt-BR": "/pt-BR/merge-pdf", "x-default": "/merge-pdf" });
  });

  it("omits hreflang for English-only pages", () => {
    const meta = createPageMetadata({ title: "T", description: "D", path: "/guides" });
    expect(meta.alternates).toEqual({ canonical: "/guides" });
  });

  it("lists all nine languages plus x-default", () => {
    expect(Object.keys(languageAlternates("/"))).toHaveLength(10);
    expect(languageAlternates("/")).toMatchObject({ de: "/de", en: "/" });
  });
});
