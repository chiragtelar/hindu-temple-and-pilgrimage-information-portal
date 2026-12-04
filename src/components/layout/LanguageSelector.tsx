"use client";

import { useTransition } from "react";
import { Check, Languages } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { routing, usePathname, useRouter, type AppLocale } from "@/i18n/routing";
import { cn } from "@/lib/utils";

interface LanguageSelectorProps {
  /** "dropdown" for the header, "inline" for the mobile sheet. */
  variant?: "dropdown" | "inline";
  className?: string;
}

export function LanguageSelector({ variant = "dropdown", className }: LanguageSelectorProps) {
  const t = useTranslations("Languages");
  const locale = useLocale() as AppLocale;
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();

  function switchLocale(next: AppLocale) {
    if (next === locale) return;
    startTransition(() => {
      router.replace(pathname, { locale: next });
    });
  }

  if (variant === "inline") {
    return (
      <div role="group" aria-label={t("select")} className={cn("flex flex-wrap gap-2", className)}>
        {routing.locales.map((code) => (
          <Button
            key={code}
            type="button"
            size="sm"
            variant={code === locale ? "default" : "outline"}
            aria-pressed={code === locale}
            disabled={isPending}
            lang={code}
            onClick={() => switchLocale(code)}
          >
            {t(code)}
          </Button>
        ))}
      </div>
    );
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          aria-label={t("select")}
          disabled={isPending}
          className={cn("gap-1.5 rounded-full", className)}
        >
          <Languages aria-hidden="true" />
          <span lang={locale}>{t(`short.${locale}`)}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {routing.locales.map((code) => (
          <DropdownMenuItem
            key={code}
            lang={code}
            onSelect={() => switchLocale(code)}
            className="justify-between"
          >
            {t(code)}
            {code === locale && <Check className="text-primary" aria-hidden="true" />}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
