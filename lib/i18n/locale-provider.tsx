"use client";

import { createContext, useContext, type ReactNode } from "react";
import { DEFAULT_LOCALE, type Locale } from "./config";
import { pick, type LocaleMessages, type Translation } from "./messages";

const LocaleContext = createContext<Locale>(DEFAULT_LOCALE);

/** Sets the page language for client components. Messages are bundled per module, so only the locale travels. */
export function LocaleProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
  return <LocaleContext.Provider value={locale}>{children}</LocaleContext.Provider>;
}

export function useLocale(): Locale {
  return useContext(LocaleContext);
}

/** The current language's messages from a `defineMessages` table. */
export function useMessages<T>(messages: LocaleMessages<T>): Translation<T> {
  return pick(messages, useLocale());
}
