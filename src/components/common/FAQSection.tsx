import { useTranslations } from "next-intl";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { SectionHeader } from "@/components/common/SectionHeader";
import { cn } from "@/lib/utils";

export interface FAQEntry {
  question: string;
  answer: string;
}

interface FAQSectionProps {
  items: FAQEntry[];
  id?: string;
  title?: string;
  subtitle?: string;
  className?: string;
}

export function FAQSection({ items, id = "faqs", title, subtitle, className }: FAQSectionProps) {
  const t = useTranslations("FAQ");
  if (items.length === 0) return null;

  return (
    <section id={id} aria-labelledby={`${id}-heading`} className={cn("scroll-mt-24", className)}>
      <SectionHeader id={`${id}-heading`} title={title ?? t("title")} subtitle={subtitle} />
      <Accordion
        type="single"
        collapsible
        className="rounded-card border border-border bg-white px-5 shadow-card"
      >
        {items.map((item, index) => (
          <AccordionItem key={`${item.question}-${index}`} value={`faq-${index}`}>
            <AccordionTrigger className="text-base">{item.question}</AccordionTrigger>
            <AccordionContent>{item.answer}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}
