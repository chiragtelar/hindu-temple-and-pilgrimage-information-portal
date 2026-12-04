import { SearchX } from "lucide-react";
import { useTranslations } from "next-intl";

import { EmptyState } from "@/components/common/EmptyState";
import { buttonVariants } from "@/components/ui/button";
import { Link } from "@/i18n/routing";
import { cn } from "@/lib/utils";

export default function LocaleNotFound() {
  const t = useTranslations("NotFound");

  return (
    <div className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
      <EmptyState icon={SearchX} title={t("title")} description={t("description")}>
        <Link href="/" className={cn(buttonVariants())}>
          {t("home")}
        </Link>
        <Link href="/search" className={cn(buttonVariants({ variant: "outline" }))}>
          {t("search")}
        </Link>
      </EmptyState>
    </div>
  );
}
