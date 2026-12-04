"use client";

import { useEffect, useState } from "react";
import { List } from "lucide-react";
import { useTranslations } from "next-intl";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { cn } from "@/lib/utils";

export interface TocItem {
  /** DOM id of the section heading/wrapper. */
  id: string;
  label: string;
}

interface TableOfContentsProps {
  items: TocItem[];
  className?: string;
}

function useActiveSection(ids: string[]) {
  const [activeId, setActiveId] = useState<string | undefined>(ids[0]);
  const key = ids.join("|");

  useEffect(() => {
    const elements = key
      .split("|")
      .filter(Boolean)
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (elements.length === 0) return;

    const visible = new Map<string, number>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.set(entry.target.id, entry.boundingClientRect.top);
          else visible.delete(entry.target.id);
        }
        if (visible.size > 0) {
          const [topmost] = [...visible.entries()].sort((a, b) => a[1] - b[1])[0];
          setActiveId(topmost);
        }
      },
      // Active zone: top 20%..60% of the viewport
      { rootMargin: "-20% 0px -40% 0px", threshold: 0 }
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [key]);

  return activeId;
}

export function TableOfContents({ items, className }: TableOfContentsProps) {
  const t = useTranslations("Temple.toc");
  const activeId = useActiveSection(items.map((item) => item.id));
  if (items.length === 0) return null;

  const list = (
    <ul className="space-y-1">
      {items.map((item) => {
        const active = item.id === activeId;
        return (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              aria-current={active ? "location" : undefined}
              className={cn(
                "block rounded-md border-l-2 px-3 py-1.5 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50",
                active
                  ? "border-primary bg-light-orange font-medium text-dark-saffron"
                  : "border-transparent text-secondary-text hover:text-primary-text"
              )}
            >
              {item.label}
            </a>
          </li>
        );
      })}
    </ul>
  );

  return (
    <nav aria-label={t("navLabel")} className={className}>
      {/* Mobile: collapsible */}
      <Accordion
        type="single"
        collapsible
        className="rounded-card border border-border bg-white px-4 lg:hidden"
      >
        <AccordionItem value="toc">
          <AccordionTrigger>
            <span className="flex items-center gap-2">
              <List className="size-4 text-primary" aria-hidden="true" />
              {t("title")}
            </span>
          </AccordionTrigger>
          <AccordionContent>{list}</AccordionContent>
        </AccordionItem>
      </Accordion>

      {/* Desktop: sticky sidebar */}
      <div className="sticky top-24 hidden rounded-card border border-border bg-white p-4 shadow-card lg:block">
        <p className="mb-2 flex items-center gap-2 px-3 text-xs font-semibold uppercase tracking-wide text-secondary-text">
          <List className="size-4 text-primary" aria-hidden="true" />
          {t("title")}
        </p>
        {list}
      </div>
    </nav>
  );
}
