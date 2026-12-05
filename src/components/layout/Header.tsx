import { Suspense } from "react";
import { Flower2, Search } from "lucide-react";
import { useTranslations } from "next-intl";

import { SearchBar } from "@/components/common/SearchBar";
import { LanguageSelector } from "@/components/layout/LanguageSelector";
import { MainNavigation } from "@/components/layout/MainNavigation";
import { MobileNavigation } from "@/components/layout/MobileNavigation";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "@/i18n/routing";

export function Header() {
  const t = useTranslations("Header");
  const meta = useTranslations("Meta");
  const nav = useTranslations("Nav");
  const common = useTranslations("Common");

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-cream/90 backdrop-blur supports-[backdrop-filter]:bg-cream/75">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-2 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-white"
      >
        {common("skipToContent")}
      </a>

      <div className="mx-auto flex h-16 max-w-7xl items-center gap-3 px-4 sm:px-6 lg:gap-5 lg:px-8">
        <Suspense fallback={<Skeleton className="size-10 lg:hidden" />}>
          <MobileNavigation className="lg:hidden" />
        </Suspense>

        <Link
          href="/"
          aria-label={t("logoAlt")}
          className="flex shrink-0 items-center gap-2 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
        >
          <span className="flex size-9 items-center justify-center rounded-full bg-primary text-white">
            <Flower2 className="size-5" aria-hidden="true" />
          </span>
          <span className="font-heading text-lg font-semibold leading-none text-primary-text sm:text-xl">
            {meta("siteName")}
          </span>
        </Link>

        <Suspense fallback={<div className="hidden min-w-0 flex-1 lg:block" />}>
          <MainNavigation className="hidden min-w-0 flex-1 justify-center lg:flex" />
        </Suspense>

        <div className="ml-auto flex shrink-0 items-center gap-2">
          <SearchBar
            variant="header"
            placeholder={t("searchPlaceholderShort")}
            className="hidden w-40 lg:flex xl:w-44"
          />
          <Button asChild variant="ghost" size="icon" className="lg:hidden">
            <Link href="/search" aria-label={nav("search")}>
              <Search className="size-5" aria-hidden="true" />
            </Link>
          </Button>
          <Suspense fallback={<Skeleton className="h-9 w-14 rounded-full" />}>
            <LanguageSelector />
          </Suspense>
        </div>
      </div>
    </header>
  );
}
