import Image from "next/image";
import { CalendarDays, MapPin, Sparkles } from "lucide-react";
import { getTranslations } from "next-intl/server";
import type { ReactNode } from "react";

import { Breadcrumb, type BreadcrumbItem } from "@/components/common/Breadcrumb";
import { FAQSection } from "@/components/common/FAQSection";
import { ShareButtons } from "@/components/common/ShareButtons";
import { JsonLd } from "@/components/seo/JsonLd";
import { BookmarkButton } from "@/components/temple/BookmarkButton";
import { RelatedTemples } from "@/components/temple/RelatedTemples";
import { TableOfContents, type TocItem } from "@/components/temple/TableOfContents";
import { TempleGallery } from "@/components/temple/TempleGallery";
import { TempleMap } from "@/components/temple/TempleMap";
import { TempleTimings } from "@/components/temple/TempleTimings";
import { TempleTravelGuide } from "@/components/temple/TempleTravelGuide";
import { Badge } from "@/components/ui/badge";
import { categoryRoute, templeHref } from "@/data/helpers";
import { Link } from "@/i18n/routing";
import { absoluteUrl, canonicalUrl } from "@/lib/seo";
import { getRelatedTemples } from "@/lib/temples";
import { t as localized, tArray, type Locale } from "@/types/locale";
import type { Temple } from "@/types/temple";

interface TempleDetailViewProps {
  temple: Temple;
  locale: Locale;
}

const headingClass = "font-heading mb-4 text-2xl font-semibold text-primary-text";

function paragraphs(text: string): string[] {
  return text
    .split(/\n{2,}/)
    .map((part) => part.trim())
    .filter(Boolean);
}

function TextSection({
  id,
  title,
  text,
  children,
}: {
  id: string;
  title: string;
  text?: string;
  children?: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="scroll-mt-24">
      <h2 id={`${id}-heading`} className={headingClass}>
        {title}
      </h2>
      {text && (
        <div className="space-y-4 leading-relaxed text-secondary-text">
          {paragraphs(text).map((part, index) => (
            <p key={index}>{part}</p>
          ))}
        </div>
      )}
      {children}
    </section>
  );
}

