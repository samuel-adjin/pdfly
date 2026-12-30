"use client";

import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useMessages } from "@/lib/i18n/locale-provider";
import { UI_MESSAGES } from "@/lib/i18n/ui-messages";
import { THEME_STORAGE_KEY } from "./theme-script";

export function ThemeToggle({ className }: { className?: string }) {
  const m = useMessages(UI_MESSAGES);
  const toggle = () => {
    const root = document.documentElement;
    const dark = root.classList.toggle("dark");
    try {
      localStorage.setItem(THEME_STORAGE_KEY, dark ? "dark" : "light");
    } catch {
      // Storage can be unavailable (private mode); the toggle still works for this page.
    }
  };

  return (
    <Button variant="ghost" size="icon" className={className} onClick={toggle} aria-label={m.nav.switchTheme}>
      <Moon className="dark:hidden" aria-hidden="true" strokeWidth={1.75} />
      <Sun className="hidden dark:block" aria-hidden="true" strokeWidth={1.75} />
    </Button>
  );
}
