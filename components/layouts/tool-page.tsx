import type { ReactNode } from "react";
import Link from "next/link";
import { AdSlot } from "@/components/shared/ad-slot";
import { GuideFaq, GuideHowTo, GuideRelatedTools } from "@/components/shared/tool-guide";
import { ToolStructuredData, type ToolGuideContent } from "@/components/shared/tool-structured-data";
import { ROUTES } from "@/config/routes";
import { DEFAULT_LOCALE, localizedPath, type Locale } from "@/lib/i18n/config";
import { pick } from "@/lib/i18n/messages";
import { UI_MESSAGES } from "@/lib/i18n/ui-messages";

type ToolPageProps = {
  /** Page path, used for structured data. */
  path: string;
  /** Short app name for structured data, e.g. "Resize image". */
  name: string;
  /** The meta description, reused in structured data. */
  description: string;
  category: string;
  heading: string;
  intro: string;
  guide: ToolGuideContent;
  relatedToolIds: readonly string[];
  /** Extra content after the questions, e.g. links to related pages. */
  footer?: ReactNode;
  children: ReactNode;
  locale?: Locale;
};

/** Standard layout for a tool page: heading, the tool, then how-to, questions and related tools. */
export function ToolPage({
  path,
  name,
  description,
  category,
  heading,
  intro,
  guide,
  relatedToolIds,
  footer,
  children,
  locale = DEFAULT_LOCALE,
}: ToolPageProps) {
  const m = pick(UI_MESSAGES, locale);
  const toolsHref = locale === DEFAULT_LOCALE ? ROUTES.tools : localizedPath(ROUTES.home, locale);
  const idBase = path.replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, "") || "tool";
  return (
    <main className="wrap pb-22">
      <ToolStructuredData path={path} name={name} description={description} guide={guide} locale={locale} />
      <div className="mx-auto max-w-[720px] pt-5 pb-4 md:pt-10 md:pb-7">
        <nav aria-label={m.nav.breadcrumb} className="flex items-center gap-1.5 text-body-sm text-muted-foreground">
          <Link href={toolsHref} className="text-muted-foreground no-underline hover:text-foreground">
            {m.nav.allTools}
          </Link>
          <span aria-hidden="true">/</span>
          <span>{category}</span>
        </nav>
        <h1 className="mt-3 mb-0 text-[30px] leading-9 font-semibold tracking-[-0.03em] md:text-h1">{heading}</h1>
        <p className="mt-3 mb-0 max-w-[560px] text-base leading-6 text-muted-foreground md:text-body-lg">{intro}</p>
      </div>

      {children}

      <div className="mx-auto grid max-w-[880px] gap-10 pt-12 md:gap-14 md:pt-18">
        <GuideHowTo id={`${idBase}-howto`} title={guide.howToTitle} steps={guide.steps} />
        <AdSlot locale={locale} />
        <GuideFaq id={`${idBase}-faq`} items={guide.faq} locale={locale} />
        {footer}
        <GuideRelatedTools id={`${idBase}-related`} toolIds={relatedToolIds} locale={locale} />
      </div>
    </main>
  );
}