export async function TempleDetailView({ temple, locale }: TempleDetailViewProps) {
  const t = await getTranslations({ locale });
  const name = localized(temple.name, locale);
  const city = localized(temple.city, locale);
  const state = localized(temple.state, locale);
  const address = localized(temple.address, locale);
  const primary = temple.categories[0];
  const categoryLabel = t(`Categories.${primary}`);
  const path = templeHref(temple);
  const url = canonicalUrl(locale, path);
  const altNames = temple.alternativeNames
    ? tArray(temple.alternativeNames, locale).filter((alt) => alt !== name)
    : [];
  const festivalList = temple.festivals ? tArray(temple.festivals, locale) : [];
  const nearby = temple.nearbyAttractions ?? [];
  const faqs = (temple.faqs ?? []).map((faq) => ({
    question: localized(faq.question, locale),
    answer: localized(faq.answer, locale),
  }));
  const hasTravel = Boolean(
    temple.travel && Object.values(temple.travel).some(Boolean)
  );
  const hasRelated = getRelatedTemples(temple, 4).length > 0;

  const isGeneric = categoryRoute(primary).startsWith("/temples/");
  const breadcrumbItems: BreadcrumbItem[] = [
    ...(isGeneric ? [{ label: t("Breadcrumb.temples"), href: "/temples" }] : []),
    { label: categoryLabel, href: categoryRoute(primary) },
    { label: name },
  ];

  // Table of contents — ids must match the section ids rendered below.
  const toc: TocItem[] = [
    { id: "overview", label: t("Temple.toc.overview") },
    { id: "history", label: t("Temple.toc.history") },
    { id: "significance", label: t("Temple.toc.significance") },
    { id: "architecture", label: t("Temple.toc.architecture") },
    { id: "mythology", label: t("Temple.toc.mythology") },
    { id: "timings", label: t("Temple.toc.timings") },
    ...(temple.aarti?.length ? [{ id: "aarti", label: t("Temple.toc.aarti") }] : []),
    ...(festivalList.length ? [{ id: "festivals", label: t("Temple.toc.festivals") }] : []),
    ...(hasTravel ? [{ id: "travel", label: t("Temple.toc.travel") }] : []),
    ...(temple.gallery.length ? [{ id: "gallery", label: t("Temple.toc.gallery") }] : []),
    { id: "map", label: t("Temple.toc.map") },
    ...(nearby.length ? [{ id: "nearby", label: t("Temple.toc.nearby") }] : []),
    ...(faqs.length ? [{ id: "faqs", label: t("Temple.toc.faqs") }] : []),
    ...(hasRelated ? [{ id: "related", label: t("Temple.toc.related") }] : []),
  ];

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "TouristAttraction",
      name,
      description: localized(temple.shortDescription, locale),
      url,
      image: absoluteUrl(temple.coverImage),
      inLanguage: locale,
      ...(altNames.length ? { alternateName: altNames } : {}),
      address: {
        "@type": "PostalAddress",
        streetAddress: address,
        addressLocality: city,
        addressRegion: state,
        addressCountry: "IN",
      },
      ...(temple.coordinates
        ? {
            geo: {
              "@type": "GeoCoordinates",
              latitude: temple.coordinates.lat,
              longitude: temple.coordinates.lng,
            },
          }
        : {}),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { name: t("Breadcrumb.home"), item: canonicalUrl(locale, "/") },
        ...breadcrumbItems.map((item) => ({
          name: item.label,
          item: item.href ? canonicalUrl(locale, item.href) : url,
        })),
      ].map((entry, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: entry.name,
        item: entry.item,
      })),
    },
    ...(faqs.length
      ? [
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((faq) => ({
              "@type": "Question",
              name: faq.question,
              acceptedAnswer: { "@type": "Answer", text: faq.answer },
            })),
          },
        ]
      : []),
  ];

  return (
    <article>
      <JsonLd data={jsonLd} />

      {/* Hero */}
      <header className="relative isolate overflow-hidden bg-primary-text text-white">
        <Image
          src={temple.coverImage}
          alt=""
          fill
          priority
          sizes="100vw"
          className="-z-20 object-cover"
        />
        <div className="bg-hero-overlay absolute inset-0 -z-10" aria-hidden="true" />
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="secondary">{categoryLabel}</Badge>
            {temple.categories.slice(1, 3).map((category) => (
              <Badge key={category} variant="outline">
                {t(`Categories.${category}`)}
              </Badge>
            ))}
          </div>
          <h1 className="font-heading max-w-3xl text-balance text-4xl font-semibold leading-tight text-white sm:text-5xl">
            {name}
          </h1>
          {altNames.length > 0 && (
            <p className="text-sm text-white/80">
              <span className="font-medium">{t("TemplePage.alsoKnownAs")}:</span>{" "}
              {altNames.join(" · ")}
            </p>
          )}
          <p className="flex items-center gap-2 text-white/90">
            <MapPin className="size-4 shrink-0 text-secondary-orange" aria-hidden="true" />
            {city}, {state}
          </p>
          <p className="max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
            {localized(temple.shortDescription, locale)}
          </p>
          <div className="mt-2">
            <BookmarkButton templeId={temple.id} variant="button" />
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6 lg:px-8">
        <Breadcrumb items={breadcrumbItems} />
        <ShareButtons url={url} title={name} />
      </div>

      <div className="mx-auto grid max-w-7xl gap-8 px-4 pb-16 sm:px-6 lg:grid-cols-[minmax(0,1fr)_16rem] lg:items-start lg:px-8">
        <aside className="lg:sticky lg:top-24 lg:order-2 lg:self-start">
          <TableOfContents items={toc} />
        </aside>

        <div className="min-w-0 space-y-12 lg:order-1">
          <TextSection id="overview" title={t("Temple.toc.overview")} text={localized(temple.overview, locale)}>
            <dl className="mt-6 grid gap-4 rounded-card border border-border bg-white p-5 shadow-card sm:grid-cols-2">
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-secondary-text">
                  {t("Temple.mainDeity")}
                </dt>
                <dd className="mt-1 flex items-center gap-2 font-medium text-primary-text">
                  <Sparkles className="size-4 text-primary" aria-hidden="true" />
                  {localized(temple.mainDeity, locale)}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-secondary-text">
                  {t("Temple.location")}
                </dt>
                <dd className="mt-1 font-medium text-primary-text">
                  {city}, {state}
                </dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-xs font-semibold uppercase tracking-wide text-secondary-text">
                  {t("Temple.address")}
                </dt>
                <dd className="mt-1 text-primary-text">{address}</dd>
              </div>
              {temple.historicalPeriod && (
                <div className="sm:col-span-2">
                  <dt className="text-xs font-semibold uppercase tracking-wide text-secondary-text">
                    {t("Filters.period")}
                  </dt>
                  <dd className="mt-1 flex items-center gap-2 text-primary-text">
                    <CalendarDays className="size-4 text-primary" aria-hidden="true" />
                    {localized(temple.historicalPeriod, locale)}
                  </dd>
                </div>
              )}
            </dl>
            {temple.traditionNotes && (
              <aside className="mt-6 rounded-card border border-border bg-light-orange p-5">
                <h3 className="mb-2 font-heading text-lg font-semibold text-primary-text">
                  {t("Temple.traditionNotes")}
                </h3>
                <p className="text-sm leading-relaxed text-dark-saffron">
                  {localized(temple.traditionNotes, locale)}
                </p>
              </aside>
            )}
          </TextSection>

          <TextSection id="history" title={t("Temple.toc.history")} text={localized(temple.history, locale)} />
          <TextSection
            id="significance"
            title={t("Temple.toc.significance")}
            text={localized(temple.religiousSignificance, locale)}
          />
          <TextSection
            id="architecture"
            title={t("Temple.toc.architecture")}
            text={localized(temple.architecture, locale)}
          />
          <TextSection id="mythology" title={t("Temple.toc.mythology")} text={localized(temple.mythology, locale)} />

          <TempleTimings timings={temple.timings} aarti={temple.aarti} id="timings" aartiId="aarti" />

          {festivalList.length > 0 && (
            <section id="festivals" aria-labelledby="festivals-heading" className="scroll-mt-24">
              <h2 id="festivals-heading" className={headingClass}>
                {t("Temple.toc.festivals")}
              </h2>
              <ul className="flex flex-wrap gap-2">
                {festivalList.map((festival) => (
                  <li key={festival}>
                    <Badge variant="secondary" className="px-3 py-1 text-sm">
                      {festival}
                    </Badge>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <TempleTravelGuide travel={temple.travel} id="travel" />

          <TempleGallery images={temple.gallery} name={name} id="gallery" />

          <TempleMap coordinates={temple.coordinates} name={name} address={address} id="map" />

          {nearby.length > 0 && (
            <section id="nearby" aria-labelledby="nearby-heading" className="scroll-mt-24">
              <h2 id="nearby-heading" className={headingClass}>
                {t("Temple.toc.nearby")}
              </h2>
              <ul className="grid gap-4 sm:grid-cols-2">
                {nearby.map((place) => (
                  <li
                    key={place.name.en}
                    className="rounded-card border border-border bg-white p-4 shadow-card"
                  >
                    <h3 className="font-semibold text-primary-text">{localized(place.name, locale)}</h3>
                    {place.distance && (
                      <p className="mt-0.5 text-xs font-medium text-dark-saffron">
                        {localized(place.distance, locale)}
                      </p>
                    )}
                    <p className="mt-2 text-sm leading-relaxed text-secondary-text">
                      {localized(place.description, locale)}
                    </p>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <FAQSection items={faqs} id="faqs" />

          <RelatedTemples temple={temple} id="related" />

          <footer className="space-y-2 rounded-card border border-border bg-white p-5 text-sm text-secondary-text">
            <p>{t("Temple.lastVerified", { date: temple.lastVerified })}</p>
            <p>{t("TemplePage.sourcesNote")}</p>
            {temple.sources.length > 0 && (
              <div>
                <p className="font-medium text-primary-text">{t("Temple.sources")}</p>
                <ul className="mt-1 list-disc space-y-1 ps-5">
                  {temple.sources.map((source) => (
                    <li key={source.title}>
                      {source.url ? (
                        <a
                          href={source.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-primary hover:text-dark-saffron hover:underline"
                        >
                          {source.title}
                        </a>
                      ) : (
                        source.title
                      )}
                      {source.note ? ` — ${source.note}` : ""}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </footer>

          <p className="text-sm">
            <Link
              href={categoryRoute(primary)}
              className="font-medium text-primary hover:text-dark-saffron hover:underline"
            >
              ← {categoryLabel}
            </Link>
          </p>
        </div>
      </div>
    </article>
  );
}
