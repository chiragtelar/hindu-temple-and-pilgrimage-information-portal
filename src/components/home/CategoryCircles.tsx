"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  CircleDot,
  Droplets,
  Flame,
  Flower2,
  Heart,
  Landmark,
  Map,
  Mountain,
  Shield,
  Sparkles,
  Star,
  Sun,
  Waves,
  type LucideIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";
import { Link, usePathname } from "@/i18n/routing";
import { cn } from "@/lib/utils";

type CategoryCircle = {
  href: string;
  labelKey: string;
  icon: LucideIcon;
};

const categories: CategoryCircle[] = [
  { href: "/shakti-peeth", labelKey: "shaktiPeeth", icon: Flower2 },
  { href: "/jyotirlinga", labelKey: "jyotirlinga", icon: Flame },
  { href: "/char-dham", labelKey: "charDham", icon: Mountain },
  { href: "/chota-char-dham", labelKey: "chotaCharDham", icon: Waves },
  { href: "/temples/famous", labelKey: "famous", icon: Star },
  { href: "/temples/ancient", labelKey: "ancient", icon: Landmark },
  { href: "/temples/shiva", labelKey: "shiva", icon: Sparkles },
  { href: "/temples/vishnu", labelKey: "vishnu", icon: Sun },
  { href: "/temples/devi", labelKey: "devi", icon: Heart },
  { href: "/temples/hanuman", labelKey: "hanuman", icon: Shield },
  { href: "/temples/ganesh", labelKey: "ganesh", icon: CircleDot },
  { href: "/kumbh-mela", labelKey: "kumbhMela", icon: Droplets },
  { href: "/temples", labelKey: "exploreIndia", icon: Map },
];

/** Mobile bottom dock — only the three primary circuits, no slider. */
const mobileCategories = categories.slice(0, 3);

function isActivePath(pathname: string, href: string) {
  if (href === "/temples") {
    return pathname === "/temples";
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

function useScroller() {
  const scrollerRef = useRef<HTMLUListElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const updateArrows = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft < max - 4);
  }, []);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    updateArrows();
    el.addEventListener("scroll", updateArrows, { passive: true });
    window.addEventListener("resize", updateArrows);
    return () => {
      el.removeEventListener("scroll", updateArrows);
      window.removeEventListener("resize", updateArrows);
    };
  }, [updateArrows]);

  const scrollBy = (direction: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) return;
    const amount = Math.min(320, el.clientWidth * 0.7);
    el.scrollBy({ left: direction * amount, behavior: "smooth" });
  };

  return { scrollerRef, canPrev, canNext, scrollBy };
}

interface CategoryCirclesProps {
  className?: string;
}

export function CategoryCircles({ className }: CategoryCirclesProps) {
  const t = useTranslations("Home.categories");
  const pathname = usePathname();
  const desktop = useScroller();

  return (
    <>
      {/* Desktop / tablet: full category slider after banner */}
      <section
        aria-labelledby="home-categories"
        className={cn(
          "hidden border-b border-border bg-white py-10 md:block md:py-12",
          className
        )}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex items-end justify-between gap-4 md:mb-8">
            <div className="max-w-2xl">
              <h2
                id="home-categories"
                className="font-heading text-2xl font-semibold text-primary-text sm:text-3xl"
              >
                {t("title")}
              </h2>
              <p className="mt-2 text-sm text-secondary-text sm:text-base">{t("subtitle")}</p>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <Button
                type="button"
                variant="outline"
                size="icon"
                aria-label="Previous categories"
                disabled={!desktop.canPrev}
                onClick={() => desktop.scrollBy(-1)}
                className="rounded-full"
              >
                <ChevronLeft className="size-4" aria-hidden="true" />
              </Button>
              <Button
                type="button"
                variant="outline"
                size="icon"
                aria-label="Next categories"
                disabled={!desktop.canNext}
                onClick={() => desktop.scrollBy(1)}
                className="rounded-full"
              >
                <ChevronRight className="size-4" aria-hidden="true" />
              </Button>
            </div>
          </div>

          <div className="relative">
            <div
              className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-white to-transparent"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-white to-transparent"
              aria-hidden="true"
            />

            <ul
              ref={desktop.scrollerRef}
              className="flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {categories.map((item) => {
                const Icon = item.icon;
                const active = isActivePath(pathname, item.href);
                return (
                  <li key={item.href} className="snap-start shrink-0">
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className="group flex w-24 flex-col items-center gap-2.5 text-center focus-visible:outline-none"
                    >
                      <span
                        className={cn(
                          "flex size-[4.5rem] items-center justify-center rounded-full border shadow-card transition-all duration-300",
                          "group-hover:-translate-y-1 group-hover:border-primary group-hover:bg-primary group-hover:text-white group-hover:shadow-soft",
                          "group-focus-visible:ring-2 group-focus-visible:ring-primary/50 group-focus-visible:ring-offset-2 group-focus-visible:ring-offset-white",
                          active
                            ? "border-primary bg-primary text-white"
                            : "border-border bg-light-orange text-primary"
                        )}
                      >
                        <Icon className="size-8" aria-hidden="true" strokeWidth={1.75} />
                      </span>
                      <span
                        className={cn(
                          "text-[13px] font-medium leading-snug transition-colors group-hover:text-dark-saffron",
                          active ? "text-dark-saffron" : "text-primary-text"
                        )}
                      >
                        {t(item.labelKey)}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      {/* Mobile: fixed bottom bar — only 3 items, equal width, no slider */}
      <nav
        aria-label={t("title")}
        className={cn(
          "fixed inset-x-0 bottom-0 z-50 border-t border-border bg-white/95 shadow-[0_-8px_30px_rgba(41,35,31,0.08)] backdrop-blur md:hidden",
          "pb-[max(0.35rem,env(safe-area-inset-bottom))]"
        )}
      >
        <ul className="grid grid-cols-3 gap-1 px-2 pt-2">
          {mobileCategories.map((item) => {
            const Icon = item.icon;
            const active = isActivePath(pathname, item.href);
            return (
              <li key={`mobile-${item.href}`}>
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex w-full flex-col items-center gap-1 rounded-xl px-1 py-1.5 text-center transition-colors",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50",
                    active ? "bg-light-orange" : "active:bg-cream"
                  )}
                >
                  <span
                    className={cn(
                      "flex size-11 items-center justify-center rounded-full border transition-colors",
                      active
                        ? "border-primary bg-primary text-white"
                        : "border-border bg-light-orange text-primary"
                    )}
                  >
                    <Icon className="size-5" aria-hidden="true" strokeWidth={1.85} />
                  </span>
                  <span
                    className={cn(
                      "text-[11px] font-medium leading-tight",
                      active ? "text-dark-saffron" : "text-secondary-text"
                    )}
                  >
                    {t(item.labelKey)}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}
