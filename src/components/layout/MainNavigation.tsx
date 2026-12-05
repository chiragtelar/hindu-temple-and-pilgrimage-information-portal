"use client";

import { ChevronDown } from "lucide-react";
import { useTranslations } from "next-intl";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { featuredStateLinks, primaryNav, templeCategoryLinks } from "@/config/navigation";
import { Link, usePathname } from "@/i18n/routing";
import { cn } from "@/lib/utils";

const linkClass =
  "inline-flex items-center gap-1 whitespace-nowrap rounded-md px-2.5 py-1.5 text-[13px] font-medium leading-none text-primary-text transition-colors hover:bg-light-orange hover:text-dark-saffron focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 xl:px-3 xl:text-sm";

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function MainNavigation({ className }: { className?: string }) {
  const t = useTranslations("Nav");
  const categories = useTranslations("Categories");
  const states = useTranslations("States");
  const pathname = usePathname();
  const templesActive = isActive(pathname, "/temples");

  return (
    <nav aria-label={t("mainNavigation")} className={cn("min-w-0", className)}>
      <ul className="flex flex-wrap items-center justify-center gap-x-1 gap-y-1 xl:gap-x-1.5">
        {primaryNav.slice(0, 4).map((item) => {
          const active = isActive(pathname, item.href);
          return (
            <li key={item.key}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(linkClass, active && "bg-light-orange text-dark-saffron")}
              >
                {t(item.key)}
              </Link>
            </li>
          );
        })}

        <li>
          <DropdownMenu>
            <DropdownMenuTrigger
              className={cn(linkClass, templesActive && "bg-light-orange text-dark-saffron")}
            >
              {t("temples")}
              <ChevronDown className="size-3.5 opacity-70" aria-hidden="true" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-56">
              <DropdownMenuItem asChild>
                <Link href="/temples">{t("allTemples")}</Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuLabel>{t("categories")}</DropdownMenuLabel>
              {templeCategoryLinks.map((item) => (
                <DropdownMenuItem key={item.key} asChild>
                  <Link href={item.href}>{categories(item.key)}</Link>
                </DropdownMenuItem>
              ))}
              <DropdownMenuSeparator />
              <DropdownMenuLabel>{t("exploreByState")}</DropdownMenuLabel>
              {featuredStateLinks.map((item) => (
                <DropdownMenuItem key={item.key} asChild>
                  <Link href={item.href}>{states(item.key)}</Link>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </li>

        {primaryNav.slice(4).map((item) => {
          const active = isActive(pathname, item.href);
          return (
            <li key={item.key}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(linkClass, active && "bg-light-orange text-dark-saffron")}
              >
                {t(item.key)}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
