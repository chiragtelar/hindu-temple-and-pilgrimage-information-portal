import { useTranslations } from "next-intl";

import { SectionHeader } from "@/components/common/SectionHeader";
import { TempleGrid } from "@/components/temple/TempleGrid";
import { getRelatedTemples } from "@/lib/temples";
import { cn } from "@/lib/utils";
import type { Temple } from "@/types/temple";

interface RelatedTemplesProps {
  temple: Temple;
  limit?: number;
  id?: string;
  className?: string;
}

export function RelatedTemples({ temple, limit = 4, id = "related", className }: RelatedTemplesProps) {
  const t = useTranslations("Temple.related");
  const related = getRelatedTemples(temple, limit);
  if (related.length === 0) return null;

  return (
    <section id={id} aria-labelledby={`${id}-heading`} className={cn("scroll-mt-24", className)}>
      <SectionHeader id={`${id}-heading`} title={t("title")} subtitle={t("subtitle")} />
      <TempleGrid temples={related} columns={4} />
    </section>
  );
}
