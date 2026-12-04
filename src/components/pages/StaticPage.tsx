import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import type { ReactNode } from "react";

import { Breadcrumb } from "@/components/common/Breadcrumb";
import { buildAlternates, canonicalUrl } from "@/lib/seo";
import type { Locale } from "@/types/locale";

export async function staticPageMetadata(
  locale: Locale,
  namespace: "About" | "Contact" | "Privacy" | "Disclaimer",
  path: string
): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace });
  return {
    title: t("title"),
    description: t("subtitle"),
    alternates: buildAlternates(locale, path),
    openGraph: {
      title: t("title"),
      description: t("subtitle"),
      url: canonicalUrl(locale, path),
      locale,
    },
  };
}

interface StaticPageProps {
  title: string;
  subtitle?: string;
  children: ReactNode;
}

/** Narrow reading layout shared by About / Contact / Privacy / Disclaimer. */
export function StaticPage({ title, subtitle, children }: StaticPageProps) {
  return (
    <div className="mx-auto max-w-3xl space-y-8 px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumb items={[{ label: title }]} />
      <header className="space-y-3">
        <h1 className="font-heading text-balance text-3xl font-semibold text-primary-text sm:text-4xl">
          {title}
        </h1>
        {subtitle && <p className="text-lg leading-relaxed text-secondary-text">{subtitle}</p>}
      </header>
      {children}
    </div>
  );
}

export function StaticSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="rounded-card border border-border bg-white p-6 shadow-card">
      <h2 className="font-heading mb-3 text-xl font-semibold text-primary-text">{title}</h2>
      <div className="leading-relaxed text-secondary-text">{children}</div>
    </section>
  );
}
