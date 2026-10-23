import Link from "next/link";
import { Stethoscope, ArrowUpRight } from "lucide-react";
import { DOCTOR_DEPARTMENTS_SEO } from "@/data/doctorSeoData";
import { cn } from "@/lib/utils";

export interface DepartmentLinkPillsProps {
  activeDepartment?: string;
  className?: string;
  titleBn?: string;
  titleEn?: string;
  subtitleBn?: string;
}

/**
 * Reusable, high-density bilingual internal linking pills connecting blog guides,
 * test pricing pages, and directories directly to specialist doctor departments in Feni Sadar.
 * Crawlable anchor text engineered for both Bengali and English search queries.
 */
export function DepartmentLinkPills({
  activeDepartment,
  className = "",
  titleBn = "ফেনীর বিশেষজ্ঞ ডাক্তার বিভাগসমূহ",
  titleEn = "Specialist Doctor Departments in Feni Sadar",
  subtitleBn = "আপনার স্বাস্থ্য সমস্যা বা টেস্ট রিপোর্ট মূল্যায়নে অভিজ্ঞ চিকিৎসকদের চেম্বার তালিকা ও সিরিয়াল পেতে বিভাগ নির্বাচন করুন:",
}: DepartmentLinkPillsProps) {
  const departments = Object.values(DOCTOR_DEPARTMENTS_SEO);

  return (
    <div
      className={cn(
        "rounded-3xl border border-border/80 bg-gradient-to-b from-muted/30 to-card p-5 sm:p-7 space-y-4 shadow-2xs",
        className
      )}
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pb-3 border-b border-border/60">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-primary/10 text-primary">
              <Stethoscope className="h-4 w-4" />
            </span>
            <h3 className="font-heading text-base sm:text-lg font-bold text-foreground">
              {titleBn}
            </h3>
          </div>
          <p className="text-xs text-muted-foreground font-medium">
            {titleEn} — {subtitleBn}
          </p>
        </div>

        <Link
          href="/consultants"
          prefetch={false}
          className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline self-start sm:self-auto shrink-0"
        >
          <span>সকল ২৬০+ ডাক্তার</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      <div className="flex flex-wrap gap-2 pt-1">
        {departments.map((dept) => {
          const isActive = activeDepartment === dept.slug;
          return (
            <Link
              key={dept.slug}
              href={`/consultants/department/${dept.slug}`}
              prefetch={false}
              className={cn(
                "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-150 border",
                isActive
                  ? "bg-primary text-primary-foreground border-primary shadow-2xs"
                  : "bg-background/80 hover:bg-primary/10 text-foreground/90 hover:text-primary border-border/70 hover:border-primary/40"
              )}
            >
              <span>{dept.nameBn}</span>
              <span className="text-[11px] opacity-75 font-normal">
                ({dept.nameEn})
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
