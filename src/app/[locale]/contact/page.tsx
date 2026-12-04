import type { Metadata } from "next";
import { Info } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { ContactForm } from "@/components/pages/ContactForm";
import { StaticPage, staticPageMetadata } from "@/components/pages/StaticPage";
import {
  localeStaticParams,
  metadataLocale,
  resolveLocale,
  type LocaleParams,
} from "@/lib/page";

export const generateStaticParams = localeStaticParams;

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  return staticPageMetadata(await metadataLocale(params), "Contact", "/contact");
}

export default async function ContactPage({ params }: LocaleParams) {
  const locale = await resolveLocale(params);
  const t = await getTranslations({ locale, namespace: "Contact" });

  return (
    <StaticPage title={t("title")} subtitle={t("subtitle")}>
      <aside className="flex gap-3 rounded-card border border-border bg-light-orange p-5 text-sm text-dark-saffron">
        <Info className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
        <div>
          <h2 className="font-semibold text-primary-text">{t("info.title")}</h2>
          <p className="mt-1 leading-relaxed text-secondary-text">{t("info.body")}</p>
        </div>
      </aside>
      <ContactForm />
    </StaticPage>
  );
}
