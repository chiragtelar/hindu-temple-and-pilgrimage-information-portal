import { Clock, Info } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

import { cn } from "@/lib/utils";
import { t as localized, type Locale } from "@/types/locale";
import type { TempleTiming } from "@/types/temple";

interface TempleTimingsProps {
  timings?: TempleTiming[];
  aarti?: TempleTiming[];
  id?: string;
  /** DOM id placed on the aarti card (for the table of contents). */
  aartiId?: string;
  className?: string;
}

function TimingList({ title, items, locale, id }: { title: string; items: TempleTiming[]; locale: Locale; id?: string }) {
  const t = useTranslations("Temple.timings");
  return (
    <div id={id} className="scroll-mt-24 rounded-card border border-border bg-white p-5 shadow-card">
      <h3 className="mb-3 flex items-center gap-2 font-heading text-lg font-semibold text-primary-text">
        <Clock className="size-5 text-primary" aria-hidden="true" />
        {title}
      </h3>
      <dl className="divide-y divide-border">
        {items.map((item, index) => (
          <div key={`${item.label.en}-${index}`} className="grid gap-1 py-3 sm:grid-cols-[1fr_auto] sm:gap-4">
            <dt className="text-sm font-medium text-primary-text">{localized(item.label, locale)}</dt>
            <dd className="text-sm text-secondary-text sm:text-right">
              <span className="font-medium text-dark-saffron">{localized(item.value, locale)}</span>
              {item.note && (
                <span className="mt-0.5 block text-xs">
                  <span className="sr-only">{t("note")}: </span>
                  {localized(item.note, locale)}
                </span>
              )}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export function TempleTimings({ timings, aarti, id = "timings", aartiId = "aarti", className }: TempleTimingsProps) {
  const locale = useLocale() as Locale;
  const t = useTranslations("Temple");
  const hasTimings = Boolean(timings?.length);
  const hasAarti = Boolean(aarti?.length);

  return (
    <section id={id} aria-labelledby={`${id}-heading`} className={cn("scroll-mt-24", className)}>
      <h2
        id={`${id}-heading`}
        className="font-heading mb-4 text-2xl font-semibold text-primary-text"
      >
        {t("toc.timings")}
      </h2>
      {hasTimings || hasAarti ? (
        <div className="grid gap-4 md:grid-cols-2">
          {hasTimings && (
            <TimingList title={t("timings.title")} items={timings!} locale={locale} />
          )}
          {hasAarti && (
            <TimingList id={aartiId} title={t("timings.aartiTitle")} items={aarti!} locale={locale} />
          )}
        </div>
      ) : (
        <p className="rounded-card border border-dashed border-border bg-white p-6 text-sm text-secondary-text">
          {t("noTimings")}
        </p>
      )}
      <p className="mt-4 flex items-start gap-2 rounded-lg bg-light-orange px-4 py-3 text-sm text-dark-saffron">
        <Info className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
        {t("verifyLocally")}
      </p>
    </section>
  );
}
