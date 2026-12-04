"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";

/** First publication year; avoids reading the clock during prerender (cacheComponents). */
const FALLBACK_YEAR = 2026;

export function FooterCopyright() {
  const t = useTranslations("Footer");
  const [year, setYear] = useState(FALLBACK_YEAR);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setYear(new Date().getFullYear());
  }, []);

  return <p suppressHydrationWarning>{t("copyright", { year })}</p>;
}
