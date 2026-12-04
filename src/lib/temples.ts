import { allTemples } from "@/data/temples";
import { slugify } from "@/lib/utils";
import { defaultLocale, t, type Locale } from "@/types/locale";
import type { Temple, TempleCategory, TempleFilters } from "@/types/temple";

export interface StateOption {
  slug: string;
  name: string;
  count: number;
}

export interface CityOption {
  slug: string;
  name: string;
  stateSlug: string;
  count: number;
}

export function getAllTemples(): Temple[] {
  return allTemples;
}

export function getTempleBySlug(
  slug: string,
  category?: TempleCategory | string
): Temple | undefined {
  return allTemples.find(
    (temple) =>
      temple.slug === slug &&
      (!category || temple.categories.includes(category as TempleCategory))
  );
}

export function getTemplesByCategory(category: TempleCategory | string): Temple[] {
  return allTemples.filter((temple) =>
    temple.categories.includes(category as TempleCategory)
  );
}

export function getTemplesByState(stateSlug: string): Temple[] {
  return allTemples.filter((temple) => temple.stateSlug === stateSlug);
}

function normalize(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

function searchableText(temple: Temple, locale: Locale): string {
  const parts: string[] = [
    t(temple.name, locale),
    temple.name.en,
    t(temple.mainDeity, locale),
    t(temple.city, locale),
    t(temple.state, locale),
    t(temple.shortDescription, locale),
    ...(temple.alternativeNames?.[locale] ?? temple.alternativeNames?.en ?? []),
    ...temple.categories,
  ];
  return normalize(parts.join(" "));
}

export function searchTemples(
  query: string,
  locale: Locale = defaultLocale,
  source: Temple[] = allTemples
): Temple[] {
  const tokens = normalize(query).split(/\s+/).filter(Boolean);
  if (tokens.length === 0) return source;
  return source.filter((temple) => {
    const haystack = searchableText(temple, locale);
    return tokens.every((token) => haystack.includes(token));
  });
}

export function filterTemples(
  filters: TempleFilters = {},
  locale: Locale = defaultLocale,
  source: Temple[] = allTemples
): Temple[] {
  let result = source;

  if (filters.query) result = searchTemples(filters.query, locale, result);
  if (filters.state) {
    result = result.filter((temple) => temple.stateSlug === filters.state);
  }
  if (filters.city) {
    result = result.filter((temple) => slugify(temple.city.en) === filters.city);
  }
  if (filters.category) {
    result = result.filter((temple) =>
      temple.categories.includes(filters.category as TempleCategory)
    );
  }
  if (filters.deity) {
    result = result.filter((temple) => slugify(temple.mainDeity.en) === filters.deity);
  }
  if (filters.circuit) {
    result = result.filter((temple) =>
      temple.circuits?.includes(filters.circuit as never)
    );
  }
  if (filters.historicalPeriod) {
    result = result.filter(
      (temple) =>
        temple.historicalPeriod &&
        slugify(temple.historicalPeriod.en) === filters.historicalPeriod
    );
  }

  const sorted = [...result];
  switch (filters.sort) {
    case "name-desc":
      sorted.sort((a, b) => t(b.name, locale).localeCompare(t(a.name, locale), locale));
      break;
    case "recent":
      sorted.sort(
        (a, b) => Number(Boolean(b.recentlyAdded)) - Number(Boolean(a.recentlyAdded))
      );
      break;
    case "name-asc":
      sorted.sort((a, b) => t(a.name, locale).localeCompare(t(b.name, locale), locale));
      break;
    default:
      break;
  }
  return sorted;
}

export function getRelatedTemples(temple: Temple, limit = 4): Temple[] {
  const explicit = (temple.relatedTempleIds ?? [])
    .map((id) => allTemples.find((candidate) => candidate.id === id))
    .filter((candidate): candidate is Temple => Boolean(candidate));

  const seen = new Set<string>([temple.id, ...explicit.map((item) => item.id)]);
  const scored = allTemples
    .filter((candidate) => !seen.has(candidate.id))
    .map((candidate) => {
      let score = 0;
      if (candidate.stateSlug === temple.stateSlug) score += 2;
      score += candidate.categories.filter((c) => temple.categories.includes(c)).length * 3;
      if (candidate.mainDeity.en === temple.mainDeity.en) score += 1;
      return { candidate, score };
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((entry) => entry.candidate);

  return [...explicit, ...scored].slice(0, limit);
}

export function getStates(
  locale: Locale = defaultLocale,
  source: Temple[] = allTemples
): StateOption[] {
  const map = new Map<string, StateOption>();
  for (const temple of source) {
    const existing = map.get(temple.stateSlug);
    if (existing) existing.count += 1;
    else {
      map.set(temple.stateSlug, {
        slug: temple.stateSlug,
        name: t(temple.state, locale),
        count: 1,
      });
    }
  }
  return [...map.values()].sort((a, b) => a.name.localeCompare(b.name, locale));
}

export function getCities(
  stateSlug?: string,
  locale: Locale = defaultLocale,
  source: Temple[] = allTemples
): CityOption[] {
  const map = new Map<string, CityOption>();
  for (const temple of source) {
    if (stateSlug && temple.stateSlug !== stateSlug) continue;
    const slug = slugify(temple.city.en);
    const existing = map.get(slug);
    if (existing) existing.count += 1;
    else {
      map.set(slug, {
        slug,
        name: t(temple.city, locale),
        stateSlug: temple.stateSlug,
        count: 1,
      });
    }
  }
  return [...map.values()].sort((a, b) => a.name.localeCompare(b.name, locale));
}

/** Parse Next.js `searchParams` (q, state, city, category, sort) into TempleFilters. */
export function parseFilterParams(
  params: Record<string, string | string[] | undefined>
): TempleFilters {
  const first = (value: string | string[] | undefined) =>
    Array.isArray(value) ? value[0] : value;
  const sort = first(params.sort);
  return {
    query: first(params.q) || undefined,
    state: first(params.state) || undefined,
    city: first(params.city) || undefined,
    category: first(params.category) || undefined,
    deity: first(params.deity) || undefined,
    circuit: first(params.circuit) || undefined,
    historicalPeriod: first(params.period) || undefined,
    sort:
      sort === "name-asc" || sort === "name-desc" || sort === "recent" ? sort : undefined,
  };
}

export function getFeaturedTemples(limit = 8): Temple[] {
  return allTemples.filter((temple) => temple.featured).slice(0, limit);
}

export function getRecentlyAddedTemples(limit = 8): Temple[] {
  return allTemples.filter((temple) => temple.recentlyAdded).slice(0, limit);
}
