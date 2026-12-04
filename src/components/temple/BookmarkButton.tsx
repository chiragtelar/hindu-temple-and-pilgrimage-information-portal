"use client";

import { useCallback, useSyncExternalStore } from "react";
import { Bookmark } from "lucide-react";
import { useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const STORAGE_KEY = "teerth-bharat:bookmarks";
const CHANGE_EVENT = "teerth-bharat:bookmarks-change";

let cachedRaw: string | null = null;
let cachedIds: string[] = [];

function readIds(): string[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) return cachedIds;
    cachedRaw = raw;
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    cachedIds = Array.isArray(parsed)
      ? parsed.filter((id): id is string => typeof id === "string")
      : [];
  } catch {
    cachedIds = [];
  }
  return cachedIds;
}

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(CHANGE_EVENT, callback);
  };
}

const EMPTY: string[] = [];

/** All bookmarked temple ids (localStorage-backed, SSR-safe). */
export function useBookmarks() {
  return useSyncExternalStore(subscribe, readIds, () => EMPTY);
}

interface BookmarkButtonProps {
  templeId: string;
  /** "icon" = round icon button (cards); "button" = labelled button (detail page). */
  variant?: "icon" | "button";
  className?: string;
}

export function BookmarkButton({ templeId, variant = "icon", className }: BookmarkButtonProps) {
  const t = useTranslations("Temple.bookmark");
  const ids = useBookmarks();
  const bookmarked = ids.includes(templeId);

  const toggle = useCallback(() => {
    const current = readIds();
    const next = current.includes(templeId)
      ? current.filter((id) => id !== templeId)
      : [...current, templeId];
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // storage unavailable (private mode / quota) — ignore
    }
    window.dispatchEvent(new Event(CHANGE_EVENT));
  }, [templeId]);

  const label = bookmarked ? t("remove") : t("add");
  const icon = (
    <Bookmark
      aria-hidden="true"
      className={cn(bookmarked && "fill-primary text-primary")}
    />
  );

  if (variant === "button") {
    return (
      <Button
        type="button"
        variant="outline"
        size="sm"
        aria-pressed={bookmarked}
        onClick={toggle}
        className={className}
      >
        {icon}
        {bookmarked ? t("added") : label}
      </Button>
    );
  }

  return (
    <button
      type="button"
      aria-pressed={bookmarked}
      aria-label={label}
      title={label}
      onClick={toggle}
      className={cn(
        "flex size-9 items-center justify-center rounded-full bg-white/90 text-primary-text shadow-sm backdrop-blur transition-colors hover:bg-white hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 [&_svg]:size-4",
        className
      )}
    >
      {icon}
    </button>
  );
}
