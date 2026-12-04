"use client";

import { Suspense, useState, useTransition } from "react";
import { useSearchParams } from "next/navigation";
import { RotateCcw, Search } from "lucide-react";
import { useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { usePathname, useRouter } from "@/i18n/routing";
import { cn } from "@/lib/utils";

export interface FilterOption {
  value: string;
  label: string;
}

interface TempleFiltersProps {
  states?: FilterOption[];
  cities?: FilterOption[];
  categories?: FilterOption[];
  className?: string;
}

const ALL = "__all__";
const SORT_OPTIONS = ["name-asc", "name-desc", "recent"] as const;

function TempleFiltersInner({ states, cities, categories, className }: TempleFiltersProps) {
  const t = useTranslations("Filters");
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();
  const [query, setQuery] = useState(searchParams.get("q") ?? "");

  const current = {
    state: searchParams.get("state") ?? ALL,
    city: searchParams.get("city") ?? ALL,
    category: searchParams.get("category") ?? ALL,
    sort: searchParams.get("sort") ?? ALL,
  };

  const activeCount = [
    searchParams.get("q"),
    searchParams.get("state"),
    searchParams.get("city"),
    searchParams.get("category"),
    searchParams.get("sort"),
  ].filter(Boolean).length;

  function update(next: Record<string, string | null>) {
    const params = new URLSearchParams(searchParams.toString());
    for (const [key, value] of Object.entries(next)) {
      if (!value || value === ALL) params.delete(key);
      else params.set(key, value);
    }
    params.delete("page");
    const qs = params.toString();
    startTransition(() => {
      router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    });
  }

  function reset() {
    setQuery("");
    startTransition(() => router.replace(pathname, { scroll: false }));
  }

  const sortLabels: Record<(typeof SORT_OPTIONS)[number], string> = {
    "name-asc": t("sort.nameAsc"),
    "name-desc": t("sort.nameDesc"),
    recent: t("sort.recent"),
  };

  return (
    <form
      role="search"
      aria-label={t("title")}
      aria-busy={isPending}
      onSubmit={(event) => {
        event.preventDefault();
        update({ q: query.trim() });
      }}
      className={cn(
        "rounded-card border border-border bg-white p-4 shadow-card sm:p-5",
        className
      )}
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-1.5 sm:col-span-2 lg:col-span-4">
          <Label htmlFor="filter-q">{t("searchPlaceholder")}</Label>
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-secondary-text"
              aria-hidden="true"
            />
            <Input
              id="filter-q"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              onBlur={() => {
                if (query.trim() !== (searchParams.get("q") ?? "")) update({ q: query.trim() });
              }}
              placeholder={t("searchPlaceholder")}
              className="pl-10"
            />
          </div>
        </div>

        {states && states.length > 0 && (
          <FilterSelect
            id="filter-state"
            label={t("state")}
            allLabel={t("allStates")}
            value={current.state}
            options={states}
            onChange={(value) => update({ state: value, city: null })}
          />
        )}
        {cities && cities.length > 0 && (
          <FilterSelect
            id="filter-city"
            label={t("city")}
            allLabel={t("allCities")}
            value={current.city}
            options={cities}
            onChange={(value) => update({ city: value })}
          />
        )}
        {categories && categories.length > 0 && (
          <FilterSelect
            id="filter-category"
            label={t("category")}
            allLabel={t("allCategories")}
            value={current.category}
            options={categories}
            onChange={(value) => update({ category: value })}
          />
        )}
        <FilterSelect
          id="filter-sort"
          label={t("sort.label")}
          allLabel={t("sort.label")}
          value={current.sort}
          options={SORT_OPTIONS.map((value) => ({ value, label: sortLabels[value] }))}
          onChange={(value) => update({ sort: value })}
          hideAllOption
        />
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-secondary-text" aria-live="polite">
          {t("activeFilters", { count: activeCount })}
        </p>
        <div className="flex gap-2">
          <Button type="button" variant="ghost" size="sm" onClick={reset} disabled={activeCount === 0}>
            <RotateCcw aria-hidden="true" />
            {t("clearAll")}
          </Button>
          <Button type="submit" size="sm">
            {t("title")}
          </Button>
        </div>
      </div>
    </form>
  );
}

interface FilterSelectProps {
  id: string;
  label: string;
  allLabel: string;
  value: string;
  options: FilterOption[];
  onChange: (value: string) => void;
  hideAllOption?: boolean;
}

function FilterSelect({
  id,
  label,
  allLabel,
  value,
  options,
  onChange,
  hideAllOption,
}: FilterSelectProps) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor={id}>{label}</Label>
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger id={id}>
          <SelectValue placeholder={allLabel} />
        </SelectTrigger>
        <SelectContent>
          {!hideAllOption && <SelectItem value={ALL}>{allLabel}</SelectItem>}
          {options.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}

/** URL-driven filters (q, state, city, category, sort). Wrapped in Suspense for useSearchParams. */
export function TempleFilters(props: TempleFiltersProps) {
  return (
    <Suspense fallback={<Skeleton className="h-52 w-full rounded-card" />}>
      <TempleFiltersInner {...props} />
    </Suspense>
  );
}
