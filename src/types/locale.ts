export const locales = ["en", "hi", "gu"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export type LocalizedString = Record<Locale, string>;
export type LocalizedStringArray = Record<Locale, string[]>;

export function t(value: LocalizedString, locale: Locale): string {
  return value[locale] || value.en;
}

export function tArray(value: LocalizedStringArray, locale: Locale): string[] {
  return value[locale]?.length ? value[locale] : value.en;
}
