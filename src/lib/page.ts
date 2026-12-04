import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";

import { routing } from "@/i18n/routing";
import type { Locale } from "@/types/locale";

export type LocaleParams = { params: Promise<{ locale: string }> };

export type SearchParamsInput = Promise<
  Record<string, string | string[] | undefined>
>;

/** Validate the `[locale]` segment, enable static rendering, return the typed locale. */
export async function resolveLocale(
  params: Promise<{ locale: string }>
): Promise<Locale> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  return locale as Locale;
}

/** For `generateMetadata`, where calling `notFound()` is not desired. */
export async function metadataLocale(
  params: Promise<{ locale: string }>
): Promise<Locale> {
  const { locale } = await params;
  return (hasLocale(routing.locales, locale) ? locale : routing.defaultLocale) as Locale;
}

export const localeStaticParams = () =>
  routing.locales.map((locale) => ({ locale }));
