import type { ReactNode } from "react";
import Image from "next/image";

import { cn } from "@/lib/utils";

interface HeroSectionProps {
  title: string;
  subtitle?: string;
  eyebrow?: string;
  /** Background image path (under /public). */
  image?: string;
  imageAlt?: string;
  size?: "default" | "compact";
  align?: "left" | "center";
  /** Slot for CTAs / search bar. */
  children?: ReactNode;
  className?: string;
}

export function HeroSection({
  title,
  subtitle,
  eyebrow,
  image = "/images/common/hero.jpg",
  imageAlt = "",
  size = "default",
  align = "left",
  children,
  className,
}: HeroSectionProps) {
  const centered = align === "center";
  return (
    <section
      className={cn(
        "relative isolate overflow-hidden bg-primary-text text-white",
        size === "default" ? "py-20 sm:py-28 lg:py-32" : "py-12 sm:py-16",
        className
      )}
    >
      <Image
        src={image}
        alt={imageAlt}
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover"
      />
      <div className="bg-hero-overlay absolute inset-0 -z-10" aria-hidden="true" />
      <div
        className={cn(
          "mx-auto flex max-w-7xl flex-col gap-5 px-4 sm:px-6 lg:px-8",
          centered && "items-center text-center"
        )}
      >
        {eyebrow && (
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-secondary-orange">
            {eyebrow}
          </p>
        )}
        <h1
          className={cn(
            "font-heading text-balance font-semibold leading-tight text-white",
            size === "default"
              ? "max-w-3xl text-4xl sm:text-5xl lg:text-6xl"
              : "max-w-3xl text-3xl sm:text-4xl"
          )}
        >
          {title}
        </h1>
        {subtitle && (
          <p className="max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
            {subtitle}
          </p>
        )}
        {children && <div className="mt-2 w-full max-w-2xl">{children}</div>}
      </div>
    </section>
  );
}
