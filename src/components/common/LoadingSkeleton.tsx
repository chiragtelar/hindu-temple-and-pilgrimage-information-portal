import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

interface LoadingSkeletonProps {
  variant?: "card-grid" | "list" | "detail";
  count?: number;
  className?: string;
}

function CardSkeleton() {
  return (
    <div className="overflow-hidden rounded-card border border-border bg-white">
      <Skeleton className="aspect-[4/3] w-full rounded-none" />
      <div className="space-y-3 p-4">
        <Skeleton className="h-5 w-3/4" />
        <Skeleton className="h-4 w-1/2" />
        <Skeleton className="h-4 w-full" />
      </div>
    </div>
  );
}

export function LoadingSkeleton({
  variant = "card-grid",
  count = 6,
  className,
}: LoadingSkeletonProps) {
  if (variant === "detail") {
    return (
      <div
        role="status"
        aria-busy="true"
        className={cn("grid gap-8 lg:grid-cols-[1fr_16rem]", className)}
      >
        <div className="space-y-6">
          <Skeleton className="aspect-[16/7] w-full rounded-card" />
          <Skeleton className="h-9 w-2/3" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-11/12" />
          <Skeleton className="h-4 w-4/5" />
        </div>
        <div className="hidden space-y-3 lg:block">
          {Array.from({ length: 6 }, (_, i) => (
            <Skeleton key={i} className="h-5 w-full" />
          ))}
        </div>
      </div>
    );
  }

  if (variant === "list") {
    return (
      <div role="status" aria-busy="true" className={cn("space-y-4", className)}>
        {Array.from({ length: count }, (_, i) => (
          <div key={i} className="flex gap-4 rounded-card border border-border bg-white p-3">
            <Skeleton className="size-24 shrink-0 rounded-lg" />
            <div className="flex-1 space-y-2 py-1">
              <Skeleton className="h-5 w-1/2" />
              <Skeleton className="h-4 w-1/3" />
              <Skeleton className="h-4 w-full" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div
      role="status"
      aria-busy="true"
      className={cn("grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4", className)}
    >
      {Array.from({ length: count }, (_, i) => (
        <CardSkeleton key={i} />
      ))}
    </div>
  );
}
