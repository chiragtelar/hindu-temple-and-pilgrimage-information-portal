import { MapPin, Navigation } from "lucide-react";
import { useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { TempleCoordinates } from "@/types/temple";

interface TempleMapProps {
  coordinates?: TempleCoordinates;
  /** Localized temple name. */
  name: string;
  address?: string;
  id?: string;
  className?: string;
}

export function TempleMap({ coordinates, name, address, id = "map", className }: TempleMapProps) {
  const t = useTranslations("Temple");
  const common = useTranslations("Common");

  return (
    <section id={id} aria-labelledby={`${id}-heading`} className={cn("scroll-mt-24", className)}>
      <h2
        id={`${id}-heading`}
        className="font-heading mb-4 text-2xl font-semibold text-primary-text"
      >
        {t("toc.map")}
      </h2>
      {address && (
        <p className="mb-4 flex items-start gap-2 text-secondary-text">
          <MapPin className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
          {address}
        </p>
      )}
      {coordinates ? (
        <>
          <div className="overflow-hidden rounded-card border border-border bg-light-orange shadow-card">
            <iframe
              title={t("map.title", { name })}
              src={`https://www.google.com/maps?q=${coordinates.lat},${coordinates.lng}&z=14&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="aspect-[16/10] w-full border-0"
            />
          </div>
          <div className="mt-3 flex flex-wrap gap-3">
            <Button asChild variant="outline" size="sm">
              <a
                href={`https://www.google.com/maps/dir/?api=1&destination=${coordinates.lat},${coordinates.lng}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Navigation aria-hidden="true" />
                {common("getDirections")}
              </a>
            </Button>
            <Button asChild variant="ghost" size="sm">
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${coordinates.lat},${coordinates.lng}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                {common("viewOnMap")}
              </a>
            </Button>
          </div>
        </>
      ) : (
        <p className="rounded-card border border-dashed border-border bg-white p-6 text-sm text-secondary-text">
          {t("map.unavailable")}
        </p>
      )}
    </section>
  );
}
