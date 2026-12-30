"use client";

import { usePathname } from "next/navigation";
import { Globe } from "lucide-react";
import { DEFAULT_LOCALE, isPrefixedLocale, LOCALE_META, LOCALES, localizedPath, type Locale } from "@/lib/i18n/config";
import { useLocale, useMessages } from "@/lib/i18n/locale-provider";
import { UI_MESSAGES } from "@/lib/i18n/ui-messages";

type LanguageSwitcherProps = {
  /** Site-relative paths that exist in every language; others link to the language's home. */
  translatedPaths: readonly string[];
};

/** The page in every language, as plain links so crawlers and no-JS visitors can use them. */
export function LanguageSwitcher({ translatedPaths }: LanguageSwitcherProps) {
  const pathname = usePathname();
  const current = useLocale();
  const m = useMessages(UI_MESSAGES);
  const [, first = "", ...rest] = pathname.split("/");
  const basePath = isPrefixedLocale(first) ? `/${rest.join("/")}` : pathname;
  const translated = basePath === "/" || translatedPaths.includes(basePath);
  const hrefFor = (locale: Locale) => localizedPath(translated ? basePath : "/", locale);

  return (
    <details className="group relative">
      <summary
        className="flex h-9 cursor-pointer list-none items-center gap-1.5 rounded-md px-2.5 text-label font-medium text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none [&::-webkit-details-marker]:hidden"
        aria-label={`${m.nav.language}: ${LOCALE_META[current].nativeName}`}
      >
        <Globe className="size-4" aria-hidden="true" strokeWidth={1.75} />
        <span>{current === DEFAULT_LOCALE ? "EN" : current.toUpperCase()}</span>
      </summary>
      <ul className="absolute right-0 z-30 mt-1 grid min-w-48 list-none gap-0.5 rounded-md border border-border bg-popover p-1 shadow-md">
        {LOCALES.map((locale) => (
          <li key={locale}>
            <a
              href={hrefFor(locale)}
              hrefLang={locale}
              lang={locale}
              aria-current={locale === current ? "true" : undefined}
              className="block rounded-sm px-3 py-2 text-body-sm text-foreground no-underline hover:bg-muted aria-[current]:font-semibold"
            >
              {LOCALE_META[locale].nativeName}
            </a>
          </li>
        ))}
      </ul>
    </details>
  );
}
