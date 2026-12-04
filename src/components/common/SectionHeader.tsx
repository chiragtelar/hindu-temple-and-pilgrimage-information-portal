import type { ReactNode } from "react";

import { Link } from "@/i18n/routing";
import { cn } from "@/lib/utils";
import { ArrowRight } from "lucide-react";

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  eyebrow?: string;
  id?: string;
  /** Optional "View all" link. */
  action?: { href: string; label: string };
  align?: "left" | "center";
  as?: "h1" | "h2" | "h3";
  className?: string;
  children?: ReactNode;
}

export function SectionHeader({
  title,
  subtitle,
  eyebrow,
  id,
  action,
  align = "left",
  as: Heading = "h2",
  className,
  children,
}: SectionHeaderProps) {
  const centered = align === "center";
  return (
    <div
      className={cn(
        "mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between",
        centered && "items-center text-center sm:flex-col sm:items-center",
        className
      )}
    >
      <div className={cn("max-w-2xl", centered && "mx-auto")}>
        {eyebrow && (
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
            {eyebrow}
          </p>
        )}
        <Heading
          id={id}
          className="font-heading text-balance text-2xl font-semibold leading-tight text-primary-text sm:text-3xl"
        >
          {title}
        </Heading>
        {subtitle && (
          <p className="mt-2 text-base leading-relaxed text-secondary-text">
            {subtitle}
          </p>
        )}
        {children}
      </div>
      {action && (
        <Link
          href={action.href}
          className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-primary transition-colors hover:text-dark-saffron focus-visible:rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
        >
          {action.label}
          <ArrowRight
            className="size-4 transition-transform group-hover:translate-x-0.5 rtl:rotate-180"
            aria-hidden="true"
          />
        </Link>
      )}
    </div>
  );
}
