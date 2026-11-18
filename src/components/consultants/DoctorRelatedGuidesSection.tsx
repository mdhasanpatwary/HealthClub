import Link from "next/link";
import Image from "next/image";
import { BookOpen, Clock, ArrowRight, Sparkles, Percent } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { BlogPostCardItem } from "@/types/blog";
import { Doctor } from "@/services/db";
import { DEPT_LABEL_MAP } from "./consultantData";
import { DoctorPillarGuideCard } from "./DoctorPillarGuideCard";

interface DoctorRelatedGuidesSectionProps {
  doctor: Doctor;
  articles: BlogPostCardItem[];
  className?: string;
}

/**
 * Contextual health guides, clinical articles & diagnostic test guides
 * directly linked to the doctor's specialty/department for SEO, GEO & UX.
 */
export function DoctorRelatedGuidesSection({
  doctor,
  articles = [],
  className = "",
}: DoctorRelatedGuidesSectionProps) {
  const deptLabel = DEPT_LABEL_MAP[doctor.department] || doctor.department || doctor.specialty;

  // Fallback to single pillar guide card if no articles returned
  if (!articles || articles.length === 0) {
    return (
      <DoctorPillarGuideCard
        department={doctor.department}
        specialty={doctor.specialty}
        className={className}
      />
    );
  }

  return (
    <section
      aria-labelledby="related-health-guides-heading"
      className={`rounded-3xl border border-border/80 bg-card p-5 sm:p-7 shadow-xs space-y-5 ${className}`}
    >
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-border/60">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
            <BookOpen className="h-5 w-5" />
          </div>
          <div>
            <h2
              id="related-health-guides-heading"
              className="font-heading font-bold text-base sm:text-lg text-foreground flex items-center gap-2"
            >
              <span>প্রয়োজনীয় চিকিৎসা গাইড ও স্বাস্থ্য পরামর্শ</span>
              <Badge
                variant="outline"
                className="hidden sm:inline-flex text-[10px] font-semibold text-primary border-primary/20 bg-primary/5"
              >
                {deptLabel}
              </Badge>
            </h2>
            <p className="text-xs text-muted-foreground">
              {doctor.name}-এর বিশেষজ্ঞ সেবা ও ফেনীর রোগীদের জন্য প্রয়োজনীয় স্বাস্থ্য নির্দেশিকা
            </p>
          </div>
        </div>

        <Link
          href="/blog"
          prefetch={false}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:underline shrink-0 self-start sm:self-auto"
        >
          <span>সকল স্বাস্থ্য গাইড</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      {/* Articles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {articles.map((article, idx) => (
          <article
            key={article.slug || idx}
            className="group flex flex-col justify-between rounded-2xl border border-border/70 bg-muted/20 hover:bg-card hover:border-primary/40 hover:shadow-xs transition-all duration-200 overflow-hidden"
          >
            <div>
              {/* Cover Image Thumbnail */}
              {article.coverImage ? (
                <div className="relative aspect-16/9 w-full overflow-hidden bg-muted">
                  <Image
                    src={article.coverImage}
                    alt={article.coverImageAlt || article.titleBn}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 320px"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60" />
                  <div className="absolute bottom-2 left-2 z-10 flex items-center gap-1 text-[10px] text-white font-medium bg-black/50 px-2 py-0.5 rounded-full backdrop-blur-xs">
                    <Clock className="h-2.5 w-2.5" />
                    <span>{article.readTimeBn}</span>
                  </div>
                </div>
              ) : (
                <div className="p-3 bg-primary/5 border-b border-border/50 flex items-center justify-between text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1 text-primary font-bold text-[11px]">
                    <Sparkles className="h-3 w-3" />
                    <span>{article.categoryNameBn || deptLabel}</span>
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px]">
                    <Clock className="h-3 w-3" />
                    <span>{article.readTimeBn}</span>
                  </span>
                </div>
              )}

              {/* Body */}
              <div className="p-4 space-y-2">
                <h3 className="font-heading font-bold text-xs sm:text-sm text-foreground group-hover:text-primary transition-colors line-clamp-2 leading-snug">
                  <Link href={`/blog/${article.slug}`} prefetch={false} className="hover:underline">
                    {article.titleBn}
                  </Link>
                </h3>
                <p className="text-[11px] sm:text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                  {article.excerptBn}
                </p>
              </div>
            </div>

            {/* Read Button */}
            <div className="px-4 pb-4 pt-1">
              <Link
                href={`/blog/${article.slug}`}
                prefetch={false}
                className="inline-flex items-center gap-1 text-[11px] font-bold text-primary group-hover:gap-1.5 transition-all"
              >
                <span>সম্পূর্ণ গাইড পড়ুন</span>
                <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
          </article>
        ))}
      </div>

      {/* Member Benefit Contextual Diagnostic Savings Hook */}
      <div className="rounded-2xl border border-emerald-500/25 bg-emerald-50/50 dark:bg-emerald-950/20 p-3.5 sm:p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
            <Percent className="h-4 w-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-xs text-emerald-900 dark:text-emerald-200">
                ১০-৩০% মেম্বার ছাড়
              </span>
              <Badge variant="outline" className="text-[10px] font-semibold text-emerald-700 dark:text-emerald-300 border-emerald-500/30">
                ফেনী সদর পার্টনার ল্যাব
              </Badge>
            </div>
            <p className="text-[11px] text-emerald-800/80 dark:text-emerald-300/80 mt-0.5">
              ডাক্তারের প্রেসক্রাইব করা সকল ডায়াগনস্টিক ও প্যাথলজি টেস্টে হেলথ ক্লাব কার্ডে বিশেষ সাশ্রয় উপভোগ করুন।
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0 self-end sm:self-auto">
          <Link
            href="/tools/test-calculator"
            prefetch={false}
            className="text-[11px] font-bold px-3 py-1.5 rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 transition-colors shadow-2xs"
          >
            টেস্ট খরচ হিসাব
          </Link>
          <Link
            href="/membership"
            prefetch={false}
            className="text-[11px] font-bold px-3 py-1.5 rounded-lg border border-emerald-600/30 text-emerald-800 dark:text-emerald-300 hover:bg-emerald-100/50 dark:hover:bg-emerald-900/30 transition-colors"
          >
            মেম্বারশিপ সুবিধা
          </Link>
        </div>
      </div>
    </section>
  );
}
