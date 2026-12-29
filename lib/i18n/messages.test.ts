import { describe, expect, it } from "vitest";
import { isLocale, isPrefixedLocale, localizedPath } from "./config";
import { fill, plural } from "./messages";

describe("i18n config", () => {
  it("recognises locales", () => {
    expect(isLocale("pt-BR")).toBe(true);
    expect(isLocale("xx")).toBe(false);
    expect(isPrefixedLocale("en")).toBe(false);
  });

  it("prefixes paths for non-English locales", () => {
    expect(localizedPath("/merge-pdf", "en")).toBe("/merge-pdf");
    expect(localizedPath("/merge-pdf", "es")).toBe("/es/merge-pdf");
    expect(localizedPath("/", "de")).toBe("/de");
  });
});

describe("fill and plural", () => {
  it("fills placeholders and leaves unknown ones", () => {
    expect(fill("{n} of {total} · {x}", { n: 2, total: 5 })).toBe("2 of 5 · {x}");
  });

  it("chooses plural forms per language", () => {
    const forms = { one: "{count} page", other: "{count} pages" };
    expect(plural("en", 1, forms)).toBe("1 page");
    expect(plural("en", 3, forms)).toBe("3 pages");
    // French treats 0 as singular.
    expect(plural("fr", 0, { one: "{count} page", other: "{count} pages" })).toBe("0 page");
    expect(plural("de", 1200, forms)).toBe("1.200 pages");
  });
});
