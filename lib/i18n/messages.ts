import type { Locale } from "./config";

/**
 * Turns an English `as const` message shape into the shape every other
 * language must match: same keys and array lengths, any string values.
 */
export type Translation<T> = T extends string
  ? string
  : T extends readonly (infer Item)[]
    ? readonly Translation<Item>[]
    : { readonly [Key in keyof T]: Translation<T[Key]> };

/** Messages for every locale. English is the source; the rest must match its keys. */
export type LocaleMessages<T> = { en: T } & { [L in Exclude<Locale, "en">]: Translation<T> };

/** Declares messages; the type check makes a missing key in any language a compile error. */
export function defineMessages<const T>(messages: LocaleMessages<T>): LocaleMessages<T> {
  return messages;
}

export function pick<T>(messages: LocaleMessages<T>, locale: Locale): Translation<T> {
  if (locale !== "en") return messages[locale];
  // English is the `as const` source: its literal strings are a subtype of the
  // widened shape, which TypeScript can't prove for a generic T.
  return messages.en as Translation<T>;
}

/** Fills `{name}` placeholders. Unknown placeholders are left as they are. */
export function fill(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) => (key in values ? String(values[key]) : match));
}

export type Plural = { readonly one: string; readonly other: string };

const pluralRules = new Map<Locale, Intl.PluralRules>();

/** Picks the plural form for `count` and fills `{count}`. */
export function plural(locale: Locale, count: number, forms: Plural, values: Record<string, string | number> = {}): string {
  let rules = pluralRules.get(locale);
  if (!rules) {
    rules = new Intl.PluralRules(locale);
    pluralRules.set(locale, rules);
  }
  const form = rules.select(count) === "one" ? forms.one : forms.other;
  return fill(form, { count: count.toLocaleString(locale), ...values });
}
