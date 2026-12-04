import type { Metadata } from "next";
import { Info } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Suspense } from "react";

import { Breadcrumb, type BreadcrumbItem } from "@/components/common/Breadcrumb";
import { HeroSection } from "@/components/common/HeroSection";
import { LoadingSkeleton } from "@/components/common/LoadingSkeleton";
import { FilteredTempleList } from "@/components/temple/FilteredTempleList";
import { buttonVariants } from "@/components/ui/button";
import { categoryRoute } from "@/data/helpers";
import { Link } from "@/i18n/routing";
import type { SearchParamsInput } from "@/lib/page";
import { buildAlternates, canonicalUrl } from "@/lib/seo";
import { cn } from "@/lib/utils";
import type { Locale } from "@/types/locale";
import type { Temple, TempleCategory } from "@/types/temple";

interface CategoryListingPageProps {
  locale: Locale;
  category: TempleCategory;
  temples: Temple[];
  searchParams: SearchParamsInput;
  /** Breadcrumb crumbs between Home and the current page (e.g. Temples). */
  parents?: BreadcrumbItem[];
  /** Distinguishing note shown for Char Dham / Chota Char Dham. */
  note?: "charDham" | "chotaCharDham";
}

export async function categoryListingMetadata(
  locale: Locale,
  category: TempleCategory
): Promise<Metadata> {
  const t = await getTranslations({ locale });
  const path = categoryRoute(category);
  const title = t(`Categories.${category}`);
  const description = t(`Listing.descriptions.${category}`);
  return {
    title,
    description,
    alternates: buildAlternates(locale, path),
    openGraph: { title, description, url: canonicalUrl(locale, path), locale },
  };
}

/** Shared listing page: hero, breadcrumb, filters (Suspense) and temple grid. */
export async function CategoryListingPage({
  locale,
  category,
  temples,
  searchParams,
  parents = [],
  note,
}: CategoryListingPageProps) {
  const t = await getTranslations({ locale });
  const title = t(`Categories.${category}`);
  const noteKey = note === "charDham" ? "charDhamNote" : "chotaCharDhamNote";
  const noteTarget = note === "charDham" ? "/chota-char-dham" : "/char-dham";

  return (
    <>
      <HeroSection
        size="compact"
        eyebrow={t("Listing.count", { count: temples.length })}
        title={title}
        subtitle={t(`Listing.descriptions.${category}`)}
        image={temples[0]?.coverImage}
      />
      <div className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6 lg:px-8">
        <Breadcrumb items={[...parents, { label: title }]} />

        {note && (
          <aside
            aria-label={t("Listing.noteLabel")}
            className="flex gap-3 rounded-card border border-border bg-light-orange p-5 text-dark-saffron"
          >
            <Info className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
            <div className="space-y-2">
              <h2 className="font-heading text-lg font-semibold text-primary-text">
                {t(`Listing.${noteKey}.title`)}
              </h2>
              <p className="text-sm leading-relaxed text-secondary-text">
                {t(`Listing.${noteKey}.body`)}
              </p>
              <Link
                href={noteTarget}
                className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
              >
                {t(`Listing.${noteKey}.link`)}
              </Link>
            </div>
          </aside>
        )}

        <Suspense fallback={<LoadingSkeleton count={6} />}>
          <FilteredTempleList
            locale={locale}
            temples={temples}
            searchParams={searchParams}
          />
        </Suspense>
      </div>
    </>
  );
}
