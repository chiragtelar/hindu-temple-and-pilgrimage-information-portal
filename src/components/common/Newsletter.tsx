"use client";

import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2, Mail } from "lucide-react";
import { useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

interface NewsletterValues {
  email: string;
}

interface NewsletterProps {
  className?: string;
}

export function Newsletter({ className }: NewsletterProps) {
  const t = useTranslations("Newsletter");
  const [subscribed, setSubscribed] = useState(false);

  const schema = useMemo(
    () =>
      z.object({
        email: z
          .string()
          .trim()
          .min(1, t("errors.required"))
          .pipe(z.email(t("errors.invalid"))),
      }),
    [t]
  );

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<NewsletterValues>({
    resolver: zodResolver(schema),
    defaultValues: { email: "" },
  });

  async function onSubmit() {
    // Placeholder: wire to an email provider / API route when available.
    await new Promise((resolve) => setTimeout(resolve, 500));
    setSubscribed(true);
    reset();
  }

  return (
    <section
      aria-labelledby="newsletter-heading"
      className={cn(
        "rounded-card border border-border bg-saffron-gradient p-6 shadow-card sm:p-10",
        className
      )}
    >
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 text-center">
        <span className="flex size-12 items-center justify-center rounded-full bg-primary text-white">
          <Mail className="size-6" aria-hidden="true" />
        </span>
        <div>
          <h2
            id="newsletter-heading"
            className="font-heading text-2xl font-semibold text-primary-text sm:text-3xl"
          >
            {t("title")}
          </h2>
          <p className="mt-2 text-secondary-text">{t("subtitle")}</p>
        </div>

        {subscribed ? (
          <p
            role="status"
            className="inline-flex items-center gap-2 rounded-full bg-success/10 px-4 py-2 text-sm font-medium text-success"
          >
            <CheckCircle2 className="size-4" aria-hidden="true" />
            {t("success")}
          </p>
        ) : (
          <form
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            className="flex w-full max-w-lg flex-col gap-3 sm:flex-row sm:items-start"
          >
            <div className="flex-1 text-left">
              <Label htmlFor="newsletter-email" className="sr-only">
                {t("emailLabel")}
              </Label>
              <Input
                id="newsletter-email"
                type="email"
                autoComplete="email"
                placeholder={t("emailPlaceholder")}
                aria-invalid={errors.email ? true : undefined}
                aria-describedby={errors.email ? "newsletter-email-error" : undefined}
                {...register("email")}
              />
              {errors.email && (
                <p id="newsletter-email-error" role="alert" className="mt-1.5 text-sm text-error">
                  {errors.email.message}
                </p>
              )}
            </div>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? t("subscribing") : t("subscribe")}
            </Button>
          </form>
        )}
        <p className="text-xs text-secondary-text">{t("privacyNote")}</p>
      </div>
    </section>
  );
}
