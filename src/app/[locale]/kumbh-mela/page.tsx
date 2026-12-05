import type { Metadata } from "next";
import Image from "next/image";
import { Info } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { Breadcrumb } from "@/components/common/Breadcrumb";
import { HeroSection } from "@/components/common/HeroSection";
import { SectionHeader } from "@/components/common/SectionHeader";
import { KumbhEventList } from "@/components/kumbh/KumbhEventList";
import { Link } from "@/i18n/routing";
import { getHistoricalKumbhEvents, getUpcomingKumbhEvents, kumbhCities } from "@/data/kumbh";
import {
  localeStaticParams,
  metadataLocale,
  resolveLocale,
  type LocaleParams,
} from "@/lib/page";
import { buildAlternates, canonicalUrl } from "@/lib/seo";
import { t as localized } from "@/types/locale";

export const generateStaticParams = localeStaticParams;

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const locale = await metadataLocale(params);
  const t = await getTranslations({ locale, namespace: "Kumbh" });
  return {
    title: t("title"),
    description: t("subtitle"),
    alternates: buildAlternates(locale, "/kumbh-mela"),
    openGraph: {
      title: t("title"),
      description: t("subtitle"),
      url: canonicalUrl(locale, "/kumbh-mela"),
      locale,
    },
  };
}

export default async function KumbhMelaPage({ params }: LocaleParams) {
  const locale = await resolveLocale(params);
  const t = await getTranslations({ locale });
  const upcoming = getUpcomingKumbhEvents();
  const historical = getHistoricalKumbhEvents();

  return (
    <>
      <HeroSection
        size="compact"
        title={t("Kumbh.title")}
        subtitle={t("Kumbh.subtitle")}
        image="/images/kumbh-mela/common/cover.jpg"
      />
      <div className="mx-auto max-w-7xl space-y-14 px-4 py-8 sm:px-6 lg:px-8">
        <Breadcrumb items={[{ label: t("Kumbh.title") }]} />

        <section aria-labelledby="kumbh-cities">
          <SectionHeader id="kumbh-cities" title={t("KumbhPage.allCities")} />
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {kumbhCities.map((city) => {
              const name = localized(city.name, locale);
              return (
                <li key={city.slug}>
                  <article className="group relative flex h-full flex-col overflow-hidden rounded-card border border-border bg-white shadow-card transition-shadow focus-within:ring-2 focus-within:ring-primary/50 hover:shadow-soft">
                    <div className="relative aspect-[4/3] bg-light-orange">
                      <Image
                        src={city.coverImage}
                        alt=""
                        fill
                        sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="flex flex-1 flex-col gap-2 p-4">
                      <h3 className="font-heading text-lg font-semibold text-primary-text">
                        <Link
                          href={`/kumbh-mela/${city.slug}`}
                          className="outline-none after:absolute after:inset-0 after:content-['']"
                        >
                          {name}
                        </Link>
                      </h3>
                      <p className="text-xs font-medium text-dark-saffron">
                        {t("KumbhPage.river")}: {localized(city.river, locale)}
                      </p>
                      <p className="line-clamp-3 text-sm leading-relaxed text-secondary-text">
                        {localized(city.shortDescription, locale)}
                      </p>
                      <span className="mt-auto pt-1 text-sm font-medium text-primary">
                        {t("Kumbh.viewCity", { city: name })}
                      </span>
                    </div>
                  </article>
                </li>
              );
            })}
          </ul>
        </section>

        <section aria-labelledby="kumbh-upcoming">
          <SectionHeader id="kumbh-upcoming" title={t("KumbhPage.upcomingTitle")} />
          <p className="mb-6 flex items-start gap-2 rounded-lg bg-light-orange px-4 py-3 text-sm text-dark-saffron">
            <Info className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            {t("Kumbh.dateDisclaimer")}
          </p>
          <KumbhEventList events={upcoming} locale={locale} />
        </section>

        <section aria-labelledby="kumbh-history">
          <SectionHeader id="kumbh-history" title={t("KumbhPage.historicalTitle")} />
          <KumbhEventList events={historical} locale={locale} />
        </section>
      </div>
    </>
  );
}
