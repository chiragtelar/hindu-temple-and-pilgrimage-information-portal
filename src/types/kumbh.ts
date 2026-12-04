import type { LocalizedString, LocalizedStringArray } from "./locale";

export type KumbhDateStatus =
  | "historical"
  | "officially_announced"
  | "estimated";

export type KumbhCitySlug = "prayagraj" | "haridwar" | "ujjain" | "nashik";

export interface KumbhBathingDate {
  name: LocalizedString;
  date: string;
  dateStatus: KumbhDateStatus;
  description: LocalizedString;
}

export interface KumbhEvent {
  id: string;
  year: number;
  citySlug: KumbhCitySlug;
  type: LocalizedString;
  startDate?: string;
  endDate?: string;
  dateStatus: KumbhDateStatus;
  notes: LocalizedString;
  bathingDates?: KumbhBathingDate[];
}

export interface KumbhCity {
  slug: KumbhCitySlug;
  name: LocalizedString;
  river: LocalizedString;
  shortDescription: LocalizedString;
  overview: LocalizedString;
  history: LocalizedString;
  significance: LocalizedString;
  coverImage: string;
  gallery: string[];
  travelGuide: LocalizedString;
  accommodation: LocalizedString;
  transportation: LocalizedString;
  guidelines: LocalizedStringArray;
  faqs: { question: LocalizedString; answer: LocalizedString }[];
  seo: {
    title: LocalizedString;
    description: LocalizedString;
    keywords: LocalizedStringArray;
  };
}
