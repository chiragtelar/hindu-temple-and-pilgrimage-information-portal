import { CalendarDays } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { Badge } from "@/components/ui/badge";
import { getKumbhCity } from "@/data/kumbh";
import { t as localized, type Locale } from "@/types/locale";
import type { KumbhBathingDate, KumbhDateStatus, KumbhEvent } from "@/types/kumbh";

const statusVariant: Record<KumbhDateStatus, "outline" | "success" | "secondary"> = {
  historical: "outline",
  officially_announced: "success",
  estimated: "secondary",
};

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

/** Format `YYYY-MM-DD` deterministically (UTC) in the active locale; pass other strings through. */
export function formatKumbhDate(value: string | undefined, locale: Locale): string | undefined {
  if (!value) return undefined;
  if (!ISO_DATE.test(value)) return value;
  return new Intl.DateTimeFormat(locale, {
    dateStyle: "medium",
    timeZone: "UTC",
  }).format(new Date(`${value}T00:00:00Z`));
}

export async function KumbhDateStatusBadge({
  status,
  locale,
}: {
  status: KumbhDateStatus;
  locale: Locale;
}) {
  const t = await getTranslations({ locale, namespace: "Kumbh.dateStatus" });
  return <Badge variant={statusVariant[status]}>{t(status)}</Badge>;
}

async function BathingDates({
  dates,
  locale,
}: {
  dates: KumbhBathingDate[];
  locale: Locale;
}) {
  const t = await getTranslations({ locale, namespace: "Kumbh" });
  return (
    <div className="mt-4 border-t border-border pt-4">
      <h4 className="mb-2 text-sm font-semibold text-primary-text">{t("bathingDates")}</h4>
      <ul className="space-y-3">
        {dates.map((item) => (
          <li key={`${item.name.en}-${item.date}`} className="text-sm">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-medium text-primary-text">{localized(item.name, locale)}</span>
              <span className="text-secondary-text">{formatKumbhDate(item.date, locale)}</span>
              <KumbhDateStatusBadge status={item.dateStatus} locale={locale} />
            </div>
            <p className="mt-1 leading-relaxed text-secondary-text">
              {localized(item.description, locale)}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}

interface KumbhEventListProps {
  events: KumbhEvent[];
  locale: Locale;
  /** Show the city name on each card (omit on a city page). */
  showCity?: boolean;
}

export async function KumbhEventList({ events, locale, showCity = true }: KumbhEventListProps) {
  const t = await getTranslations({ locale, namespace: "KumbhPage" });

  if (events.length === 0) {
    return <p className="text-secondary-text">{t("noEvents")}</p>;
  }

  return (
    <ul className="grid gap-4 md:grid-cols-2">
      {events.map((event) => {
        const city = getKumbhCity(event.citySlug);
        const start = formatKumbhDate(event.startDate, locale);
        const end = formatKumbhDate(event.endDate, locale);
        return (
          <li
            key={event.id}
            className="rounded-card border border-border bg-white p-5 shadow-card"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-heading text-xl font-semibold text-primary-text">
                {event.year}
                {showCity && city ? ` · ${localized(city.name, locale)}` : ""}
              </h3>
              <KumbhDateStatusBadge status={event.dateStatus} locale={locale} />
            </div>
            <p className="mt-1 text-sm font-medium text-dark-saffron">
              {localized(event.type, locale)}
            </p>
            <p className="mt-2 flex items-center gap-2 text-sm text-secondary-text">
              <CalendarDays className="size-4 shrink-0 text-primary" aria-hidden="true" />
              {start ? (end ? `${start} – ${end}` : start) : t("datesTbd")}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-secondary-text">
              {localized(event.notes, locale)}
            </p>
            {event.bathingDates && event.bathingDates.length > 0 && (
              <BathingDates dates={event.bathingDates} locale={locale} />
            )}
          </li>
        );
      })}
    </ul>
  );
}
