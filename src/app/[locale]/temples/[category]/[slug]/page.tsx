import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { TempleDetailView } from "@/components/temple/TempleDetailView";
import { isGenericCategory } from "@/config/categories";
import { getTempleByCategoryAndSlug } from "@/data/temples";
import { metadataLocale, resolveLocale } from "@/lib/page";
import { genericTempleParams, templeDetailMetadata } from "@/lib/temple-routes";

type Props = {
  params: Promise<{ locale: string; category: string; slug: string }>;
};

export function generateStaticParams() {
  return genericTempleParams();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category, slug } = await params;
  const locale = await metadataLocale(params);
  if (!isGenericCategory(category)) return {};
  return templeDetailMetadata(locale, category, slug);
}

export default async function TempleDetailPage({ params }: Props) {
  const { category, slug } = await params;
  const locale = await resolveLocale(params);
  if (!isGenericCategory(category)) notFound();
  const temple = getTempleByCategoryAndSlug(category, slug);
  if (!temple) notFound();
  return <TempleDetailView temple={temple} locale={locale} />;
}
