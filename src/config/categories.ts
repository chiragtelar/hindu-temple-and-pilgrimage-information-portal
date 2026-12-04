import type { TempleCategory } from "@/types/temple";

/** Primary categories that have dedicated top-level routes. */
export const dedicatedCategories = [
  "shakti-peeth",
  "jyotirlinga",
  "char-dham",
  "chota-char-dham",
] as const satisfies readonly TempleCategory[];

/** Generic categories served from `/temples/[category]`. */
export const genericCategories = [
  "famous",
  "ancient",
  "shiva",
  "vishnu",
  "devi",
  "hanuman",
  "ganesh",
  "other",
] as const satisfies readonly TempleCategory[];

export type GenericCategory = (typeof genericCategories)[number];

export function isGenericCategory(value: string): value is GenericCategory {
  return (genericCategories as readonly string[]).includes(value);
}
