"use client";

import { useState, type FormEvent } from "react";
import { Search } from "lucide-react";
import { useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useRouter } from "@/i18n/routing";
import { cn } from "@/lib/utils";

interface SearchBarProps {
  variant?: "hero" | "header";
  defaultValue?: string;
  placeholder?: string;
  className?: string;
}

export function SearchBar({
  variant = "hero",
  defaultValue = "",
  placeholder,
  className,
}: SearchBarProps) {
  const t = useTranslations("Search");
  const router = useRouter();
  const [value, setValue] = useState(defaultValue);
  const isHeader = variant === "header";

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const query = value.trim();
    router.push(query ? `/search?q=${encodeURIComponent(query)}` : "/search");
  }

  return (
    <form
      role="search"
      onSubmit={onSubmit}
      className={cn("relative flex w-full items-center", className)}
    >
      <label htmlFor={`search-${variant}`} className="sr-only">
        {t("label")}
      </label>
      <Search
        className={cn(
          "pointer-events-none absolute top-1/2 z-[1] size-4 -translate-y-1/2 text-secondary-text",
          isHeader ? "left-3" : "left-4 size-5"
        )}
        aria-hidden="true"
      />
      <Input
        id={`search-${variant}`}
        type="search"
        name="q"
        value={value}
        onChange={(event) => setValue(event.target.value)}
        placeholder={placeholder ?? t("placeholder")}
        autoComplete="off"
        className={cn(
          isHeader
            ? "h-9 rounded-full border-border bg-white py-0 pl-9 pr-3 text-sm placeholder:text-secondary-text/80"
            : "h-14 rounded-full pl-12 pr-32 text-base shadow-soft"
        )}
      />
      {!isHeader && (
        <Button
          type="submit"
          size="lg"
          className="absolute right-1.5 h-11 rounded-full px-6"
        >
          {t("button")}
        </Button>
      )}
    </form>
  );
}
