import Link from "next/link";
import { Microscope, ArrowRight, Sparkles, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { BlogPost } from "@/types/blog";
import { getDepartmentDiagnosticData } from "@/data/departmentDiagnosticData";

interface BlogDiagnosticReferralSectionProps {
  post: BlogPost;
  departmentId?: string;
  isHospitalArticle?: boolean;
}

/**
 * Contextual Diagnostic Referral Section (TODO-533)
 * Injected into high-traffic directory hubs (Hospital & Specialist Doctor Guides).
 * Features:
 * - Semantic <section> with contextual anchor links transferring Topical Authority & PageRank
 * - Direct Answer Capsule (BLUF) for GEO/AEO engines (ChatGPT, Gemini, Perplexity)
 * - Strict Health Club discount compliance ("১০-৩০% মেম্বার ছাড়")
 * - Feni Sadar market reference pricing
 */
export function BlogDiagnosticReferralSection({
  post,
  departmentId,
  isHospitalArticle = false,
}: BlogDiagnosticReferralSectionProps) {
  // If post already renders its own full diagnostic test pricing table, skip duplicate section
  if (post.diagnosticTestPricingBn) {
    return null;
  }

  // Resolve diagnostic overview for hospital or department
  const resolvedDept = isHospitalArticle ? "general" : departmentId || "general";
  const diagnosticOverview = getDepartmentDiagnosticData(resolvedDept);

  if (!diagnosticOverview || !diagnosticOverview.tests || diagnosticOverview.tests.length === 0) {
    return null;
  }

  const headline = isHospitalArticle
    ? "হাসপাতাল বহির্বিভাগ (OPD) ও চিকিৎসায় প্রয়োজনীয় ডায়াগনস্টিক টেস্ট ও বাজারদর"
    : diagnosticOverview.headlineBn;

  return (
    <section
      id="recommended-diagnostic-tests"
      aria-labelledby="diagnostic-referral-heading"
      className="scroll-mt-24 space-y-4 sm:space-y-6 pt-6 border-t border-border/80"
    >
      {/* Section Badge & Heading */}
      <div className="space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-emerald-800 dark:text-emerald-300 border border-primary/20 text-[11px] sm:text-xs font-bold uppercase tracking-wider">
          <Microscope className="h-3.5 w-3.5" />
          <span>প্রয়োজনীয় ডায়াগনস্টিক ও ল্যাব টেস্ট গাইড</span>
        </div>

        <h2
          id="diagnostic-referral-heading"
          className="text-lg sm:text-2xl font-bold text-foreground font-heading tracking-tight"
        >
          {headline}
        </h2>

        {/* Direct Answer Capsule (BLUF for Generative & Answer Engines) */}
        <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed max-w-4xl">
          {diagnosticOverview.blufAnswerBn}
        </p>
      </div>

      {/* Grid of Contextual Diagnostic Tests with Anchor Links */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
        {diagnosticOverview.tests.map((test) => (
          <div
            key={test.slug}
            className="flex flex-col justify-between p-4 sm:p-5 rounded-2xl bg-card border border-border/80 hover:border-primary/40 hover:shadow-xs transition-all duration-200 group gap-3"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                {test.badgeBn && (
                  <Badge
                    variant="outline"
                    className="text-[10px] font-semibold bg-primary/10 text-primary border-primary/20 px-2 py-0.5 rounded-md"
                  >
                    <Sparkles className="h-2.5 w-2.5 mr-1" />
                    {test.badgeBn}
                  </Badge>
                )}
                <span className="text-[11px] text-muted-foreground font-medium">
                  {test.readTimeBn} গাইড
                </span>
              </div>

              <div>
                <h3 className="font-heading font-bold text-sm sm:text-base text-foreground group-hover:text-primary transition-colors leading-snug">
                  <Link
                    href={`/blog/${test.slug}`}
                    prefetch={false}
                    className="hover:underline flex items-center justify-between gap-1"
                  >
                    <span>{test.testNameBn}</span>
                    <ArrowRight className="h-3.5 w-3.5 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all text-primary shrink-0" />
                  </Link>
                </h3>
                <p className="text-[11px] font-mono text-muted-foreground/80 mt-0.5">
                  {test.testNameEn}
                </p>
              </div>

              <p className="text-xs text-muted-foreground leading-relaxed">
                {test.purposeBn}
              </p>
            </div>

            {/* Pricing & Member Discount Row */}
            <div className="pt-2 border-t border-border/60 space-y-2.5">
              <div className="flex items-center justify-between gap-2 text-xs">
                <div>
                  <span className="text-[10px] text-muted-foreground block uppercase font-medium">
                    ফেনীর বাজারদর
                  </span>
                  <span className="font-bold text-foreground font-sans">
                    {test.regularPriceRangeBn}
                  </span>
                </div>

                <div className="text-right">
                  <span className="text-[10px] text-muted-foreground block uppercase font-medium">
                    হেলথ ক্লাব সুবিধা
                  </span>
                  <span className="inline-flex items-center gap-1 font-bold text-emerald-800 dark:text-emerald-300 bg-emerald-500/10 px-2 py-0.5 rounded text-[11px]">
                    <ShieldCheck className="h-3 w-3 text-emerald-600 dark:text-emerald-400" />
                    {test.memberDiscountBn}
                  </span>
                </div>
              </div>

              <Link
                href={`/blog/${test.slug}`}
                prefetch={false}
                className="w-full inline-flex items-center justify-center gap-1.5 py-2 rounded-xl bg-muted/60 hover:bg-primary/10 text-foreground hover:text-primary border border-border/60 hover:border-primary/30 text-xs font-semibold transition-colors"
              >
                <span>{test.guideTitleBn} পড়ুন</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
