import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import { StaticPage, StaticSection, staticPageMetadata } from "@/components/pages/StaticPage";
import { buttonVariants } from "@/components/ui/button";
import { Link } from "@/i18n/routing";
import {
  localeStaticParams,
  metadataLocale,
  resolveLocale,
  type LocaleParams,
} from "@/lib/page";
import { cn } from "@/lib/utils";

export const generateStaticParams = localeStaticParams;

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  return staticPageMetadata(await metadataLocale(params), "About", "/about");
}

export default async function AboutPage({ params }: LocaleParams) {
  const locale = await resolveLocale(params);
  const t = await getTranslations({ locale, namespace: "About" });

  return (
    <StaticPage title={t("title")} subtitle={t("subtitle")}>
      <div className="space-y-6">
        <StaticSection title={t("mission.title")}>
          <p>{t("mission.body")}</p>
        </StaticSection>
        <StaticSection title={t("content.title")}>
          <p>{t("content.body")}</p>
        </StaticSection>
        <StaticSection title={t("languages.title")}>
          <p>{t("languages.body")}</p>
        </StaticSection>
        <StaticSection title={t("feedback.title")}>
          <p className="mb-4">{t("feedback.body")}</p>
          <Link href="/contact" className={cn(buttonVariants())}>
            {t("feedback.cta")}
          </Link>
        </StaticSection>
      </div>
    </StaticPage>
  );
}
