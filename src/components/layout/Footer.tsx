import { Camera, Flower2, MessageCircle, Video } from "lucide-react";
import { useTranslations } from "next-intl";

import { FooterCopyright } from "@/components/layout/FooterCopyright";
import { Separator } from "@/components/ui/separator";
import {
  featuredStateLinks,
  kumbhCityLinks,
  primaryNav,
  quickLinks,
  templeCategoryLinks,
} from "@/config/navigation";
import { Link } from "@/i18n/routing";
import { siteConfig } from "@/lib/site";

const socialLinks: { key: "whatsapp" | "instagram" | "youtube" | "x"; href: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { key: "whatsapp", href: siteConfig.social.whatsapp, icon: MessageCircle },
  { key: "instagram", href: siteConfig.social.instagram, icon: Camera },
  { key: "youtube", href: siteConfig.social.youtube, icon: Video },
  { key: "x", href: siteConfig.social.x, icon: XMark },
];

function XMark({ className, ...props }: React.ComponentProps<"svg">) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} {...props}>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

const headingClass = "mb-4 text-sm font-semibold uppercase tracking-wide text-primary-text";
const linkClass =
  "text-sm text-secondary-text transition-colors hover:text-primary focus-visible:rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50";

export function Footer() {
  const t = useTranslations("Footer");
  const meta = useTranslations("Meta");
  const nav = useTranslations("Nav");
  const categories = useTranslations("Categories");
  const states = useTranslations("States");
  const kumbh = useTranslations("Kumbh.cities");

  const categoryLinks = [
    ...primaryNav.filter((item) => item.key !== "kumbhMela").map((item) => ({
      href: item.href,
      label: nav(item.key),
    })),
    ...templeCategoryLinks.slice(0, 4).map((item) => ({
      href: item.href,
      label: categories(item.key),
    })),
  ];

  return (
    <footer className="mt-16 border-t border-border bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Link href="/" className="inline-flex items-center gap-2">
              <span className="flex size-9 items-center justify-center rounded-full bg-primary text-white">
                <Flower2 className="size-5" aria-hidden="true" />
              </span>
              <span className="font-heading text-xl font-semibold text-primary-text">
                {meta("siteName")}
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-secondary-text">
              {t("about")}
            </p>
            <p className="mb-2 mt-6 text-sm font-semibold text-primary-text">{t("followUs")}</p>
            <ul className="flex gap-2">
              {socialLinks.map(({ key, href, icon: Icon }) => (
                <li key={key}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={t(`social.${key}`)}
                    className="flex size-9 items-center justify-center rounded-full border border-border text-secondary-text transition-colors hover:border-primary hover:bg-light-orange hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
                  >
                    <Icon className="size-4" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-labelledby="footer-categories">
            <h2 id="footer-categories" className={headingClass}>
              {t("categories")}
            </h2>
            <ul className="space-y-2.5">
              {categoryLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={linkClass}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-labelledby="footer-destinations">
            <h2 id="footer-destinations" className={headingClass}>
              {t("destinations")}
            </h2>
            <ul className="space-y-2.5">
              {kumbhCityLinks.map((item) => (
                <li key={item.key}>
                  <Link href={item.href} className={linkClass}>
                    {nav("kumbhMela")} · {kumbh(item.key)}
                  </Link>
                </li>
              ))}
              {featuredStateLinks.slice(0, 4).map((item) => (
                <li key={item.key}>
                  <Link href={item.href} className={linkClass}>
                    {states(item.key)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-labelledby="footer-quick-links">
            <h2 id="footer-quick-links" className={headingClass}>
              {t("quickLinks")}
            </h2>
            <ul className="space-y-2.5">
              {quickLinks.map((item) => (
                <li key={item.key}>
                  <Link href={item.href} className={linkClass}>
                    {t(`links.${item.key}`)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <Separator className="my-8" />

        <div className="flex flex-col gap-3 text-xs text-secondary-text sm:flex-row sm:items-center sm:justify-between">
          <FooterCopyright />
          <p className="max-w-xl sm:text-right">{t("disclaimerNote")}</p>
        </div>
      </div>
    </footer>
  );
}
