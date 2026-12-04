import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { Suspense } from "react";

import { Breadcrumb } from "@/components/common/Breadcrumb";
import { HeroSection } from "@/components/common/HeroSection";
import { LoadingSkeleton } from "@/components/common/LoadingSkeleton";
import { FilteredTempleList } from "@/components/temple/FilteredTempleList";
import { allTemples } from "@/data/temples";
import { routing } from "@/i18n/routing";
import {
  metadataLocale,
  resolveLocale,
  type SearchParamsInput,
} from "@/lib/page";
import { buildAlternates, canonicalUrl } from "@/lib/seo";
import { getTemplesByState } from "@/lib/temples";
import { t as localized } from "@/types/locale";

type Props = { params: Promise<{ locale: string; state: string }> };

function stateSlugs() {
  return [...new Set(allTemples.map((temple) => temple.stateSlug))];
}

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    stateSlugs().map((state) => ({ locale, state }))
  );
}

function stateName(slug: string, locale: Parameters<typeof localized>[1]) {
  const temple = allTemples.find((item) => item.stateSlug === slug);
  return temple ? localized(temple.state, locale) : undefined;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { state } = await params;
  const locale = await metadataLocale(params);
  const name = stateName(state, locale);
  if (!name) return {};
  const t = await getTranslations({ locale, namespace: "Listing.state" });
  const path = `/temples/state/${state}`;
  const title = t("title", { state: name });
  const description = t("metaDescription", { state: name });
  return {
    title,
    description,
    alternates: buildAlternates(locale, path),
    openGraph: { title, description, url: canonicalUrl(locale, path), locale },
  };
}

export default async function StatePage({
  params,
  searchParams,
}: Props & { searchParams: SearchParamsInput }) {
  const { state } = await params;
  const locale = await resolveLocale(params);
  const temples = getTemplesByState(state);
  const name = stateName(state, locale);
  if (!name || temples.length === 0) notFound();

  const t = await getTranslations({ locale });

  return (
    <>
      <HeroSection
        size="compact"
        eyebrow={t("Listing.count", { count: temples.length })}
        title={t("Listing.state.title", { state: name })}
        subtitle={t("Listing.state.subtitle", { state: name, count: temples.length })}
        image={temples[0]?.coverImage}
      />
      <div className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6 lg:px-8">
        <Breadcrumb
          items={[
            { label: t("Breadcrumb.temples"), href: "/temples" },
            { label: name },
          ]}
        />
        <Suspense fallback={<LoadingSkeleton count={6} />}>
          <FilteredTempleList
            locale={locale}
            temples={temples}
            searchParams={searchParams}
            withStateFilter={false}
            withCategoryFilter
          />
        </Suspense>
      </div>
    </>
  );
}
