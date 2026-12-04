import { ChevronRight, Home } from "lucide-react";
import { useTranslations } from "next-intl";

import { Link } from "@/i18n/routing";
import { cn } from "@/lib/utils";

export interface BreadcrumbItem {
  label: string;
  /** Omit for the current page. */
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  /** Prepend a Home crumb (default true). */
  includeHome?: boolean;
  className?: string;
}

export function Breadcrumb({ items, includeHome = true, className }: BreadcrumbProps) {
  const t = useTranslations("Breadcrumb");
  const all: BreadcrumbItem[] = includeHome
    ? [{ label: t("home"), href: "/" }, ...items]
    : items;

  return (
    <nav aria-label={t("label")} className={className}>
      <ol className="flex flex-wrap items-center gap-1.5 text-sm text-secondary-text">
        {all.map((item, index) => {
          const isLast = index === all.length - 1;
          return (
            <li key={`${item.label}-${index}`} className="flex items-center gap-1.5">
              {item.href && !isLast ? (
                <Link
                  href={item.href}
                  className="inline-flex items-center gap-1 rounded transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
                >
                  {index === 0 && includeHome && (
                    <Home className="size-3.5" aria-hidden="true" />
                  )}
                  {item.label}
                </Link>
              ) : (
                <span
                  aria-current={isLast ? "page" : undefined}
                  className={cn(isLast && "font-medium text-primary-text")}
                >
                  {item.label}
                </span>
              )}
              {!isLast && (
                <ChevronRight
                  className="size-3.5 text-border rtl:rotate-180"
                  aria-hidden="true"
                />
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
