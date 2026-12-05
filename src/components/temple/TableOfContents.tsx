"use client";

import { useCallback, useEffect, useState, type MouseEvent } from "react";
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

/** Offset from top of viewport used to decide the "current" section (header + spacing). */
const SCROLL_OFFSET = 120;

function getSectionElements(ids: string[]): HTMLElement[] {
  return ids
    .map((id) => document.getElementById(id))
    .filter((el): el is HTMLElement => el !== null);
}

/** Pick the last section whose top has crossed the scroll offset line. */
function resolveActiveId(ids: string[]): string | undefined {
  const elements = getSectionElements(ids);
  if (elements.length === 0) return ids[0];

  let current = elements[0]?.id;
  for (const el of elements) {
    const top = el.getBoundingClientRect().top;
    if (top - SCROLL_OFFSET <= 1) {
      current = el.id;
    } else {
      break;
    }
  }

  // Near page bottom: force last section active so Related/FAQs still highlight.
  const scrollBottom = window.scrollY + window.innerHeight;
  const docHeight = document.documentElement.scrollHeight;
  if (docHeight - scrollBottom < 80) {
    return elements[elements.length - 1]?.id ?? current;
  }

  return current;
}

function useActiveSection(ids: string[]) {
  const [activeId, setActiveId] = useState<string | undefined>(ids[0]);
  const key = ids.join("|");

  const syncFromScroll = useCallback(() => {
    const next = resolveActiveId(key.split("|").filter(Boolean));
    setActiveId((prev) => (prev === next ? prev : next));
  }, [key]);

  useEffect(() => {
    if (!key) return;

    // Honor hash on load / when navigating to an anchor.
    const applyHash = () => {
      const hash = window.location.hash.replace(/^#/, "");
      if (hash && key.split("|").includes(hash)) {
        setActiveId(hash);
        return;
      }
      syncFromScroll();
    };

    applyHash();

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        syncFromScroll();
        ticking = false;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    window.addEventListener("hashchange", applyHash);

    // Re-sync after images/layout settle.
    const timeouts = [100, 400, 1000].map((ms) => window.setTimeout(syncFromScroll, ms));

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("hashchange", applyHash);
      timeouts.forEach((id) => window.clearTimeout(id));
    };
  }, [key, syncFromScroll]);

  return { activeId, setActiveId };
}

export function TableOfContents({ items, className }: TableOfContentsProps) {
  const t = useTranslations("Temple.toc");
  const ids = items.map((item) => item.id);
  const { activeId, setActiveId } = useActiveSection(ids);

  if (items.length === 0) return null;

  const onNavigate = (id: string) => (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    const el = document.getElementById(id);
    if (!el) return;

    setActiveId(id);
    const top = window.scrollY + el.getBoundingClientRect().top - SCROLL_OFFSET + 1;
    window.history.pushState(null, "", `#${id}`);
    window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
  };

  const list = (
    <ul className="space-y-1">
      {items.map((item) => {
        const active = item.id === activeId;
        return (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              onClick={onNavigate(item.id)}
              aria-current={active ? "location" : undefined}
              className={cn(
                "block rounded-md border-l-2 px-3 py-1.5 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50",
                active
                  ? "border-primary bg-light-orange font-medium text-dark-saffron"
                  : "border-transparent text-secondary-text hover:bg-cream hover:text-primary-text"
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

      {/* Desktop sidebar card (parent aside is sticky) */}
      <div className="hidden max-h-[calc(100vh-7rem)] overflow-y-auto rounded-card border border-border bg-white p-4 shadow-card lg:block">
        <p className="mb-2 flex items-center gap-2 px-3 text-xs font-semibold uppercase tracking-wide text-secondary-text">
          <List className="size-4 text-primary" aria-hidden="true" />
          {t("title")}
        </p>
        {list}
      </div>
    </nav>
  );
}
