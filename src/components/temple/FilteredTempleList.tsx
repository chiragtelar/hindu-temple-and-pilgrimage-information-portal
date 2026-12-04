import { getTranslations } from "next-intl/server";

import { TempleFilters, type FilterOption } from "@/components/temple/TempleFilters";
import { TempleGrid } from "@/components/temple/TempleGrid";
import {
  filterTemples,
  getCities,
  getStates,
  parseFilterParams,
} from "@/lib/temples";
import type { SearchParamsInput } from "@/lib/page";
import type { Locale } from "@/types/locale";
import type { Temple } from "@/types/temple";

interface FilteredTempleListProps {
  locale: Locale;
  /** Source set to filter (e.g. all temples of a category). */
  temples: Temple[];
  searchParams: SearchParamsInput;
  /** Show the category dropdown (useful on mixed-category lists). */
  withCategoryFilter?: boolean;
  /** Hide the state dropdown (e.g. on a state page). */
  withStateFilter?: boolean;
  priorityCount?: number;
}

/**
 * Reads `searchParams` (dynamic) and renders filters + results.
 * Always render inside a `<Suspense>` boundary.
 */
export async function FilteredTempleList({
  locale,
  temples,
  searchParams,
  withCategoryFilter = false,
  withStateFilter = true,
  priorityCount = 3,
}: FilteredTempleListProps) {
  const t = await getTranslations({ locale });
  const params = await searchParams;
  const filters = parseFilterParams(params);
  const results = filterTemples(filters, locale, temples);

  const states: FilterOption[] = withStateFilter
    ? getStates(locale, temples).map((s) => ({ value: s.slug, label: s.name }))
    : [];
  const cities: FilterOption[] = getCities(filters.state, locale, temples).map((c) => ({
    value: c.slug,
    label: c.name,
  }));
  const categories: FilterOption[] = withCategoryFilter
    ? [...new Set(temples.flatMap((temple) => temple.categories))].map((category) => ({
        value: category,
        label: t(`Categories.${category}`),
      }))
    : [];

  return (
    <div className="space-y-6">
      <TempleFilters
        states={states}
        cities={cities}
        categories={categories}
      />
      <p className="text-sm text-secondary-text" aria-live="polite">
        {results.length === temples.length
          ? t("Listing.count", { count: results.length })
          : t("Listing.filteredCount", { shown: results.length, total: temples.length })}
      </p>
      <TempleGrid temples={results} priorityCount={priorityCount} />
    </div>
  );
}
