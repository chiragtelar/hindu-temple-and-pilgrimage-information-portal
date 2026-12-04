import type { KumbhCity, KumbhCitySlug, KumbhEvent } from "@/types/kumbh";
import { kumbhCities } from "./cities";
import { kumbhEvents } from "./events";

export { kumbhCities, kumbhEvents };

export function getKumbhCity(slug: string): KumbhCity | undefined {
  return kumbhCities.find((c) => c.slug === slug);
}

export function getKumbhEventsByCity(slug: KumbhCitySlug): KumbhEvent[] {
  return kumbhEvents.filter((e) => e.citySlug === slug).sort((a, b) => a.year - b.year);
}

export function getUpcomingKumbhEvents(): KumbhEvent[] {
  return kumbhEvents.filter((e) => e.dateStatus !== "historical").sort((a, b) => a.year - b.year);
}

export function getHistoricalKumbhEvents(): KumbhEvent[] {
  return kumbhEvents.filter((e) => e.dateStatus === "historical").sort((a, b) => b.year - a.year);
}
