"use client";

import { Flower2, Menu } from "lucide-react";
import { useTranslations } from "next-intl";

import { SearchBar } from "@/components/common/SearchBar";
import { LanguageSelector } from "@/components/layout/LanguageSelector";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { featuredStateLinks, primaryNav, templeCategoryLinks } from "@/config/navigation";
import { Link, usePathname } from "@/i18n/routing";
import { cn } from "@/lib/utils";

function NavLink({ href, active, children }: { href: string; active?: boolean; children: React.ReactNode }) {
  return (
    <SheetClose asChild>
      <Link
        href={href}
        aria-current={active ? "page" : undefined}
        className={cn(
          "block rounded-lg px-3 py-2.5 text-base font-medium text-primary-text transition-colors hover:bg-light-orange hover:text-dark-saffron focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50",
          active && "bg-light-orange text-dark-saffron"
        )}
      >
        {children}
      </Link>
    </SheetClose>
  );
}

export function MobileNavigation({ className }: { className?: string }) {
  const t = useTranslations("Nav");
  const meta = useTranslations("Meta");
  const common = useTranslations("Common");
  const categories = useTranslations("Categories");
  const states = useTranslations("States");
  const pathname = usePathname();

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" aria-label={t("openMenu")} className={className}>
          <Menu className="size-5" aria-hidden="true" />
        </Button>
      </SheetTrigger>
      <SheetContent side="left" closeLabel={t("closeMenu")} className="w-80 max-w-[85vw] gap-0 p-0">
        <SheetHeader className="border-b border-border">
          <SheetTitle className="flex items-center gap-2">
            <Flower2 className="size-5 text-primary" aria-hidden="true" />
            {meta("siteName")}
          </SheetTitle>
          <SheetDescription className="sr-only">{t("mobileNavigation")}</SheetDescription>
        </SheetHeader>

        <div className="flex flex-col gap-4 p-4">
          <SearchBar variant="header" />

          <nav aria-label={t("mobileNavigation")} className="flex flex-col gap-1">
            <NavLink href="/" active={pathname === "/"}>
              {t("home")}
            </NavLink>
            {primaryNav.map((item) => (
              <NavLink key={item.key} href={item.href} active={pathname.startsWith(item.href)}>
                {t(item.key)}
              </NavLink>
            ))}
          </nav>

          <Separator />

          <div>
            <p className="mb-1 px-3 text-xs font-semibold uppercase tracking-wide text-secondary-text">
              {t("temples")}
            </p>
            <div className="flex flex-col gap-0.5">
              <NavLink href="/temples" active={pathname === "/temples"}>
                {t("allTemples")}
              </NavLink>
              {templeCategoryLinks.map((item) => (
                <NavLink key={item.key} href={item.href} active={pathname.startsWith(item.href)}>
                  {categories(item.key)}
                </NavLink>
              ))}
            </div>
          </div>

          <Separator />

          <div>
            <p className="mb-1 px-3 text-xs font-semibold uppercase tracking-wide text-secondary-text">
              {t("exploreByState")}
            </p>
            <div className="flex flex-col gap-0.5">
              {featuredStateLinks.map((item) => (
                <NavLink key={item.key} href={item.href} active={pathname.startsWith(item.href)}>
                  {states(item.key)}
                </NavLink>
              ))}
            </div>
          </div>

          <Separator />

          <div className="flex flex-col gap-0.5">
            <NavLink href="/about" active={pathname === "/about"}>
              {t("about")}
            </NavLink>
            <NavLink href="/contact" active={pathname === "/contact"}>
              {t("contact")}
            </NavLink>
          </div>

          <Separator />

          <div className="space-y-2 px-1 pb-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-secondary-text">
              {common("menu")}
            </p>
            <LanguageSelector variant="inline" />
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
