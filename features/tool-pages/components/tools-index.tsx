import Link from "next/link";
import { Lock } from "lucide-react";
import { TOOLS, TOOL_CATEGORIES } from "@/config/tools";
import { localizedPath, type Locale } from "@/lib/i18n/config";
import { pick } from "@/lib/i18n/messages";
import { UI_MESSAGES } from "@/lib/i18n/ui-messages";

/** The translated home of a language: every tool, grouped by category. */
export function ToolsIndex({ locale }: { locale: Locale }) {
  const m = pick(UI_MESSAGES, locale);
  const names: Record<string, { name: string; description: string } | undefined> = m.tools;
  return (
    <main className="wrap pb-22">
      <div className="max-w-[720px] pt-8 pb-10 md:pt-14">
        <h1 className="m-0 text-[30px] leading-9 font-semibold tracking-[-0.03em] md:text-h1">{m.index.heading}</h1>
        <p className="mt-3 mb-0 flex items-start gap-2 text-base leading-6 text-muted-foreground md:text-body-lg">
          <Lock className="mt-1 size-4 shrink-0 text-success" aria-hidden="true" strokeWidth={1.75} />
          {m.index.intro}
        </p>
      </div>
      <div className="grid gap-7 md:grid-cols-3 md:gap-6 lg:grid-cols-4">
        {TOOL_CATEGORIES.map((category) => (
          <section key={category} aria-labelledby={`cat-${category}`}>
            <h2
              id={`cat-${category}`}
              className="m-0 mb-3 border-b border-border pb-3 text-body-sm leading-4 font-semibold tracking-[0.06em] text-muted-foreground uppercase"
            >
              {m.categories[category]}
            </h2>
            <ul className="m-0 list-none p-0">
              {TOOLS.filter((tool) => tool.category === category && tool.href).map((tool) => {
                const Icon = tool.icon;
                const text = names[tool.id];
                return (
                  <li key={tool.id}>
                    <Link
                      href={localizedPath(tool.href ?? "/", locale)}
                      className="-mx-2 flex gap-3 rounded-md px-2 py-2.5 text-foreground no-underline hover:bg-card hover:shadow-sm"
                    >
                      <span className="grid size-8 shrink-0 place-items-center rounded-md bg-accent text-accent-foreground">
                        <Icon className="size-4" aria-hidden="true" strokeWidth={1.75} />
                      </span>
                      <span>
                        <span className="block text-label font-medium">{text?.name ?? tool.name}</span>
                        <span className="block text-body-sm leading-[18px] text-muted-foreground">
                          {text?.description ?? tool.description}
                        </span>
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
    </main>
  );
}
