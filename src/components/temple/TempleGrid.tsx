import { SearchX } from "lucide-react";
import { useTranslations } from "next-intl";

import { EmptyState } from "@/components/common/EmptyState";
import { TempleCard } from "@/components/temple/TempleCard";
import { cn } from "@/lib/utils";
import type { Temple } from "@/types/temple";

interface TempleGridProps {
  temples: Temple[];
  view?: "grid" | "list";
  /** Number of leading cards to load with priority. */
  priorityCount?: number;
  columns?: 3 | 4;
  className?: string;
}

export function TempleGrid({
  temples,
  view = "grid",
  priorityCount = 0,
  columns = 3,
  className,
}: TempleGridProps) {
  const t = useTranslations("Empty");

  if (temples.length === 0) {
    return (
      <EmptyState
        icon={SearchX}
        title={t("noTemples")}
        description={t("noTemplesDescription")}
        className={className}
      />
    );
  }

  return (
    <ul
      className={cn(
        view === "list"
          ? "flex flex-col gap-4"
          : cn(
              "grid gap-6 sm:grid-cols-2",
              columns === 4 ? "lg:grid-cols-3 xl:grid-cols-4" : "lg:grid-cols-3"
            ),
        className
      )}
    >
      {temples.map((temple, index) => (
        <li key={temple.id} className="flex">
          <TempleCard
            temple={temple}
            variant={view}
            priority={index < priorityCount}
            className="w-full"
          />
        </li>
      ))}
    </ul>
  );
}
