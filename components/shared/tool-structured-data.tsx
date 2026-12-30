import { TOOLS } from "@/config/tools";
import { ROUTES } from "@/config/routes";
import { getSiteUrl } from "@/lib/env/site";
import { DEFAULT_LOCALE, localizedPath, type Locale } from "@/lib/i18n/config";
import { pick } from "@/lib/i18n/messages";
import { UI_MESSAGES } from "@/lib/i18n/ui-messages";
import { breadcrumbSchema, faqSchema, howToSchema, webApplicationSchema, type FaqItem, type HowToStep } from "@/lib/seo/schema";
import { JsonLd } from "./json-ld";

export type ToolGuideContent = {
  howToTitle: string;
  steps: readonly HowToStep[];
  faq: readonly FaqItem[];
};

type ToolStructuredDataProps = {
  /** The page path in English. Tool pages match a tool's href in config/tools. */
  path: string;
  /** Required for pages that are not a registered tool, such as landing pages. */
  name?: string;
  description: string;
  guide: ToolGuideContent;
  locale?: Locale;
};

/** WebApplication, HowTo, FAQPage and BreadcrumbList JSON-LD for a tool page. */
export function ToolStructuredData({ path, name, description, guide, locale = DEFAULT_LOCALE }: ToolStructuredDataProps) {
  const appName = name ?? TOOLS.find((item) => item.href === path)?.name;
  if (!appName) throw new Error(`No tool is registered for path ${path}; pass a name`);
  const site = getSiteUrl();
  const url = new URL(localizedPath(path, locale), site).toString();
  const m = pick(UI_MESSAGES, locale);
  const home = new URL(localizedPath(ROUTES.home, locale), site).toString();

  return (
    <JsonLd
      data={[
        webApplicationSchema({ name: appName, description, url, inLanguage: locale }),
        howToSchema(guide.howToTitle, guide.steps),
        faqSchema(guide.faq),
        breadcrumbSchema([
          { name: "Pdfly", url: home },
          {
            name: m.nav.allTools,
            url: locale === DEFAULT_LOCALE ? new URL(ROUTES.tools, site).toString() : home,
          },
          { name: appName, url },
        ]),
      ]}
    />
  );
}
