import type { PrefixedLocale } from "@/lib/i18n/config";
import { DE } from "./de";
import { ES } from "./es";
import { FR } from "./fr";
import { HI } from "./hi";
import { ID } from "./id";
import { IT } from "./it";
import type { TranslatedToolPages } from "./page";
import { PT_BR } from "./pt-br";
import { SV } from "./sv";

/** Translated page text per language. A tool missing here falls back to English. */
export const TOOL_PAGE_TEXT: Readonly<Record<PrefixedLocale, TranslatedToolPages>> = {
  es: ES,
  "pt-BR": PT_BR,
  fr: FR,
  de: DE,
  it: IT,
  sv: SV,
  id: ID,
  hi: HI,
};
