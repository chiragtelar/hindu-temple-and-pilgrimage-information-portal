import type { Metadata } from "next";
import { CheckCircle2, Info } from "lucide-react";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import type { ReactNode } from "react";

import { Breadcrumb } from "@/components/common/Breadcrumb";
import { FAQSection } from "@/components/common/FAQSection";
import { HeroSection } from "@/components/common/HeroSection";
import { SectionHeader } from "@/components/common/SectionHeader";
import { ShareButtons } from "@/components/common/ShareButtons";
import { KumbhEventList } from "@/components/kumbh/KumbhEventList";
import { JsonLd } from "@/components/seo/JsonLd";
import { TempleGallery } from "@/components/temple/TempleGallery";
import { getKumbhCity, getKumbhEventsByCity, kumbhCities } from "@/data/kumbh";
import { Link, routing } from "@/i18n/routing";
import { metadataLocale, resolveLocale } from "@/lib/page";
import { absoluteUrl, buildAlternates, canonicalUrl } from "@/lib/seo";
import { t as localized, tArray } from "@/types/locale";

type Props = { params: Promise<{ locale: string; city: string }> };

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    kumbhCities.map((city) => ({ locale, city: city.slug }))
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { city: slug } = await params;
  const locale = await metadataLocale(params);
  const city = getKumbhCity(slug);
  if (!city) return {};
  const path = `/kumbh-mela/${city.slug}`;
  const title = localized(city.seo.title, locale);
  const description = localized(city.seo.description, locale);
  return {
    title: { absolute: title },
    description,
    keywords: tArray(city.seo.keywords, locale),
    alternates: buildAlternates(locale, path),
    openGraph: {
      title,
      description,
      url: canonicalUrl(locale, path),
      locale,
      images: [{ url: absoluteUrl(city.coverImage) }],
    },
  };
}

function Prose({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="scroll-mt-24">
      <h2
        id={`${id}-heading`}
        className="font-heading mb-4 text-2xl font-semibold text-primary-text"
      >
        {title}
      </h2>
      {children}
    </section>
  );
}

function Paragraphs({ text }: { text: string }) {
  return (
    <div className="space-y-4 leading-relaxed text-secondary-text">
      {text
        .split(/\n{2,}/)
        .map((part) => part.trim())
        .filter(Boolean)
        .map((part, index) => (
          <p key={index}>{part}</p>
        ))}
    </div>
  );
}

export default async function KumbhCityPage({ params }: Props) {
  const { city: slug } = await params;
  const locale = await resolveLocale(params);
  const city = getKumbhCity(slug);
  if (!city) notFound();

  const t = await getTranslations({ locale });
  const name = localized(city.name, locale);
  const path = `/kumbh-mela/${city.slug}`;
  const url = canonicalUrl(locale, path);
  const events = getKumbhEventsByCity(city.slug);
  const faqs = city.faqs.map((faq) => ({
    question: localized(faq.question, locale),
    answer: localized(faq.answer, locale),
  }));
  const guidelines = tArray(city.guidelines, locale);
  const others = kumbhCities.filter((item) => item.slug !== city.slug);

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { name: t("Breadcrumb.home"), item: canonicalUrl(locale, "/") },
        { name: t("Kumbh.title"), item: canonicalUrl(locale, "/kumbh-mela") },
        { name, item: url },
      ].map((entry, index) => ({
        "@type": "ListItem",
        position: index + 1,
        ...entry,
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "TouristAttraction",
      name: `${t("Kumbh.title")} — ${name}`,
      description: localized(city.shortDescription, locale),
      url,
      image: absoluteUrl(city.coverImage),
      inLanguage: locale,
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
    <>
      <JsonLd data={jsonLd} />
      <HeroSection
        size="compact"
        eyebrow={`${t("Kumbh.title")} · ${t("KumbhPage.river")}: ${localized(city.river, locale)}`}
        title={name}
        subtitle={localized(city.shortDescription, locale)}
        image={city.coverImage}
      />

      <div className="mx-auto max-w-4xl space-y-12 px-4 py-8 sm:px-6 lg:px-8">
        <div className="space-y-4">
          <Breadcrumb
            items={[{ label: t("Kumbh.title"), href: "/kumbh-mela" }, { label: name }]}
          />
          <ShareButtons url={url} title={`${t("Kumbh.title")} — ${name}`} />
        </div>

        <Prose id="overview" title={t("KumbhPage.overview")}>
          <Paragraphs text={localized(city.overview, locale)} />
        </Prose>

        <Prose id="history" title={t("Kumbh.history")}>
          <Paragraphs text={localized(city.history, locale)} />
        </Prose>

        <Prose id="significance" title={t("KumbhPage.significance")}>
          <Paragraphs text={localized(city.significance, locale)} />
        </Prose>

        <section id="events" aria-labelledby="events-heading" className="scroll-mt-24">
          <SectionHeader id="events-heading" title={t("KumbhPage.cityEvents", { city: name })} />
          <p className="mb-6 flex items-start gap-2 rounded-lg bg-light-orange px-4 py-3 text-sm text-dark-saffron">
            <Info className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            {t("Kumbh.dateDisclaimer")}
          </p>
          <KumbhEventList events={events} locale={locale} showCity={false} />
        </section>

        <Prose id="travel" title={t("Kumbh.travel")}>
          <Paragraphs text={localized(city.travelGuide, locale)} />
        </Prose>

        <div className="grid gap-8 md:grid-cols-2">
          <Prose id="stay" title={t("Kumbh.stay")}>
            <Paragraphs text={localized(city.accommodation, locale)} />
          </Prose>
          <Prose id="transport" title={t("Kumbh.transport")}>
            <Paragraphs text={localized(city.transportation, locale)} />
          </Prose>
        </div>

        <Prose id="guidelines" title={t("Kumbh.guidelines")}>
          <ul className="space-y-3 rounded-card border border-border bg-white p-5 shadow-card">
            {guidelines.map((item) => (
              <li key={item} className="flex gap-3 text-sm leading-relaxed text-secondary-text">
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-success" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </Prose>

        <TempleGallery images={city.gallery} name={name} id="gallery" />

        <FAQSection items={faqs} id="faqs" title={t("Kumbh.faqs")} />

        <section aria-labelledby="other-cities">
          <SectionHeader id="other-cities" title={t("KumbhPage.allCities")} />
          <ul className="flex flex-wrap gap-3">
            {others.map((item) => (
              <li key={item.slug}>
                <Link
                  href={`/kumbh-mela/${item.slug}`}
                  className="inline-flex rounded-full border border-border bg-white px-4 py-2 text-sm font-medium text-primary-text transition-colors hover:border-primary hover:bg-light-orange hover:text-dark-saffron focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
                >
                  {t("Kumbh.viewCity", { city: localized(item.name, locale) })}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
