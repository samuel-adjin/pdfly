import Link from "next/link";
import { BrandLogo } from "@/components/shared/brand-logo";
import { ROUTES } from "@/config/routes";
import { DEFAULT_LOCALE, localizedPath, type Locale } from "@/lib/i18n/config";
import { pick } from "@/lib/i18n/messages";
import { UI_MESSAGES } from "@/lib/i18n/ui-messages";

export function SiteFooter({ locale = DEFAULT_LOCALE }: { locale?: Locale }) {
  const m = pick(UI_MESSAGES, locale);
  const links =
    locale === DEFAULT_LOCALE
      ? [
          { href: ROUTES.tools, label: m.nav.allTools },
          { href: ROUTES.guides, label: m.nav.guides },
        ]
      : [{ href: localizedPath(ROUTES.home, locale), label: m.nav.allTools }];

  return (
    <footer className="border-t border-border pt-10 pb-14 text-body-sm text-muted-foreground">
      <div className="wrap flex flex-wrap justify-between gap-6">
        <div>
          <BrandLogo size="sm" />
          <p className="mt-2 mb-0">{m.nav.tagline}</p>
        </div>
        <nav aria-label={m.nav.footer} className="flex flex-wrap gap-5">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="text-muted-foreground hover:text-foreground">
              {link.label}
            </Link>
          ))}
        </nav>
        <p className="m-0">© 2026 Pdfly</p>
      </div>
    </footer>
  );
}
