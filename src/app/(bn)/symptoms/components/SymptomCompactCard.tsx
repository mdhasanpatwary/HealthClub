import Link from "next/link";
import {
  Stethoscope,
  ArrowRight,
  BookOpen,
  Sparkles,
} from "lucide-react";
import { SymptomCardItem } from "@/data/symptomsData";
import { Badge } from "@/components/ui/badge";

interface SymptomCompactCardProps {
  symptom: SymptomCardItem;
}

export function SymptomCompactCard({ symptom }: SymptomCompactCardProps) {
  return (
    <article
      className="group relative flex flex-col justify-between rounded-2xl border border-border/80 bg-card p-4 sm:p-5 shadow-2xs hover:shadow-md hover:border-primary/40 transition-all duration-200"
    >
      {/* Full-card overlay link for backdrop clicks */}
      <Link
        href={`/symptoms/${symptom.slug}`}
        prefetch={false}
        className="absolute inset-0 z-0 rounded-2xl focus:outline-hidden focus:ring-2 focus:ring-primary/40"
        aria-label={`${symptom.titleBn} - বিস্তারিত লক্ষণ ও পরামর্শ`}
        tabIndex={-1}
      />

      <div className="relative z-10 space-y-3 pointer-events-auto">
        {/* Badges / Header */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <Badge
              variant="outline"
              className="bg-primary/10 text-primary border-primary/20 text-[11px] font-semibold px-2 py-0.5"
            >
              {symptom.bodyPartBn}
            </Badge>
            <Badge
              variant="outline"
              className="bg-muted/80 text-foreground border-border/80 text-[11px] font-medium px-2 py-0.5 gap-1"
            >
              <Sparkles className="h-2.5 w-2.5 text-primary shrink-0" />
              <span>{symptom.popularQueryBn}</span>
            </Badge>
          </div>
          <span className="text-[11px] text-muted-foreground line-clamp-1">
            {symptom.titleEn}
          </span>
        </div>

        {/* Title */}
        <div>
          <h3 className="text-base font-bold tracking-tight text-foreground group-hover:text-primary transition-colors leading-snug">
            <Link
              href={`/symptoms/${symptom.slug}`}
              prefetch={false}
              className="hover:underline focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-primary rounded-xs"
            >
              {symptom.titleBn}
            </Link>
          </h3>
        </div>

        {/* BLUF Preview (Clamped to 2 lines for uniform compact height) */}
        <p className="text-xs sm:text-sm text-muted-foreground line-clamp-2 leading-relaxed">
          {symptom.blufAnswerBn}
        </p>

        {/* Recommended Specialist Badge */}
        <div className="pt-0.5 flex items-center gap-1.5 text-xs text-primary font-semibold">
          <Stethoscope className="h-3.5 w-3.5 shrink-0" />
          <span className="line-clamp-1">{symptom.specialtyNameBn}</span>
        </div>
      </div>

      {/* Footer / CTA Actions */}
      <div className="relative z-10 pt-3 mt-3 border-t border-border/60 flex items-center justify-between gap-2 text-xs">
        <Link
          href={`/symptoms/${symptom.slug}`}
          prefetch={false}
          className="inline-flex items-center gap-1 font-bold text-primary hover:text-primary/80 group-hover:translate-x-0.5 transition-all py-0.5"
          aria-label={`${symptom.popularQueryBn} - বিস্তারিত লক্ষণ ও পরামর্শ`}
        >
          <span>বিস্তারিত লক্ষণ ও পরামর্শ</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>

        {symptom.guideSlug && (
          <Link
            href={`/blog/${symptom.guideSlug}`}
            prefetch={false}
            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20 hover:bg-emerald-500/20 transition-colors"
            title="উপসর্গ সমাধান গাইড পড়ুন"
          >
            <BookOpen className="h-2.5 w-2.5" />
            <span>গাইড</span>
          </Link>
        )}
      </div>
    </article>
  );
}
