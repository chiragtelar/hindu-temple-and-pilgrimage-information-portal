import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";

import {
  CategoryListingPage,
  categoryListingMetadata,
} from "@/components/temple/CategoryListingPage";
import { genericCategories, isGenericCategory } from "@/config/categories";
import { getTemplesByCategory } from "@/data/temples";
import { routing } from "@/i18n/routing";
import {
  metadataLocale,
  resolveLocale,
  type SearchParamsInput,
} from "@/lib/page";

type Props = { params: Promise<{ locale: string; category: string }> };

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    genericCategories.map((category) => ({ locale, category }))
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params;
  const locale = await metadataLocale(params);
  if (!isGenericCategory(category)) return {};
  return categoryListingMetadata(locale, category);
}

export default async function TempleCategoryPage({
  params,
  searchParams,
}: Props & { searchParams: SearchParamsInput }) {
  const { category } = await params;
  const locale = await resolveLocale(params);
  if (!isGenericCategory(category)) notFound();
  const crumbs = await getTranslations({ locale, namespace: "Breadcrumb" });

  return (
    <CategoryListingPage
      locale={locale}
      category={category}
      temples={getTemplesByCategory(category)}
      searchParams={searchParams}
      parents={[{ label: crumbs("temples"), href: "/temples" }]}
    />
  );
}
