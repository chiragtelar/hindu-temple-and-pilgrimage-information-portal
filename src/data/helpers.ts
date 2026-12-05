import type { LocalizedString, LocalizedStringArray } from "@/types/locale";
import type { Temple, TempleCategory, TempleSeo } from "@/types/temple";

/** Create a localized string. Hindi/Gujarati fall back helpers when only English is provided. */
export function L(
  en: string,
  hi?: string,
  gu?: string
): LocalizedString {
  return {
    en,
    hi: hi ?? en,
    gu: gu ?? hi ?? en,
  };
}

export function LA(
  en: string[],
  hi?: string[],
  gu?: string[]
): LocalizedStringArray {
  return {
    en,
    hi: hi ?? en,
    gu: gu ?? hi ?? en,
  };
}

export function baseSeo(
  nameEn: string,
  locationEn: string,
  categoryEn: string
): TempleSeo {
  return {
    title: L(
      `${nameEn} | ${categoryEn} | Hindu Temple Portal`,
      `${nameEn} | ${categoryEn} | हिंदू मंदिर पोर्टल`,
      `${nameEn} | ${categoryEn} | હિંદુ મંદિર પોર્ટલ`
    ),
    description: L(
      `Explore ${nameEn} in ${locationEn}. Learn history, significance, timings guidance, travel tips and pilgrimage information.`,
      `${locationEn} में स्थित ${nameEn} के बारे में जानें — इतिहास, धार्मिक महत्व, यात्रा मार्गदर्शन और तीर्थ जानकारी।`,
      `${locationEn}માં આવેલા ${nameEn} વિશે જાણો — ઇતિહાસ, ધાર્મિક મહત્ત્વ, મુસાફરી માર્ગદર્શન અને તીર્થ માહિતી.`
    ),
    keywords: LA(
      [nameEn, locationEn, categoryEn, "Hindu temple", "pilgrimage"],
      [nameEn, locationEn, categoryEn, "हिंदू मंदिर", "तीर्थ"],
      [nameEn, locationEn, categoryEn, "હિંદુ મંદિર", "તીર્થ"]
    ),
  };
}

export function imagePaths(
  category: string,
  slug: string,
  count = 2
): { coverImage: string; gallery: string[] } {
  const base = `/images/${category}/${slug}`;
  const gallery = Array.from({ length: count }, (_, i) => {
    const n = String(i + 1).padStart(2, "0");
    return `${base}/gallery-${n}.jpg`;
  });
  return {
    coverImage: `${base}/cover.jpg`,
    gallery: [`${base}/cover.jpg`, ...gallery],
  };
}

type TempleSeed = Omit<Temple, "seo" | "coverImage" | "gallery"> & {
  imageCategory: string;
  seoCategoryLabel: string;
  galleryCount?: number;
};

export function createTemple(seed: TempleSeed): Temple {
  const images = imagePaths(
    seed.imageCategory,
    seed.slug,
    seed.galleryCount ?? 2
  );
  const { imageCategory, seoCategoryLabel, galleryCount, ...rest } = seed;
  void imageCategory;
  void galleryCount;
  return {
    ...rest,
    ...images,
    seo: baseSeo(seed.name.en, `${seed.city.en}, ${seed.state.en}`, seoCategoryLabel),
  };
}

export function categoryRoute(category: TempleCategory): string {
  switch (category) {
    case "shakti-peeth":
      return "/shakti-peeth";
    case "jyotirlinga":
      return "/jyotirlinga";
    case "char-dham":
      return "/char-dham";
    case "chota-char-dham":
      return "/chota-char-dham";
    default:
      return `/temples/${category}`;
  }
}

export function templeHref(temple: Pick<Temple, "slug" | "categories">): string {
  const primary = temple.categories[0];
  return `${categoryRoute(primary)}/${temple.slug}`;
}
