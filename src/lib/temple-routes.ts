import type { Metadata } from "next";

import { genericCategories } from "@/config/categories";
import { templeHref } from "@/data/helpers";
import {
  getTempleByCategoryAndSlug,
  getTemplesByPrimaryCategory,
} from "@/data/temples";
import { routing } from "@/i18n/routing";
import { absoluteUrl, buildAlternates, canonicalUrl } from "@/lib/seo";
import { t, tArray, type Locale } from "@/types/locale";
import type { TempleCategory } from "@/types/temple";

/** `{ locale, slug }` params for every temple whose primary category matches. */
export function templeSlugParams(category: TempleCategory) {
  const temples = getTemplesByPrimaryCategory(category);
  return routing.locales.flatMap((locale) =>
    temples.map((temple) => ({ locale, slug: temple.slug }))
  );
}

/** `{ locale, category, slug }` params for temples under `/temples/[category]/[slug]`. */
export function genericTempleParams() {
  return routing.locales.flatMap((locale) =>
    genericCategories.flatMap((category) =>
      getTemplesByPrimaryCategory(category).map((temple) => ({
        locale,
        category,
        slug: temple.slug,
      }))
    )
  );
}

export function templeDetailMetadata(
  locale: Locale,
  category: string,
  slug: string
): Metadata {
  const temple = getTempleByCategoryAndSlug(category, slug);
  if (!temple) return {};

  const path = templeHref(temple);
  const title = t(temple.seo.title, locale);
  const description = t(temple.seo.description, locale);
  const image = absoluteUrl(temple.coverImage);

  return {
    title: { absolute: title },
    description,
    keywords: tArray(temple.seo.keywords, locale),
    alternates: buildAlternates(locale, path),
    openGraph: {
      type: "article",
      title,
      description,
      url: canonicalUrl(locale, path),
      locale,
      images: [{ url: image, alt: t(temple.name, locale) }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}
