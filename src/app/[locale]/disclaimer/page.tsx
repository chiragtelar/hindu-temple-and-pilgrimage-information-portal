import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import { StaticPage, StaticSection, staticPageMetadata } from "@/components/pages/StaticPage";
import {
  localeStaticParams,
  metadataLocale,
  resolveLocale,
  type LocaleParams,
} from "@/lib/page";

export const generateStaticParams = localeStaticParams;

const SECTIONS = ["accuracy", "dates", "traditions", "external"] as const;

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  return staticPageMetadata(await metadataLocale(params), "Disclaimer", "/disclaimer");
}

export default async function DisclaimerPage({ params }: LocaleParams) {
  const locale = await resolveLocale(params);
  const t = await getTranslations({ locale, namespace: "Disclaimer" });

  return (
    <StaticPage title={t("title")} subtitle={t("subtitle")}>
      <div className="space-y-6">
        {SECTIONS.map((key) => (
          <StaticSection key={key} title={t(`sections.${key}.title`)}>
            <p>{t(`sections.${key}.body`)}</p>
          </StaticSection>
        ))}
      </div>
    </StaticPage>
  );
}
