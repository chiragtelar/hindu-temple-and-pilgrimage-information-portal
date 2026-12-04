"use client";

import { useState } from "react";
import { Check, Link as LinkIcon, Mail, MessageCircle, Share2 } from "lucide-react";
import { useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface ShareButtonsProps {
  /** Absolute URL to share. */
  url: string;
  title: string;
  className?: string;
}

export function ShareButtons({ url, title, className }: ShareButtonsProps) {
  const t = useTranslations("Share");
  const [copied, setCopied] = useState(false);

  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);

  const links = [
    {
      key: "whatsapp",
      icon: MessageCircle,
      href: `https://wa.me/?text=${encodedTitle}%20${encodedUrl}`,
    },
    {
      key: "facebook",
      icon: Share2,
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
    },
    {
      key: "x",
      icon: Share2,
      href: `https://x.com/intent/post?text=${encodedTitle}&url=${encodedUrl}`,
    },
    {
      key: "email",
      icon: Mail,
      href: `mailto:?subject=${encodedTitle}&body=${encodedUrl}`,
    },
  ] as const;

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className={cn("flex flex-wrap items-center gap-2", className)}>
      <span className="text-sm font-medium text-secondary-text">{t("title")}</span>
      {links.map(({ key, icon: Icon, href }) => (
        <Button key={key} asChild variant="outline" size="sm">
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t("shareOn", { platform: t(key) })}
          >
            <Icon aria-hidden="true" />
            {t(key)}
          </a>
        </Button>
      ))}
      <Button type="button" variant="outline" size="sm" onClick={copyLink}>
        {copied ? <Check aria-hidden="true" /> : <LinkIcon aria-hidden="true" />}
        {copied ? t("linkCopied") : t("copyLink")}
      </Button>
      <span role="status" aria-live="polite" className="sr-only">
        {copied ? t("linkCopied") : ""}
      </span>
    </div>
  );
}
