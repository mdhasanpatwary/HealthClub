import React from "react";
import Link from "next/link";
import { LabReportInterpretationData } from "@/types/blog";
import {
  FileText,
  AlertTriangle,
  HeartHandshake,
  CheckCircle2,
  Utensils,
  Droplet,
  Activity,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface LabReportInterpretationSectionProps {
  data: LabReportInterpretationData;
}

export function LabReportInterpretationSection({
  data,
}: LabReportInterpretationSectionProps) {
  if (!data || !data.ranges || data.ranges.length === 0) return null;

  return (
    <section id="lab-report-guide" className="scroll-mt-24 space-y-6">
      {/* Section Header */}
      <div className="space-y-2">
        <div className="inline-flex items-center gap-1.5 text-primary font-bold text-xs uppercase tracking-wider bg-primary/10 px-3 py-1 rounded-full">
          <FileText className="h-3.5 w-3.5" />
          <span>ল্যাব রিপোর্ট বিশ্লেষণ ও স্বাভাবিক মান ২০২৬</span>
        </div>
        <h2 className="font-heading text-xl sm:text-2xl md:text-3xl font-extrabold text-foreground tracking-tight">
          {data.titleBn}
        </h2>
        <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
          {data.subtitleBn}
        </p>
      </div>

      {data.summaryBn && (
        <div className="rounded-xl border border-primary/20 bg-primary/5 p-4 text-xs sm:text-sm text-foreground/90 leading-relaxed flex items-start gap-3">
          <ShieldCheck className="h-5 w-5 text-primary shrink-0 mt-0.5" />
          <div>{data.summaryBn}</div>
        </div>
      )}

      {/* Normal Reference Range Table */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span className="font-semibold text-foreground">
            রক্ত ও ল্যাব উপাদানের স্বাভাবিক মাত্রার রেফারেন্স চার্ট:
          </span>
          <span className="hidden sm:inline">মোবাইলে ডানে স্ক্রোল করুন →</span>
        </div>

        <div className="relative overflow-x-auto rounded-2xl border border-border/80 bg-card shadow-xs">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-muted/80 text-foreground font-bold border-b border-border/80">
              <tr>
                <th className="py-3.5 px-3 sm:px-4 min-w-[170px]">
                  পরীক্ষার উপাদান (Test Parameter)
                </th>
                <th className="py-3.5 px-3 sm:px-4 text-center whitespace-nowrap">
                  পুরুষ (Men)
                </th>
                <th className="py-3.5 px-3 sm:px-4 text-center whitespace-nowrap">
                  নারী (Women)
                </th>
                <th className="py-3.5 px-3 sm:px-4 text-center whitespace-nowrap">
                  শিশু (Children)
                </th>
                <th className="py-3.5 px-3 sm:px-4 text-center whitespace-nowrap">
                  একক (Unit)
                </th>
                <th className="py-3.5 px-3 sm:px-4 min-w-[220px]">
                  বৃদ্ধি বা হ্রাসের ক্লিনিক্যাল অর্থ
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/60">
              {data.ranges.map((item, idx) => (
                <tr
                  key={item.parameterEn || idx}
                  className="hover:bg-muted/40 transition-colors"
                >
                  <td className="py-3 px-3 sm:px-4">
                    <div className="font-bold text-foreground">
                      {item.parameterBn}
                    </div>
                    <div className="text-[11px] text-muted-foreground">
                      {item.parameterEn}
                    </div>
                  </td>
                  <td className="py-3 px-3 sm:px-4 text-center whitespace-nowrap">
                    <Badge
                      variant="outline"
                      className="border-primary/30 text-primary bg-primary/5 font-medium text-[11px]"
                    >
                      {item.maleRangeBn}
                    </Badge>
                  </td>
                  <td className="py-3 px-3 sm:px-4 text-center whitespace-nowrap">
                    <Badge
                      variant="outline"
                      className="border-emerald-600/30 text-emerald-700 dark:text-emerald-400 bg-emerald-500/5 font-medium text-[11px]"
                    >
                      {item.femaleRangeBn}
                    </Badge>
                  </td>
                  <td className="py-3 px-3 sm:px-4 text-center whitespace-nowrap text-muted-foreground text-xs">
                    {item.childRangeBn ? (
                      <span className="font-medium text-foreground">
                        {item.childRangeBn}
                      </span>
                    ) : (
                      <span className="text-muted-foreground/60">—</span>
                    )}
                  </td>
                  <td className="py-3 px-3 sm:px-4 text-center whitespace-nowrap font-mono text-[11px] text-muted-foreground">
                    {item.unitBn}
                  </td>
                  <td className="py-3 px-3 sm:px-4 text-xs text-muted-foreground leading-relaxed">
                    {item.clinicalSignificanceBn}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Lifestyle & Diet Guidelines Grid */}
      {data.lifestyleGuidelinesBn && data.lifestyleGuidelinesBn.length > 0 && (
        <div className="space-y-4 pt-2">
          <div className="flex items-center gap-2">
            <HeartHandshake className="h-5 w-5 text-primary" />
            <h3 className="font-heading text-lg sm:text-xl font-bold text-foreground">
              রিপোর্ট স্বাভাবিক রাখতে প্রয়োজনীয় খাদ্যাভ্যাস ও স্বাস্থ্যবিধি
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {data.lifestyleGuidelinesBn.map((guide, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-border/70 bg-card p-4 sm:p-5 space-y-2.5 shadow-xs"
              >
                <div className="flex items-center gap-2 font-bold text-sm sm:text-base text-foreground">
                  {guide.category === "diet" ? (
                    <Utensils className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                  ) : guide.category === "hydration" ? (
                    <Droplet className="h-4 w-4 text-sky-600 dark:text-sky-400" />
                  ) : (
                    <Activity className="h-4 w-4 text-primary" />
                  )}
                  <span>{guide.titleBn}</span>
                </div>
                <ul className="space-y-1.5 text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {guide.tipsBn.map((tip, tipIdx) => (
                    <li key={tipIdx} className="flex items-start gap-2">
                      <CheckCircle2 className="h-3.5 w-3.5 text-primary shrink-0 mt-0.5" />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Clinical Warning Signs & Direct CTA */}
      {data.warningSignsBn && data.warningSignsBn.length > 0 && (
        <div className="rounded-2xl border border-amber-500/30 bg-amber-500/5 dark:bg-amber-950/20 p-5 sm:p-6 space-y-4">
          <div className="flex items-center gap-2.5 text-amber-600 dark:text-amber-400 font-bold text-sm sm:text-base">
            <AlertTriangle className="h-5 w-5 shrink-0" />
            <span>সতর্কতা: কখন অবিলম্বে বিশেষজ্ঞ ডাক্তার দেখাবেন?</span>
          </div>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm text-foreground/90">
            {data.warningSignsBn.map((sign, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="text-amber-600 font-bold">•</span>
                <span>{sign}</span>
              </li>
            ))}
          </ul>

          <div className="pt-2 border-t border-amber-500/20 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs sm:text-sm">
            <span className="text-muted-foreground">
              ফেনী সদরের অনুমোদিত পার্টনার হাসপাতালে কনসালট্যান্ট ভিজিট ও প্যাথলজিতে{" "}
              <strong className="text-foreground">১০-৩০% মেম্বার ছাড়</strong> পেতে যোগাযোগ করুন:
            </span>
            <div className="flex items-center gap-2">
              <Link
                prefetch={false}
                href="/consultants"
                className={cn(buttonVariants({ size: "sm", variant: "default" }), "text-xs")}
              >
                ডাক্তার তালিকা ও সিরিয়াল
                <ArrowRight className="h-3.5 w-3.5 ml-1" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
