import type { ReactNode } from "react";
import { Inbox, type LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

interface EmptyStateProps {
  title: string;
  description?: string;
  icon?: LucideIcon;
  /** Action slot, e.g. a reset button or link. */
  children?: ReactNode;
  className?: string;
}

export function EmptyState({
  title,
  description,
  icon: Icon = Inbox,
  children,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-3 rounded-card border border-dashed border-border bg-white px-6 py-14 text-center",
        className
      )}
    >
      <span className="flex size-14 items-center justify-center rounded-full bg-light-orange text-primary">
        <Icon className="size-7" aria-hidden="true" />
      </span>
      <h3 className="font-heading text-xl font-semibold text-primary-text">{title}</h3>
      {description && (
        <p className="max-w-md text-sm leading-relaxed text-secondary-text">{description}</p>
      )}
      {children && <div className="mt-2 flex flex-wrap justify-center gap-3">{children}</div>}
    </div>
  );
}
