import { Bus, Calendar, CircleParking, Plane, Route, Train, type LucideIcon } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

import { cn } from "@/lib/utils";
import { t as localized, type Locale } from "@/types/locale";
import type { TempleTravelInfo } from "@/types/temple";

interface TempleTravelGuideProps {
  travel?: TempleTravelInfo;
  id?: string;
  className?: string;
}

const ROWS: { key: keyof TempleTravelInfo; icon: LucideIcon }[] = [
  { key: "nearestRailway", icon: Train },
  { key: "nearestAirport", icon: Plane },
  { key: "nearestBus", icon: Bus },
  { key: "roadConnectivity", icon: Route },
  { key: "parking", icon: CircleParking },
  { key: "bestTimeToVisit", icon: Calendar },
];

export function TempleTravelGuide({ travel, id = "travel", className }: TempleTravelGuideProps) {
  const locale = useLocale() as Locale;
  const t = useTranslations("Temple");
  if (!travel) return null;

  const rows = ROWS.filter(({ key }) => travel[key]);
  if (rows.length === 0) return null;

  return (
    <section id={id} aria-labelledby={`${id}-heading`} className={cn("scroll-mt-24", className)}>
      <h2
        id={`${id}-heading`}
        className="font-heading mb-4 text-2xl font-semibold text-primary-text"
      >
        {t("toc.travel")}
      </h2>
      <ul className="grid gap-4 sm:grid-cols-2">
        {rows.map(({ key, icon: Icon }) => (
          <li
            key={key}
            className="flex gap-3 rounded-card border border-border bg-white p-4 shadow-card"
          >
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-light-orange text-primary">
              <Icon className="size-5" aria-hidden="true" />
            </span>
            <div>
              <h3 className="text-sm font-semibold text-primary-text">{t(`travel.${key}`)}</h3>
              <p className="mt-1 text-sm leading-relaxed text-secondary-text">
                {localized(travel[key]!, locale)}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
