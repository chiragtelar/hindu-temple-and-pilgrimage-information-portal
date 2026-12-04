import type { Temple, TempleCategory } from "@/types/temple";
import { categoryTemples } from "./category-temples";
import { charDhamTemples } from "./char-dham";
import { chotaCharDhamTemples } from "./chota-char-dham";
import { jyotirlingas } from "./jyotirlingas";
import { shaktiPeethas } from "./shakti-peethas";

export { categoryRoute, templeHref } from "@/data/helpers";
export {
  jyotirlingas,
  charDhamTemples,
  chotaCharDhamTemples,
  shaktiPeethas,
  categoryTemples,
};
export {
  famousTemples,
  ancientTemples,
  shivaTemples,
  vishnuTemples,
  deviTemples,
  hanumanTemples,
  ganeshTemples,
  otherTemples,
} from "./category-temples";

/** Every temple in the portal (ids are unique across the array). */
export const allTemples: Temple[] = [
  ...jyotirlingas,
  ...charDhamTemples,
  ...chotaCharDhamTemples,
  ...shaktiPeethas,
  ...categoryTemples,
];

/** Look up by unique id (e.g. "chota-kedarnath"). */
export function getTempleById(id: string): Temple | undefined {
  return allTemples.find((t) => t.id === id);
}

/**
 * Look up by route: slug within the temple's PRIMARY category (categories[0]).
 * Slugs are only unique per category (e.g. "kedarnath" exists under jyotirlinga and chota-char-dham).
 */
export function getTempleByCategoryAndSlug(
  category: TempleCategory | string,
  slug: string
): Temple | undefined {
  return allTemples.find((t) => t.slug === slug && t.categories[0] === category);
}

/** All temples whose categories include the given category (primary or secondary). */
export function getTemplesByCategory(category: TempleCategory): Temple[] {
  return allTemples.filter((t) => t.categories.includes(category));
}

/** Temples whose PRIMARY category matches (one entry per route). */
export function getTemplesByPrimaryCategory(category: TempleCategory): Temple[] {
  return allTemples.filter((t) => t.categories[0] === category);
}

export const featuredTemples: Temple[] = allTemples.filter((t) => t.featured);
export const recentlyAddedTemples: Temple[] = allTemples.filter((t) => t.recentlyAdded);
