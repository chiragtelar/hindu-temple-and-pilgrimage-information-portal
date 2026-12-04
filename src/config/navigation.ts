import type { TempleCategory } from "@/types/temple";

/** Shared navigation config used by Header, MobileNavigation and Footer. */

export interface NavItem {
  /** Key under the `Nav` message namespace. */
  key:
    | "shaktiPeeth"
    | "jyotirlinga"
    | "charDham"
    | "chotaCharDham"
    | "kumbhMela";
  href: string;
}

export const primaryNav: NavItem[] = [
  { key: "shaktiPeeth", href: "/shakti-peeth" },
  { key: "jyotirlinga", href: "/jyotirlinga" },
  { key: "charDham", href: "/char-dham" },
  { key: "chotaCharDham", href: "/chota-char-dham" },
  { key: "kumbhMela", href: "/kumbh-mela" },
];

/** Entries of the "Temples" dropdown. `key` is under the `Categories` namespace. */
export const templeCategoryLinks: {
  key: Extract<
    TempleCategory,
    "famous" | "ancient" | "shiva" | "vishnu" | "devi" | "hanuman" | "ganesh" | "other"
  >;
  href: string;
}[] = [
  { key: "famous", href: "/temples/famous" },
  { key: "ancient", href: "/temples/ancient" },
  { key: "shiva", href: "/temples/shiva" },
  { key: "vishnu", href: "/temples/vishnu" },
  { key: "devi", href: "/temples/devi" },
  { key: "hanuman", href: "/temples/hanuman" },
  { key: "ganesh", href: "/temples/ganesh" },
  { key: "other", href: "/temples/other" },
];

export const kumbhCityLinks = [
  { key: "prayagraj", href: "/kumbh-mela/prayagraj" },
  { key: "haridwar", href: "/kumbh-mela/haridwar" },
  { key: "ujjain", href: "/kumbh-mela/ujjain" },
  { key: "nashik", href: "/kumbh-mela/nashik" },
] as const;

/** Featured destination states (keys under `States` namespace). */
export const featuredStateLinks = [
  { key: "uttar-pradesh", href: "/temples/state/uttar-pradesh" },
  { key: "uttarakhand", href: "/temples/state/uttarakhand" },
  { key: "gujarat", href: "/temples/state/gujarat" },
  { key: "maharashtra", href: "/temples/state/maharashtra" },
  { key: "tamil-nadu", href: "/temples/state/tamil-nadu" },
  { key: "odisha", href: "/temples/state/odisha" },
] as const;

export const quickLinks = [
  { key: "about", href: "/about" },
  { key: "contact", href: "/contact" },
  { key: "privacy", href: "/privacy" },
  { key: "disclaimer", href: "/disclaimer" },
  { key: "search", href: "/search" },
] as const;
