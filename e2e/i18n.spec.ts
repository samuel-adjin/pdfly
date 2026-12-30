import { expect, test } from "@playwright/test";
import { PDFDocument } from "pdf-lib";

test("a translated tool page is in its language, linked to the others, and works", async ({ page }) => {
  const uploads: string[] = [];
  page.on("request", (request) => {
    if (request.method() !== "GET") uploads.push(request.url());
  });

  await page.goto("/es/compress-pdf");
  await expect(page.locator("html")).toHaveAttribute("lang", "es");
  await expect(page.getByRole("heading", { level: 1, name: "Comprimir PDF" })).toBeVisible();
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", /\/es\/compress-pdf$/);
  await expect(page.locator('link[rel="alternate"][hreflang="fr"]')).toHaveAttribute("href", /\/fr\/compress-pdf$/);
  await expect(page.locator('link[rel="alternate"][hreflang="x-default"]')).toHaveAttribute("href", /\/compress-pdf$/);

  // The tool itself still runs locally on a translated page.
  const doc = await PDFDocument.create();
  doc.addPage([200, 200]);
  const buffer = Buffer.from(await doc.save());
  await page.locator('input[type="file"]').setInputFiles([{ name: "tiny.pdf", mimeType: "application/pdf", buffer }]);
  await page.getByRole("radio", { name: /Basic/ }).check();
  await page.getByRole("button", { name: "Compress PDF" }).click();
  await expect(page.getByRole("heading", { name: "This PDF is already compact" })).toBeVisible();
  expect(uploads).toEqual([]);
});

test("the language switcher keeps the same tool", async ({ page }) => {
  await page.goto("/de/merge-pdf");
  await expect(page.locator("html")).toHaveAttribute("lang", "de");
  await page.getByLabel("Sprache: Deutsch").click();
  await page.getByRole("link", { name: "Français" }).click();
  await expect(page).toHaveURL(/\/fr\/merge-pdf$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "fr");
  await expect(page.getByRole("heading", { level: 1, name: "Fusionner des PDF" })).toBeVisible();
});

test("Hindi pages render in Devanagari", async ({ page }) => {
  await page.goto("/hi/split-pdf");
  await expect(page.locator("html")).toHaveAttribute("lang", "hi");
  await expect(page.getByRole("heading", { level: 1, name: "PDF अलग करें" })).toBeVisible();
});

test("unknown languages and tools are not found, and English pages stay English", async ({ page }) => {
  expect((await page.goto("/xx/merge-pdf"))?.status()).toBe(404);
  // A known language streams its prerendered shell first, so Next may keep a 200 here; it then
  // renders the not-found page with noindex, which keeps the URL out of search results.
  const unknownTool = await page.goto("/es/not-a-tool");
  if (unknownTool?.status() !== 404) {
    expect(unknownTool?.status()).toBe(200);
    await expect(page.locator('meta[name="robots"][content*="noindex"]').first()).toBeAttached();
    await expect(page.getByRole("heading", { level: 1, name: "Comprimir PDF" })).toHaveCount(0);
  }

  const landing = await page.goto("/compress-pdf-to-100kb");
  expect(landing?.status()).toBe(200);
  await expect(page.locator("html")).toHaveAttribute("lang", "en");

  await page.goto("/merge-pdf");
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page.locator('link[rel="alternate"][hreflang="es"]')).toHaveAttribute("href", /\/es\/merge-pdf$/);
});
