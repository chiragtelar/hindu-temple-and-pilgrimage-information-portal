"use client";

import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2 } from "lucide-react";
import { useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface ContactValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const textareaClass =
  "min-h-32 w-full rounded-button border border-border bg-white px-3.5 py-2.5 text-sm text-primary-text shadow-xs outline-none transition-colors placeholder:text-secondary-text focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/30 aria-[invalid=true]:border-error";

export function ContactForm() {
  const t = useTranslations("Contact");
  const [sent, setSent] = useState(false);

  const schema = useMemo(
    () =>
      z.object({
        name: z.string().trim().min(1, t("errors.nameRequired")),
        email: z.string().trim().pipe(z.email(t("errors.emailInvalid"))),
        subject: z.string().trim().min(1, t("errors.subjectRequired")),
        message: z.string().trim().min(10, t("errors.messageShort")),
      }),
    [t]
  );

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactValues>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", email: "", subject: "", message: "" },
  });

  async function onSubmit() {
    // Placeholder: wire to an API route / email provider when available.
    await new Promise((resolve) => setTimeout(resolve, 600));
    setSent(true);
    reset();
  }

  if (sent) {
    return (
      <p
        role="status"
        className="inline-flex items-center gap-2 rounded-card bg-success/10 px-5 py-4 text-sm font-medium text-success"
      >
        <CheckCircle2 className="size-5" aria-hidden="true" />
        {t("success")}
      </p>
    );
  }

  const fields = [
    { name: "name", type: "text", autoComplete: "name" },
    { name: "email", type: "email", autoComplete: "email" },
    { name: "subject", type: "text", autoComplete: "off" },
  ] as const;

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="space-y-5 rounded-card border border-border bg-white p-6 shadow-card"
    >
      {fields.map(({ name, type, autoComplete }) => (
        <div key={name} className="space-y-1.5">
          <Label htmlFor={`contact-${name}`}>{t(name)}</Label>
          <Input
            id={`contact-${name}`}
            type={type}
            autoComplete={autoComplete}
            aria-invalid={errors[name] ? true : undefined}
            aria-describedby={errors[name] ? `contact-${name}-error` : undefined}
            {...register(name)}
          />
          {errors[name] && (
            <p id={`contact-${name}-error`} role="alert" className="text-sm text-error">
              {errors[name]?.message}
            </p>
          )}
        </div>
      ))}

      <div className="space-y-1.5">
        <Label htmlFor="contact-message">{t("message")}</Label>
        <textarea
          id="contact-message"
          rows={6}
          className={textareaClass}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
          {...register("message")}
        />
        {errors.message && (
          <p id="contact-message-error" role="alert" className="text-sm text-error">
            {errors.message.message}
          </p>
        )}
      </div>

      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? t("sending") : t("send")}
      </Button>
    </form>
  );
}
