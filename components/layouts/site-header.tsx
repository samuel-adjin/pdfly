import Link from "next/link";
import { BrandLogo } from "@/components/shared/brand-logo";
import { ROUTES } from "@/config/routes";
import { TRANSLATED_PATHS } from "@/config/tools";
import { DEFAULT_LOCALE, localizedPath, type Locale } from "@/lib/i18n/config";
import { pick } from "@/lib/i18n/messages";
import { UI_MESSAGES } from "@/lib/i18n/ui-messages";
import { LanguageSwitcher } from "./language-switcher";
import { MobileMenu, type NavLink } from "./mobile-menu";
import { ThemeToggle } from "./theme-toggle";

export function SiteHeader({ locale = DEFAULT_LOCALE }: { locale?: Locale }) {
  const m = pick(UI_MESSAGES, locale);
  const home = localizedPath(ROUTES.home, locale);
  // Guides are English-only, so other languages link to their own tools list instead.
  const nav: readonly NavLink[] =
    locale === DEFAULT_LOCALE
      ? [
          { href: ROUTES.tools, label: m.nav.tools },
          { href: ROUTES.guides, label: m.nav.guides },
        ]
      : [{ href: home, label: m.nav.tools }];

  return (
    <header className="relative border-b border-border bg-background">
      <div className="wrap flex h-14 items-center justify-between gap-3 md:h-16 md:justify-start md:gap-8">
        <Link href={home} aria-label="Pdfly home" className="rounded-md no-underline">
          <BrandLogo />
        </Link>
        <nav aria-label={m.nav.main} className="hidden flex-1 gap-1 md:flex">
          {nav.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-md px-3 py-2 text-label font-medium text-muted-foreground no-underline hover:bg-muted hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-1 md:gap-2">
          <LanguageSwitcher translatedPaths={TRANSLATED_PATHS} />
          <div className="hidden md:block">
            <ThemeToggle />
          </div>
          <MobileMenu links={nav} />
        </div>
      </div>
    </header>
  );
}
