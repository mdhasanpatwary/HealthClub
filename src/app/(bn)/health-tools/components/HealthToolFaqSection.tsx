import { HelpCircle } from "lucide-react";
import { InlineLanguageLink } from "@/components/seo/InlineLanguageLink";
import type { BilingualToolFaq } from "./healthToolSeoHelpers";

interface HealthToolFaqSectionProps {
  headingBn: string;
  headingEn?: string;
  englishGuideTitle?: string;
  englishGuideSummary?: string;
  enToolHref?: string;
  faqs: readonly BilingualToolFaq[];
  accentTextClass?: string;
  hoverBorderClass?: string;
}

export function HealthToolFaqSection({
  headingBn,
  headingEn = "Clinical Quick Guide & Frequently Asked Questions",
  englishGuideTitle,
  englishGuideSummary,
  enToolHref = "/en/health-tools",
  faqs,
  accentTextClass = "text-primary",
  hoverBorderClass = "hover:border-primary/30",
}: HealthToolFaqSectionProps) {
  void englishGuideTitle;
  void englishGuideSummary;

  return (
    <section className="max-w-4xl mx-auto space-y-6">
      {/* FAQs Header + Direct English Edition Switch */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1">
            <div
              className={`inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider ${accentTextClass}`}
            >
              <HelpCircle className="h-3.5 w-3.5" />
              <span>সাধারণ প্রশ্নোত্তর (FAQs)</span>
            </div>
            <h2 className="font-heading font-bold text-lg sm:text-2xl text-secondary dark:text-white">
              {headingBn}
            </h2>
            <p className="text-xs text-muted-foreground">{headingEn}</p>
          </div>
          <InlineLanguageLink
            href={enToolHref}
            targetLocale="en"
            label="Use Calculator in English"
          />
        </div>

        <div className="grid grid-cols-1 gap-3 sm:gap-4">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className={`p-4 sm:p-5 rounded-2xl bg-card border border-border/60 space-y-2 transition-colors ${hoverBorderClass}`}
            >
              <h3 className="font-heading font-bold text-sm sm:text-base text-secondary dark:text-white">
                {faq.qBn}
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                {faq.aBn}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
