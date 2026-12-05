import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, Compass, Search } from "lucide-react";
import { getTranslations } from "next-intl/server";
import type { ReactNode } from "react";

import { HeroSection } from "@/components/common/HeroSection";
import { Newsletter } from "@/components/common/Newsletter";
import { SearchBar } from "@/components/common/SearchBar";
import { SectionHeader } from "@/components/common/SectionHeader";
import { CategoryCircles } from "@/components/home/CategoryCircles";
import { TempleGrid } from "@/components/temple/TempleGrid";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { festivals } from "@/data/festivals";
import { kumbhCities } from "@/data/kumbh";
import { allTemples, getTempleById, getTemplesByPrimaryCategory } from "@/data/temples";
import { templeHref } from "@/data/helpers";
import { Link } from "@/i18n/routing";
import { localeStaticParams, metadataLocale, resolveLocale, type LocaleParams } from "@/lib/page";
import { buildAlternates, canonicalUrl } from "@/lib/seo";
import { getRecentlyAddedTemples, getStates } from "@/lib/temples";
import { cn } from "@/lib/utils";
import { t as localized } from "@/types/locale";
import type { PilgrimageCircuit } from "@/types/temple";

export const generateStaticParams = localeStaticParams;

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const locale = await metadataLocale(params);
  const t = await getTranslations({ locale, namespace: "Meta" });
  const title = `${t("siteName")} — ${t("tagline")}`;
  return {
    title: { absolute: title },
    description: t("description"),
    alternates: buildAlternates(locale),
    openGraph: {
      title,
      description: t("description"),
      url: canonicalUrl(locale),
      locale,
    },
  };
}

const circuitCards: { circuit: PilgrimageCircuit; href: string }[] = [
  { circuit: "shakti-peeth", href: "/shakti-peeth" },
  { circuit: "jyotirlinga", href: "/jyotirlinga" },
  { circuit: "char-dham", href: "/char-dham" },
  { circuit: "chota-char-dham", href: "/chota-char-dham" },
  { circuit: "kumbh", href: "/kumbh-mela" },
];

const guideCards = [
  { key: "shaktiPeeth", href: "/shakti-peeth" },
  { key: "jyotirlinga", href: "/jyotirlinga" },
  { key: "kumbh", href: "/kumbh-mela" },
  { key: "chotaCharDham", href: "/chota-char-dham" },
] as const;

function Band({
  children,
  tinted = false,
  labelledBy,
}: {
  children: ReactNode;
  tinted?: boolean;
  labelledBy?: string;
}) {
  const Tag = labelledBy ? "section" : "div";
  return (
    <Tag aria-labelledby={labelledBy} className={cn("py-12 sm:py-16", tinted && "bg-white")}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">{children}</div>
    </Tag>
  );
}

const cardLink =
  "flex h-full flex-col gap-2 rounded-card border border-border bg-white p-5 shadow-card transition-shadow hover:shadow-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50";

