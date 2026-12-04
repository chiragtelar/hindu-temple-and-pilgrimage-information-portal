import type { Metadata } from "next";
import { SearchX } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Suspense } from "react";

import { Breadcrumb } from "@/components/common/Breadcrumb";
import { EmptyState } from "@/components/common/EmptyState";
import { LoadingSkeleton } from "@/components/common/LoadingSkeleton";
import { SearchBar } from "@/components/common/SearchBar";
import { SectionHeader } from "@/components/common/SectionHeader";
import { TempleFilters, type FilterOption } from "@/components/temple/TempleFilters";
import { TempleGrid } from "@/components/temple/TempleGrid";
import { buttonVariants } from "@/components/ui/button";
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
import { buildAlternates } from "@/lib/seo";
import { filterTemples, getCities, getStates, parseFilterParams } from "@/lib/temples";
import { cn } from "@/lib/utils";
import type { Locale } from "@/types/locale";

export const generateStaticParams = localeStaticParams;

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const locale = await metadataLocale(params);
  const t = await getTranslations({ locale, namespace: "Search" });
  return {
    title: t("title"),
    description: t("suggestions"),
    alternates: buildAlternates(locale, "/search"),
    robots: { index: false, follow: true },
  };
}

async function SearchResults({
  locale,
  searchParams,
}: {
  locale: Locale;
  searchParams: SearchParamsInput;
}) {
  const t = await getTranslations({ locale });
  const filters = parseFilterParams(await searchParams);
  const hasFilters = Boolean(
    filters.query || filters.state || filters.city || filters.category || filters.sort
  );
  const results = hasFilters ? filterTemples(filters, locale, allTemples) : [];

  const states: FilterOption[] = getStates(locale).map((s) => ({
    value: s.slug,
    label: s.name,
  }));
  const cities: FilterOption[] = getCities(filters.state, locale).map((c) => ({
    value: c.slug,
    label: c.name,
  }));
  const categories: FilterOption[] = [...dedicatedCategories, ...genericCategories].map(
    (category) => ({ value: category, label: t(`Categories.${category}`) })
  );

  return (
    <div className="space-y-8">
      <SearchBar
        key={filters.query ?? ""}
        defaultValue={filters.query ?? ""}
        placeholder={t("Search.placeholder")}
      />
      <TempleFilters states={states} cities={cities} categories={categories} />

      {hasFilters ? (
        <section aria-live="polite" className="space-y-4">
          <div>
            {filters.query && (
              <h2 className="font-heading text-xl font-semibold text-primary-text">
                {t("Search.resultsFor", { query: filters.query })}
              </h2>
            )}
            <p className="text-sm text-secondary-text">
              {t("Search.resultsCount", { count: results.length })}
            </p>
          </div>
          {results.length > 0 ? (
            <TempleGrid temples={results} priorityCount={3} />
          ) : (
            <EmptyState
              icon={SearchX}
              title={t("Empty.noResults")}
              description={`${t("Search.noResults")} ${t("Search.suggestions")}`}
            >
              <Link href="/search" className={cn(buttonVariants({ variant: "outline" }))}>
                {t("Empty.resetFilters")}
              </Link>
              <Link href="/temples" className={cn(buttonVariants())}>
                {t("Nav.allTemples")}
              </Link>
            </EmptyState>
          )}
        </section>
      ) : (
        <section aria-labelledby="search-browse">
          <p className="mb-6 text-secondary-text">{t("SearchPage.emptyQuery")}</p>
          <SectionHeader
            id="search-browse"
            as="h2"
            title={t("SearchPage.browseCategories")}
          />
          <ul className="flex flex-wrap gap-2">
            {[...dedicatedCategories, ...genericCategories].map((category) => (
              <li key={category}>
                <Link
                  href={categoryRoute(category)}
                  className="inline-flex rounded-full border border-border bg-white px-4 py-2 text-sm font-medium text-primary-text transition-colors hover:border-primary hover:bg-light-orange hover:text-dark-saffron focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
                >
                  {t(`Categories.${category}`)}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}

export default async function SearchPage({
  params,
  searchParams,
}: LocaleParams & { searchParams: SearchParamsInput }) {
  const locale = await resolveLocale(params);
  const t = await getTranslations({ locale });

  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
      <Breadcrumb items={[{ label: t("Breadcrumb.search") }]} />
      <h1 className="font-heading text-3xl font-semibold text-primary-text sm:text-4xl">
        {t("Search.title")}
      </h1>
      <Suspense fallback={<LoadingSkeleton count={6} />}>
        <SearchResults locale={locale} searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
