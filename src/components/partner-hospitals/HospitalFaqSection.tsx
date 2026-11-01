"use client";

import { Partner, Doctor } from "@/services/db";
import { HelpCircle, ChevronDown, ShieldCheck } from "lucide-react";
import { getPartnerFaqItems } from "@/lib/seo/partnerFaqSchema";

interface HospitalFaqSectionProps {
  partner: Partner;
  doctors?: Doctor[];
}

/**
 * Mobile-First Conversational FAQ Section for Partner Hospital, Diagnostic & Clinic profiles.
 * Synchronized 1:1 with Schema.org FAQPage structured data for Google SERP Accordions.
 */
export default function HospitalFaqSection({
  partner,
  doctors = [],
}: HospitalFaqSectionProps) {
  const faqs = getPartnerFaqItems(partner, doctors);

  if (!faqs || faqs.length === 0) return null;

  return (
    <section
      id="partner-faq-section"
      aria-labelledby="partner-faq-heading"
      className="space-y-4"
    >
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pb-2 border-b border-border/60">
        <div className="flex items-center gap-2.5">
          <div className="h-9 w-9 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
            <HelpCircle className="h-5 w-5" />
          </div>
          <div>
            <h2
              id="partner-faq-heading"
              className="font-heading font-bold text-base sm:text-lg text-foreground"
            >
              {partner.name} সম্পর্কিত সাধারণ প্রশ্নোত্তর (FAQs)
            </h2>
            <p className="text-xs text-muted-foreground">
              ডাক্তার শিডিউল, ডায়াগনস্টিক টেস্ট ফি ও মেম্বার ডিসকাউন্ট
            </p>
          </div>
        </div>

        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-800 dark:text-emerald-300 border border-emerald-500/25 text-[11px] font-bold self-start sm:self-auto">
          <ShieldCheck className="h-3.5 w-3.5 text-primary" />
          <span>ভেরিফাইড প্রশ্নোত্তর</span>
        </div>
      </div>

      {/* Accessible details & summary accordion */}
      <div className="divide-y divide-border/60 rounded-2xl border border-border/80 bg-card shadow-2xs overflow-hidden">
        {faqs.map((faq, idx) => (
          <details
            key={idx}
            open={idx === 0}
            className="group transition-colors"
          >
            <summary className="w-full flex items-center justify-between p-4 sm:p-4.5 text-left cursor-pointer list-none select-none [&::-webkit-details-marker]:hidden">
              <h3 className="pr-4 font-heading text-xs sm:text-sm font-semibold text-foreground group-hover:text-primary transition-colors leading-snug">
                {faq.question}
              </h3>
              <ChevronDown className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200 group-open:rotate-180 group-open:text-primary" />
            </summary>

            <div className="px-4 pb-4 sm:px-4.5 sm:pb-4.5 text-xs sm:text-sm text-muted-foreground leading-relaxed animate-in fade-in-50">
              <p className="faq-answer">{faq.answer}</p>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}