export default async function HomePage({ params }: LocaleParams) {
  const locale = await resolveLocale(params);
  const t = await getTranslations({ locale });

  const shakti = getTemplesByPrimaryCategory("shakti-peeth").slice(0, 8);
  const jyotirlingas = getTemplesByPrimaryCategory("jyotirlinga");
  const charDham = getTemplesByPrimaryCategory("char-dham");
  const famous = getTemplesByPrimaryCategory("famous").slice(0, 4);
  const ancient = getTemplesByPrimaryCategory("ancient").slice(0, 4);
  const states = getStates(locale);
  const recent = getRecentlyAddedTemples(4);

  return (
    <div className="pb-[5.25rem] md:pb-0">
      {/* 1. Hero */}
      <HeroSection
        eyebrow={t("Home.hero.eyebrow")}
        title={t("Home.hero.title")}
        subtitle={t("Home.hero.subtitle")}
      >
        <div className="space-y-5">
          <SearchBar placeholder={t("Home.hero.searchPlaceholder")} />
          <div className="flex flex-wrap gap-3">
            <Link href="/temples" className={cn(buttonVariants({ size: "lg" }))}>
              <Compass aria-hidden="true" />
              {t("Home.hero.primaryCta")}
            </Link>
            <Link
              href="/kumbh-mela"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "border-white/40 bg-white/10 text-white backdrop-blur hover:border-white hover:bg-white/20 hover:text-white"
              )}
            >
              {t("Home.hero.secondaryCta")}
            </Link>
          </div>
        </div>
      </HeroSection>

      {/* Category circles — quick links to listing pages */}
      <CategoryCircles />

      {/* 2. Search teaser */}
      <Band labelledBy="home-search" tinted>
        <div className="flex flex-col items-start gap-4 rounded-card border border-border bg-saffron-gradient p-6 shadow-card sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div className="max-w-xl">
            <h2 id="home-search" className="font-heading text-2xl font-semibold text-primary-text">
              {t("Home.sections.search.title")}
            </h2>
            <p className="mt-2 text-secondary-text">{t("Home.sections.search.subtitle")}</p>
            <p className="mt-2 text-sm text-dark-saffron">{t("HomeExtra.searchHint")}</p>
          </div>
          <Link href="/search" className={cn(buttonVariants({ size: "lg" }), "shrink-0")}>
            <Search aria-hidden="true" />
            {t("Common.search")}
          </Link>
        </div>
      </Band>

      {/* 3. Shakti Peeth */}
      <Band labelledBy="home-shakti">
        <SectionHeader
          id="home-shakti"
          title={t("Home.sections.shaktiPeeth.title")}
          subtitle={t("Home.sections.shaktiPeeth.subtitle")}
          action={{ href: "/shakti-peeth", label: t("Common.viewAll") }}
        />
        <TempleGrid temples={shakti} columns={4} />
      </Band>

      {/* 4. Jyotirlingas */}
      <Band labelledBy="home-jyotirlinga" tinted>
        <SectionHeader
          id="home-jyotirlinga"
          title={t("Home.sections.jyotirlinga.title")}
          subtitle={t("Home.sections.jyotirlinga.subtitle")}
          action={{ href: "/jyotirlinga", label: t("Common.viewAll") }}
        />
        <TempleGrid temples={jyotirlingas.slice(0, 8)} columns={4} />
      </Band>

      {/* 5. Char Dham */}
      <Band labelledBy="home-char-dham">
        <SectionHeader
          id="home-char-dham"
          title={t("Home.sections.charDham.title")}
          subtitle={t("Home.sections.charDham.subtitle")}
          action={{ href: "/char-dham", label: t("Common.viewAll") }}
        />
        <TempleGrid temples={charDham} columns={4} />
      </Band>

      {/* 6. Famous */}
      <Band labelledBy="home-famous" tinted>
        <SectionHeader
          id="home-famous"
          title={t("Home.sections.famous.title")}
          subtitle={t("Home.sections.famous.subtitle")}
          action={{ href: "/temples/famous", label: t("Common.viewAll") }}
        />
        <TempleGrid temples={famous} columns={4} />
      </Band>

      {/* 7. Ancient */}
      <Band labelledBy="home-ancient">
        <SectionHeader
          id="home-ancient"
          title={t("Home.sections.ancient.title")}
          subtitle={t("Home.sections.ancient.subtitle")}
          action={{ href: "/temples/ancient", label: t("Common.viewAll") }}
        />
        <TempleGrid temples={ancient} columns={4} />
      </Band>

      {/* 8. By state */}
      <Band labelledBy="home-states" tinted>
        <SectionHeader
          id="home-states"
          title={t("Home.sections.byState.title")}
          subtitle={t("Home.sections.byState.subtitle")}
          action={{ href: "/temples", label: t("Common.viewAll") }}
        />
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {states.map((state) => (
            <li key={state.slug}>
              <Link
                href={`/temples/state/${state.slug}`}
                className="group flex items-center justify-between rounded-card border border-border bg-cream px-4 py-3 transition-colors hover:border-primary hover:bg-light-orange focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
              >
                <span className="font-medium text-primary-text">{state.name}</span>
                <Badge variant="secondary">
                  {t("HomeExtra.templesCount", { count: state.count })}
                </Badge>
              </Link>
            </li>
          ))}
        </ul>
      </Band>

      {/* 9. Popular pilgrimages */}
      <Band labelledBy="home-pilgrimages">
        <SectionHeader
          id="home-pilgrimages"
          title={t("Home.sections.popularPilgrimages.title")}
          subtitle={t("Home.sections.popularPilgrimages.subtitle")}
        />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {circuitCards.map(({ circuit, href }) => {
            const count =
              circuit === "kumbh"
                ? kumbhCities.length
                : allTemples.filter((temple) => temple.circuits?.includes(circuit)).length;
            return (
              <li key={circuit}>
                <Link href={href} className={cardLink}>
                  <span className="font-heading text-lg font-semibold text-primary-text">
                    {t(`Circuits.${circuit}`)}
                  </span>
                  <span className="text-sm text-secondary-text">
                    {circuit === "kumbh"
                      ? t("Home.sections.kumbh.subtitle")
                      : t(`Listing.descriptions.${circuit}`)}
                  </span>
                  <span className="mt-auto flex items-center justify-between pt-2 text-sm font-medium text-primary">
                    {circuit === "kumbh"
                      ? t("Kumbh.title")
                      : t("HomeExtra.templesCount", { count })}
                    <ArrowRight className="size-4 rtl:rotate-180" aria-hidden="true" />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </Band>

      {/* 10. Kumbh teaser */}
      <Band labelledBy="home-kumbh" tinted>
        <SectionHeader
          id="home-kumbh"
          title={t("Home.sections.kumbh.title")}
          subtitle={t("Home.sections.kumbh.subtitle")}
          action={{ href: "/kumbh-mela", label: t("Common.viewAll") }}
        />
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {kumbhCities.map((city) => {
            const name = localized(city.name, locale);
            return (
              <li key={city.slug}>
                <article className="group relative h-full overflow-hidden rounded-card border border-border bg-cream shadow-card transition-shadow focus-within:ring-2 focus-within:ring-primary/50 hover:shadow-soft">
                  <div className="relative aspect-[4/3] bg-light-orange">
                    <Image
                      src={city.coverImage}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="space-y-1 p-4">
                    <h3 className="font-heading text-lg font-semibold text-primary-text">
                      <Link
                        href={`/kumbh-mela/${city.slug}`}
                        className="outline-none after:absolute after:inset-0 after:content-['']"
                      >
                        {name}
                      </Link>
                    </h3>
                    <p className="text-sm text-secondary-text">{localized(city.river, locale)}</p>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      </Band>

      {/* 11. Festivals */}
      <Band labelledBy="home-festivals">
        <SectionHeader
          id="home-festivals"
          title={t("Home.sections.festivals.title")}
          subtitle={t("Home.sections.festivals.subtitle")}
        />
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {festivals.map((festival) => {
            const related = festival.relatedTempleIds
              .map((id) => getTempleById(id))
              .find(Boolean);
            return (
              <li key={festival.id}>
                <article className="flex h-full flex-col overflow-hidden rounded-card border border-border bg-white shadow-card">
                  <div className="relative aspect-[16/9] bg-light-orange">
                    <Image
                      src={festival.coverImage}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col gap-2 p-4">
                    <h3 className="font-heading text-lg font-semibold text-primary-text">
                      {localized(festival.name, locale)}
                    </h3>
                    <p className="line-clamp-3 text-sm leading-relaxed text-secondary-text">
                      {localized(festival.shortDescription, locale)}
                    </p>
                    <p className="text-xs text-dark-saffron">
                      <span className="font-semibold">{t("HomeExtra.typicalPeriod")}:</span>{" "}
                      {localized(festival.typicalPeriod, locale)}
                    </p>
                    {related && (
                      <Link
                        href={templeHref(related)}
                        className="mt-auto pt-1 text-sm font-medium text-primary hover:text-dark-saffron hover:underline"
                      >
                        {t("HomeExtra.festivalLink")}: {localized(related.name, locale)}
                      </Link>
                    )}
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      </Band>

      {/* 12. Recently added */}
      {recent.length > 0 && (
        <Band labelledBy="home-recent" tinted>
          <SectionHeader
            id="home-recent"
            title={t("Home.sections.recentlyAdded.title")}
            subtitle={t("Home.sections.recentlyAdded.subtitle")}
          />
          <TempleGrid temples={recent} columns={4} />
        </Band>
      )}

      {/* 13. Guides */}
      <Band labelledBy="home-guides">
        <SectionHeader
          id="home-guides"
          title={t("Home.sections.guides.title")}
          subtitle={t("Home.sections.guides.subtitle")}
        />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {guideCards.map(({ key, href }) => (
            <li key={key}>
              <Link href={href} className={cardLink}>
                <span className="font-heading text-lg font-semibold text-primary-text">
                  {t(`HomeExtra.guides.${key}.title`)}
                </span>
                <span className="text-sm leading-relaxed text-secondary-text">
                  {t(`HomeExtra.guides.${key}.description`)}
                </span>
                <span className="mt-auto flex items-center gap-1 pt-2 text-sm font-medium text-primary">
                  {t("HomeExtra.explore")}
                  <ArrowRight className="size-4 rtl:rotate-180" aria-hidden="true" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Band>

      {/* 14. Newsletter */}
      <Band>
        <Newsletter />
      </Band>
    </div>
  );
}
