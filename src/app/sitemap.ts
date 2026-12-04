import type { MetadataRoute } from "next";

import { dedicatedCategories, genericCategories } from "@/config/categories";
import { templeHref } from "@/data/helpers";
import { kumbhCities } from "@/data/kumbh";
import { allTemples } from "@/data/temples";
import { routing } from "@/i18n/routing";
import { canonicalUrl, hreflangAlternates } from "@/lib/seo";

type Entry = {
  path: string;
  priority: number;
  changeFrequency: NonNullable<MetadataRoute.Sitemap[number]["changeFrequency"]>;
  lastModified?: string;
};

function buildEntries(): Entry[] {
  const entries: Entry[] = [
    { path: "", priority: 1, changeFrequency: "weekly" },
    { path: "/temples", priority: 0.9, changeFrequency: "weekly" },
    { path: "/kumbh-mela", priority: 0.9, changeFrequency: "weekly" },
    { path: "/about", priority: 0.4, changeFrequency: "yearly" },
    { path: "/contact", priority: 0.4, changeFrequency: "yearly" },
    { path: "/privacy", priority: 0.2, changeFrequency: "yearly" },
    { path: "/disclaimer", priority: 0.2, changeFrequency: "yearly" },
  ];

  for (const category of dedicatedCategories) {
    entries.push({ path: `/${category}`, priority: 0.9, changeFrequency: "weekly" });
  }
  for (const category of genericCategories) {
    entries.push({ path: `/temples/${category}`, priority: 0.8, changeFrequency: "weekly" });
  }

  const stateSlugs = [...new Set(allTemples.map((temple) => temple.stateSlug))];
  for (const state of stateSlugs) {
    entries.push({
      path: `/temples/state/${state}`,
      priority: 0.7,
      changeFrequency: "weekly",
    });
  }

  for (const city of kumbhCities) {
    entries.push({
      path: `/kumbh-mela/${city.slug}`,
      priority: 0.8,
      changeFrequency: "weekly",
    });
  }

  for (const temple of allTemples) {
    entries.push({
      path: templeHref(temple),
      priority: temple.featured ? 0.9 : 0.7,
      changeFrequency: "monthly",
      lastModified: temple.lastVerified,
    });
  }

  return entries;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const entries = buildEntries();
  return routing.locales.flatMap((locale) =>
    entries.map((entry) => ({
      url: canonicalUrl(locale, entry.path),
      lastModified: entry.lastModified,
      changeFrequency: entry.changeFrequency,
      priority: entry.priority,
      alternates: { languages: hreflangAlternates(entry.path) },
    }))
  );
}
