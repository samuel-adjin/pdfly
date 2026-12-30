import { DEFAULT_LOCALE, type Locale } from "@/lib/i18n/config";
import { pick } from "@/lib/i18n/messages";
import { UI_MESSAGES } from "@/lib/i18n/ui-messages";
import { cn } from "@/lib/utils";

type AdSlotProps = { className?: string; locale?: Locale };

/**
 * Reserved, labelled ad space for public tool pages only. No ad network is
 * wired up; this renders the placeholder so layout does not shift later.
 */
export function AdSlot({ className, locale = DEFAULT_LOCALE }: AdSlotProps) {
  const label = pick(UI_MESSAGES, locale).sections.advertisement;
  return (
    <aside aria-label={label} className={cn("flex justify-center", className)}>
      <div className="relative hidden h-[90px] w-[728px] max-w-full place-items-center rounded-md border border-border bg-muted text-caption text-muted-foreground md:grid">
        <span className="absolute top-1.5 left-2 text-[11px] leading-[14px] font-medium tracking-[0.04em] uppercase">
          {label}
        </span>
      </div>
      <div className="relative grid h-[100px] w-[320px] max-w-full place-items-center rounded-md border border-border bg-muted text-caption text-muted-foreground md:hidden">
        <span className="absolute top-1.5 left-2 text-[11px] leading-[14px] font-medium tracking-[0.04em] uppercase">
          {label}
        </span>
      </div>
    </aside>
  );
}
