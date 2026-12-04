"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import { useTranslations } from "next-intl";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

interface TempleGalleryProps {
  images: string[];
  /** Localized temple name, used for alt text. */
  name: string;
  id?: string;
  className?: string;
}

export function TempleGallery({ images, name, id = "gallery", className }: TempleGalleryProps) {
  const t = useTranslations("Temple.gallery");
  const [active, setActive] = useState<number | null>(null);
  const total = images.length;

  const go = useCallback(
    (delta: number) => {
      setActive((index) => (index === null ? index : (index + delta + total) % total));
    },
    [total]
  );

  useEffect(() => {
    if (active === null) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "ArrowRight") go(1);
      if (event.key === "ArrowLeft") go(-1);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, go]);

  if (total === 0) return null;

  return (
    <section id={id} aria-labelledby={`${id}-heading`} className={cn("scroll-mt-24", className)}>
      <h2
        id={`${id}-heading`}
        className="font-heading mb-4 text-2xl font-semibold text-primary-text"
      >
        {t("title")}
      </h2>
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-3">
        {images.map((src, index) => (
          <li
            key={src}
            className={cn(index === 0 && "col-span-2 row-span-2 md:col-span-2")}
          >
            <button
              type="button"
              onClick={() => setActive(index)}
              aria-label={t("openImage", { index: index + 1 })}
              className="group relative block aspect-[4/3] size-full w-full overflow-hidden rounded-card border border-border bg-light-orange focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
            >
              <Image
                src={src}
                alt={`${name} — ${t("image", { current: index + 1, total })}`}
                fill
                loading="lazy"
                sizes={index === 0 ? "(min-width: 768px) 66vw, 100vw" : "(min-width: 768px) 33vw, 50vw"}
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute inset-0 flex items-center justify-center bg-primary-text/0 opacity-0 transition group-hover:bg-primary-text/30 group-hover:opacity-100 group-focus-visible:opacity-100">
                <Maximize2 className="size-6 text-white" aria-hidden="true" />
              </span>
            </button>
          </li>
        ))}
      </ul>

      <Dialog open={active !== null} onOpenChange={(open) => !open && setActive(null)}>
        <DialogContent
          closeLabel={t("close")}
          className="max-w-[calc(100%-1rem)] gap-3 bg-primary-text p-3 text-white sm:max-w-4xl"
        >
          <DialogTitle className="sr-only">{name}</DialogTitle>
          <DialogDescription className="sr-only">
            {active !== null ? t("image", { current: active + 1, total }) : ""}
          </DialogDescription>
          {active !== null && (
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg sm:aspect-[16/10]">
              <Image
                src={images[active]}
                alt={`${name} — ${t("image", { current: active + 1, total })}`}
                fill
                sizes="(min-width: 1024px) 896px, 100vw"
                className="object-contain"
              />
              {total > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => go(-1)}
                    aria-label={t("previous")}
                    className="absolute left-2 top-1/2 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-primary-text transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <ChevronLeft className="size-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => go(1)}
                    aria-label={t("next")}
                    className="absolute right-2 top-1/2 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-primary-text transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <ChevronRight className="size-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>
          )}
          {active !== null && (
            <p className="text-center text-sm text-white/80" aria-live="polite">
              {t("image", { current: active + 1, total })}
            </p>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
