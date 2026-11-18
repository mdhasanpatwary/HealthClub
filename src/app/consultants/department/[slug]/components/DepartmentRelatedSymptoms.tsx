import Link from "next/link";
import { Activity, ArrowRight } from "lucide-react";
import type { SymptomItem } from "@/data/symptomsData";

interface DepartmentRelatedSymptomsProps {
  symptoms: SymptomItem[];
  departmentNameBn: string;
}

/**
 * Renders contextual cross-links to clinical symptom guides for a medical specialty.
 * Maximizes SEO semantic relevance, internal PageRank flow, and user clinical navigation.
 */
export function DepartmentRelatedSymptoms({
  symptoms,
  departmentNameBn,
}: DepartmentRelatedSymptomsProps) {
  if (!symptoms || symptoms.length === 0) {
    return null;
  }

  return (
    <section
      aria-label={`${departmentNameBn} সম্পর্কিত শারীরিক লক্ষণ ও নির্দেশিকা`}
      className="max-w-5xl mx-auto space-y-3.5 pt-4"
    >
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-base sm:text-lg font-bold text-foreground flex items-center gap-2">
            <Activity className="h-5 w-5 text-primary shrink-0" />
            <span>{departmentNameBn} বিভাগের প্রধান শারীরিক লক্ষণ ও উপসর্গ গাইড</span>
          </h2>
          <p className="text-xs text-muted-foreground mt-0.5">
            যেসব শারীরিক সমস্যা ও উপসর্গ দেখা দিলে এই বিভাগের বিশেষজ্ঞ ডাক্তার দেখানো জরুরি
          </p>
        </div>
        <Link
          prefetch={false}
          href="/symptoms"
          className="hidden sm:inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
        >
          <span>সকল লক্ষণ ডিরেক্টরি</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
        {symptoms.map((symptom) => (
          <Link
            key={symptom.slug}
            prefetch={false}
            href={`/symptoms/${symptom.slug}`}
            className="p-3.5 rounded-2xl bg-card hover:bg-primary/5 border border-border/80 hover:border-primary/40 transition-all duration-200 group flex flex-col justify-between gap-2 shadow-2xs"
          >
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-[11px]">
                <span className="font-semibold text-primary bg-primary/10 px-2 py-0.5 rounded-md">
                  {symptom.bodyPartBn}
                </span>
                <span className="text-[10px] text-muted-foreground truncate max-w-[120px]">
                  {symptom.titleEn}
                </span>
              </div>
              <h3 className="text-xs sm:text-sm font-bold text-foreground group-hover:text-primary transition-colors line-clamp-1">
                {symptom.popularQueryBn}
              </h3>
              <p className="text-[11px] text-muted-foreground line-clamp-2 leading-relaxed">
                {symptom.blufAnswerBn}
              </p>
            </div>
            <div className="flex items-center justify-between pt-1 border-t border-border/50 text-[11px] font-semibold text-primary">
              <span>লক্ষণ বিশ্লেষণ ও করণীয়</span>
              <ArrowRight className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-1" />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
