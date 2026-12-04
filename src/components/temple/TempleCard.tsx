import Image from "next/image";
import { MapPin } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

import { Badge } from "@/components/ui/badge";
import { BookmarkButton } from "@/components/temple/BookmarkButton";
import { templeHref } from "@/data/helpers";
import { Link } from "@/i18n/routing";
import { cn } from "@/lib/utils";
import { t as localized, type Locale } from "@/types/locale";
import type { Temple } from "@/types/temple";

interface TempleCardProps {
  temple: Temple;
  variant?: "grid" | "list";
  /** Mark above-the-fold images as priority. */
  priority?: boolean;
  showBookmark?: boolean;
  className?: string;
}

export function TempleCard({
  temple,
  variant = "grid",
  priority = false,
  showBookmark = true,
  className,
}: TempleCardProps) {
  const locale = useLocale() as Locale;
  const t = useTranslations();
  const name = localized(temple.name, locale);
  const city = localized(temple.city, locale);
  const state = localized(temple.state, locale);
  const description = localized(temple.shortDescription, locale);
  const primaryCategory = temple.categories[0];
  const isList = variant === "list";

  return (
    <article
      className={cn(
        "group relative overflow-hidden rounded-card border border-border bg-white shadow-card transition-shadow hover:shadow-soft focus-within:ring-2 focus-within:ring-primary/50",
        isList && "flex flex-col sm:flex-row",
        className
      )}
    >
      <div
        className={cn(
          "relative overflow-hidden bg-light-orange",
          isList ? "aspect-[16/10] sm:aspect-auto sm:w-64 sm:shrink-0" : "aspect-[4/3]"
        )}
      >
        <Image
          src={temple.coverImage}
          alt=""
          fill
          priority={priority}
          sizes={
            isList
              ? "(min-width: 640px) 256px, 100vw"
              : "(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          }
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          {primaryCategory && (
            <Badge variant="secondary">{t(`Categories.${primaryCategory}`)}</Badge>
          )}
          {temple.featured && <Badge>{t("Temple.card.featured")}</Badge>}
          {temple.recentlyAdded && <Badge variant="success">{t("Temple.card.new")}</Badge>}
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="font-heading text-lg font-semibold leading-snug text-primary-text">
          <Link
            href={templeHref(temple)}
            className="outline-none after:absolute after:inset-0 after:content-['']"
          >
            <span className="sr-only">{t("Temple.card.viewTemple", { name })}</span>
            <span aria-hidden="true">{name}</span>
          </Link>
        </h3>
        <p className="flex items-center gap-1.5 text-sm text-secondary-text">
          <MapPin className="size-3.5 shrink-0 text-primary" aria-hidden="true" />
          {city}, {state}
        </p>
        <p className="line-clamp-2 text-sm leading-relaxed text-secondary-text">{description}</p>
        <p className="mt-auto pt-1 text-xs font-medium text-dark-saffron">
          {localized(temple.mainDeity, locale)}
        </p>
      </div>

      {showBookmark && (
        <BookmarkButton
          templeId={temple.id}
          className="absolute right-3 top-3 z-10"
        />
      )}
    </article>
  );
}
