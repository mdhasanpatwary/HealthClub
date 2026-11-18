import Link from "next/link";
import { Stethoscope, ArrowRight, BookOpen, Building2 } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { DEPT_ICONS } from "./consultantData";
import { toBanglaNums } from "@/lib/utils";

interface DoctorCategoryKnowledgeCardProps {
  department?: string;
  deptLabel: string;
  doctorCount?: number;
  className?: string;
}

/**
 * Sidebar widget connecting the doctor profile to the corresponding
 * Department Specialty Directory and health guides.
 */
export function DoctorCategoryKnowledgeCard({
  department,
  deptLabel,
  doctorCount,
  className = "",
}: DoctorCategoryKnowledgeCardProps) {
  if (!department || department === "other" || department === "all") {
    return null;
  }

  const DeptIcon = DEPT_ICONS[department] || Stethoscope;
  const countText = doctorCount && doctorCount > 0 ? ` (${toBanglaNums(doctorCount)} জন)` : "";

  return (
    <Card
      className={`rounded-3xl border-border/80 bg-card p-5 sm:p-6 shadow-xs space-y-4 ${className}`}
    >
      {/* Header */}
      <div className="flex items-center gap-3 pb-3 border-b border-border/60">
        <div className="h-9 w-9 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
          <DeptIcon className="h-4 w-4" />
        </div>
        <div>
          <h3 className="font-heading font-bold text-sm text-foreground">
            ফেনী {deptLabel} বিভাগ
          </h3>
          <p className="text-[11px] text-muted-foreground">
            বিশেষজ্ঞ পরামর্শ ও চেম্বার ডিরেক্টরি
          </p>
        </div>
      </div>

      {/* Description */}
      <p className="text-xs text-muted-foreground leading-relaxed">
        ফেনী সদরে {deptLabel} বিভাগের সকল অভিজ্ঞ চিকিৎসকের চেম্বার ঠিকানা, ভিজিট ফি ও সিরিয়াল ফোন নম্বর এক সাথে দেখুন।
      </p>

      {/* Action Links */}
      <div className="space-y-2 pt-1">
        <Link
          href={`/consultants/department/${department}`}
          prefetch={false}
          className="flex items-center justify-between w-full p-2.5 rounded-xl bg-primary/10 hover:bg-primary/15 text-primary text-xs font-bold transition-all border border-primary/20 group"
        >
          <span className="flex items-center gap-2">
            <Building2 className="h-3.5 w-3.5 shrink-0" />
            <span>সকল {deptLabel} ডাক্তার{countText}</span>
          </span>
          <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
        </Link>

        <Link
          href="/blog"
          prefetch={false}
          className="flex items-center justify-between w-full p-2.5 rounded-xl bg-muted/40 hover:bg-muted/70 text-foreground text-xs font-semibold transition-all border border-border/50 group"
        >
          <span className="flex items-center gap-2">
            <BookOpen className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
            <span>{deptLabel} স্বাস্থ্য গাইড পড়ুন</span>
          </span>
          <ArrowRight className="h-3.5 w-3.5 text-muted-foreground group-hover:translate-x-0.5 transition-transform" />
        </Link>
      </div>

      {/* Member Benefit Note */}
      <div className="pt-2 border-t border-border/50 flex items-center justify-between text-[11px] text-muted-foreground">
        <span>হেলথ ক্লাব সুবিধা:</span>
        <Badge
          variant="outline"
          className="text-[10px] font-bold text-emerald-700 dark:text-emerald-400 border-emerald-500/30 bg-emerald-50/50 dark:bg-emerald-950/20"
        >
          ১০-৩০% মেম্বার ছাড়
        </Badge>
      </div>
    </Card>
  );
}
