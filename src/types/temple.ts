import type { LocalizedString, LocalizedStringArray } from "./locale";

export type TempleCategory =
  | "shakti-peeth"
  | "jyotirlinga"
  | "char-dham"
  | "chota-char-dham"
  | "famous"
  | "ancient"
  | "shiva"
  | "vishnu"
  | "devi"
  | "hanuman"
  | "ganesh"
  | "other";

export type PilgrimageCircuit =
  | "shakti-peeth"
  | "jyotirlinga"
  | "char-dham"
  | "chota-char-dham"
  | "kumbh"
  | "general";

export interface TempleCoordinates {
  lat: number;
  lng: number;
}

export interface TempleTiming {
  label: LocalizedString;
  value: LocalizedString;
  note?: LocalizedString;
}

export interface TempleFaq {
  question: LocalizedString;
  answer: LocalizedString;
}

export interface TempleSource {
  title: string;
  url?: string;
  note?: string;
}

export interface NearbyAttraction {
  name: LocalizedString;
  description: LocalizedString;
  distance?: LocalizedString;
  slug?: string;
}

export interface TempleTravelInfo {
  nearestRailway?: LocalizedString;
  nearestAirport?: LocalizedString;
  nearestBus?: LocalizedString;
  roadConnectivity?: LocalizedString;
  parking?: LocalizedString;
  bestTimeToVisit?: LocalizedString;
}

export interface TempleSeo {
  title: LocalizedString;
  description: LocalizedString;
  keywords: LocalizedStringArray;
}

export interface Temple {
  id: string;
  slug: string;
  name: LocalizedString;
  alternativeNames?: LocalizedStringArray;
  categories: TempleCategory[];
  circuits?: PilgrimageCircuit[];
  mainDeity: LocalizedString;
  state: LocalizedString;
  stateSlug: string;
  city: LocalizedString;
  address: LocalizedString;
  coordinates?: TempleCoordinates;
  shortDescription: LocalizedString;
  overview: LocalizedString;
  history: LocalizedString;
  religiousSignificance: LocalizedString;
  architecture: LocalizedString;
  mythology: LocalizedString;
  timings?: TempleTiming[];
  aarti?: TempleTiming[];
  festivals?: LocalizedStringArray;
  travel?: TempleTravelInfo;
  gallery: string[];
  coverImage: string;
  nearbyAttractions?: NearbyAttraction[];
  relatedTempleIds?: string[];
  faqs?: TempleFaq[];
  traditionNotes?: LocalizedString;
  seo: TempleSeo;
  lastVerified: string;
  sources: TempleSource[];
  featured?: boolean;
  recentlyAdded?: boolean;
  historicalPeriod?: LocalizedString;
}

export interface TempleFilters {
  query?: string;
  state?: string;
  city?: string;
  category?: TempleCategory | string;
  deity?: string;
  circuit?: PilgrimageCircuit | string;
  historicalPeriod?: string;
  sort?: "name-asc" | "name-desc" | "recent";
}
