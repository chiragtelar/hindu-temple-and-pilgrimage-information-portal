import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { TempleDetailView } from "@/components/temple/TempleDetailView";
import { getTempleByCategoryAndSlug } from "@/data/temples";
import { metadataLocale, resolveLocale } from "@/lib/page";
import { templeDetailMetadata, templeSlugParams } from "@/lib/temple-routes";

const CATEGORY = "chota-char-dham";

type Props = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return templeSlugParams(CATEGORY);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const locale = await metadataLocale(params);
  return templeDetailMetadata(locale, CATEGORY, slug);
}

export default async function TempleDetailPage({ params }: Props) {
  const { slug } = await params;
  const locale = await resolveLocale(params);
  const temple = getTempleByCategoryAndSlug(CATEGORY, slug);
  if (!temple) notFound();
  return <TempleDetailView temple={temple} locale={locale} />;
}
