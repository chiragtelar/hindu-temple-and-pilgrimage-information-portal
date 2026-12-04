import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Suspense } from "react";

import { Breadcrumb } from "@/components/common/Breadcrumb";
import { HeroSection } from "@/components/common/HeroSection";
import { LoadingSkeleton } from "@/components/common/LoadingSkeleton";
import { SectionHeader } from "@/components/common/SectionHeader";
import { FilteredTempleList } from "@/components/temple/FilteredTempleList";
import { Badge } from "@/components/ui/badge";
import { dedicatedCategories, genericCategories } from "@/config/categories";
import { categoryRoute } from "@/data/helpers";
import { allTemples } from "@/data/temples";
import { Link } from "@/i18n/routing";
import {
  localeStaticParams,
  metadataLocale,
  resolveLocale,
  type LocaleParams,
  type SearchParamsInput,
} from "@/lib/page";
import { buildAlternates, canonicalUrl } from "@/lib/seo";
import { getStates, getTemplesByCategory } from "@/lib/temples";

export const generateStaticParams = localeStaticParams;

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const locale = await metadataLocale(params);
  const t = await getTranslations({ locale, namespace: "Listing.hub" });
  return {
    title: t("title"),
    description: t("subtitle"),
    alternates: buildAlternates(locale, "/temples"),
    openGraph: {
      title: t("title"),
      description: t("subtitle"),
      url: canonicalUrl(locale, "/temples"),
      locale,
    },
  };
}

export default async function TemplesHubPage({
  params,
  searchParams,
}: LocaleParams & { searchParams: SearchParamsInput }) {
  const locale = await resolveLocale(params);
  const t = await getTranslations({ locale });
  const categories = [...dedicatedCategories, ...genericCategories];
  const states = getStates(locale);

  return (
    <>
      <HeroSection
        size="compact"
        eyebrow={t("Listing.count", { count: allTemples.length })}
        title={t("Listing.hub.title")}
        subtitle={t("Listing.hub.subtitle")}
      />
      <div className="mx-auto max-w-7xl space-y-14 px-4 py-8 sm:px-6 lg:px-8">
        <Breadcrumb items={[{ label: t("Breadcrumb.temples") }]} />

        <section aria-labelledby="hub-categories">
          <SectionHeader id="hub-categories" title={t("Listing.hub.categories")} />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((category) => (
              <li key={category}>
                <Link
                  href={categoryRoute(category)}
                  className="flex h-full flex-col gap-2 rounded-card border border-border bg-white p-5 shadow-card transition-shadow hover:shadow-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
                >
                  <span className="font-heading text-lg font-semibold text-primary-text">
                    {t(`Categories.${category}`)}
                  </span>
                  <span className="line-clamp-3 text-sm text-secondary-text">
                    {t(`Listing.descriptions.${category}`)}
                  </span>
                  <Badge variant="secondary" className="mt-auto">
                    {t("Listing.count", { count: getTemplesByCategory(category).length })}
                  </Badge>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="hub-states">
          <SectionHeader id="hub-states" title={t("Listing.hub.states")} />
          <ul className="flex flex-wrap gap-2">
            {states.map((state) => (
              <li key={state.slug}>
                <Link
                  href={`/temples/state/${state.slug}`}
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-4 py-2 text-sm font-medium text-primary-text transition-colors hover:border-primary hover:bg-light-orange hover:text-dark-saffron focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
                >
                  {state.name}
                  <span className="text-xs text-secondary-text">{state.count}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="hub-all">
          <SectionHeader id="hub-all" title={t("Nav.allTemples")} />
          <Suspense fallback={<LoadingSkeleton count={6} />}>
            <FilteredTempleList
              locale={locale}
              temples={allTemples}
              searchParams={searchParams}
              withCategoryFilter
            />
          </Suspense>
        </section>
      </div>
    </>
  );
}
