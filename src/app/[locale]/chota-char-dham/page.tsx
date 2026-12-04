import type { Metadata } from "next";

import {
  CategoryListingPage,
  categoryListingMetadata,
} from "@/components/temple/CategoryListingPage";
import { getTemplesByCategory } from "@/data/temples";
import {
  localeStaticParams,
  metadataLocale,
  resolveLocale,
  type LocaleParams,
  type SearchParamsInput,
} from "@/lib/page";

export const generateStaticParams = localeStaticParams;

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const locale = await metadataLocale(params);
  return categoryListingMetadata(locale, "chota-char-dham");
}

export default async function Page({
  params,
  searchParams,
}: LocaleParams & { searchParams: SearchParamsInput }) {
  const locale = await resolveLocale(params);
  return (
    <CategoryListingPage
      locale={locale}
      category="chota-char-dham"
      temples={getTemplesByCategory("chota-char-dham")}
      searchParams={searchParams}
      note="chotaCharDham"
    />
  );
}
