import Link from "next/link";
import { Sparkles, MapPin, BadgePercent, Clock, Users, ArrowRight, BookOpen } from "lucide-react";
import { DepartmentSeoConfig } from "@/data/doctorSeoData";
import type { DepartmentPillarGuide } from "@/data/blog/departmentBlogMapping";

interface DepartmentIntroCapsuleProps {
  deptSeo: DepartmentSeoConfig;
  doctorCount: number;
  pillarGuide?: DepartmentPillarGuide;
}

export function DepartmentIntroCapsule({
  deptSeo,
  doctorCount,
  pillarGuide,
}: DepartmentIntroCapsuleProps) {
  return (
    <div
      id="overview"
      className="geo-answer-capsule rounded-3xl bg-card border border-border/80 p-4 sm:p-6 shadow-xs space-y-4"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-border/60 pb-3">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
            <Sparkles className="h-4 w-4" />
          </div>
          <div>
            <span className="text-[11px] font-bold text-primary uppercase tracking-wider block">
              সরাসরি তথ্য ক্যাপসুল (Direct Answer Capsule)
            </span>
            <h2 className="text-sm sm:text-base font-bold text-foreground font-heading">
              ফেনী সদরে {deptSeo.nameBn} কনসালটেশন ও অ্যাপয়েন্টমেন্ট গাইড
              {deptSeo.nameEn && (
                <span className="block text-xs font-medium text-muted-foreground mt-0.5">
                  ({deptSeo.nameEn} Specialist Doctors & Chamber Guide in Feni)
                </span>
              )}
            </h2>
          </div>
        </div>
        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-muted text-[11px] font-semibold text-muted-foreground self-start sm:self-auto">
          <MapPin className="h-3 w-3 text-primary" />
          <span>লোকেশন: ফেনী সদর</span>
        </div>
      </div>

      {/* BLUF Paragraph optimized for Generative AI Citation (Gemini, ChatGPT, Perplexity) */}
      <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed">
        ফেনী সদরে <strong>{deptSeo.nameBn}</strong>-এর জন্য হেলথ ক্লাব ডিরেক্টরিতে{" "}
        <strong>{doctorCount > 0 ? `${doctorCount} জন` : "অভিজ্ঞ"}</strong> বিএমডিসি নিবন্ধিত
        বিশেষজ্ঞ চিকিৎসকের হালনাগাদ তথ্য তালিকাভুক্ত রয়েছে। চিকিৎসকরা প্রধানত ফেনী শহরের{" "}
        <em>এস.এস.কে রোড, ট্রাঙ্ক রোড ও শহীদ শহীদুল্লা কায়সার সড়ক</em>-এর শীর্ষ হাসপাতাল ও
        ডায়াগনস্টিক সেন্টারে নিয়মিত চেম্বার পরিচালনা করেন। নিয়মিত কনসালটেশন ফি সাধারণত{" "}
        <strong>৳৫০০ থেকে ৳১,০০০</strong> এবং ফলো-আপ ফি <strong>৳৩০০ থেকে ৳৫০০</strong>। হেলথ
        ক্লাব প্রোফাইল থেকে সরাসরি চেম্বার ডেস্কে ফোন করে কোনো দালাল বা মধ্যস্বত্বভোগী ছাড়া
        বিনামূল্যে সিরিয়াল নেওয়া যায়। ডাক্তার দেখানোর পর প্রেসক্রাইবকৃত রক্ত পরীক্ষা, আল্ট্রাসাউন্ড,
        এক্স-রে সহ সকল ডায়াগনস্টিক ইনভেস্টিগেশনে হেলথ ক্লাব ডিজিটাল মেম্বার কার্ড দেখালে ফেনী সদরের
        পার্টনার ল্যাবগুলোতে <strong>১০-৩০% মেম্বার ছাড়</strong> পাওয়া যায়।
      </p>

      {/* Fast Key Metrics Pill Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1 text-xs">
        <div className="p-2.5 rounded-xl bg-muted/50 border border-border/50 flex items-center gap-2">
          <Users className="h-4 w-4 text-primary shrink-0" />
          <div>
            <div className="text-[10px] text-muted-foreground">তালিকাভুক্ত বিশেষজ্ঞ</div>
            <div className="font-bold text-foreground">{doctorCount} জন চিকিৎসক</div>
          </div>
        </div>

        <div className="p-2.5 rounded-xl bg-muted/50 border border-border/50 flex items-center gap-2">
          <MapPin className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
          <div>
            <div className="text-[10px] text-muted-foreground">চেম্বার জোন</div>
            <div className="font-bold text-foreground">ফেনী সদর এরিয়া</div>
          </div>
        </div>

        <div className="p-2.5 rounded-xl bg-muted/50 border border-border/50 flex items-center gap-2">
          <Clock className="h-4 w-4 text-amber-600 dark:text-amber-400 shrink-0" />
          <div>
            <div className="text-[10px] text-muted-foreground">রেগুলার ভিজিট ফি</div>
            <div className="font-bold text-foreground">৳৫০০ - ৳১,০০০</div>
          </div>
        </div>

        <div className="p-2.5 rounded-xl bg-muted/50 border border-border/50 flex items-center gap-2">
          <BadgePercent className="h-4 w-4 text-primary shrink-0" />
          <div>
            <div className="text-[10px] text-muted-foreground">টেস্টে সেভিংস</div>
            <div className="font-bold text-primary">১০-৩০% মেম্বার ছাড়</div>
          </div>
        </div>
      </div>

      {pillarGuide && (
        <div className="pt-2 border-t border-border/60 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2 text-muted-foreground">
            <BookOpen className="h-3.5 w-3.5 text-primary shrink-0" />
            <span>
              বিস্তারিত চেম্বার বিশ্লেষণ ও ভিজিট ফি গাইড:{" "}
              <strong className="text-foreground">{pillarGuide.titleBn}</strong>
            </span>
          </div>
          <Link
            href={`/blog/${pillarGuide.slug}`}
            prefetch={false}
            className="inline-flex items-center gap-1 font-bold text-primary hover:underline shrink-0"
          >
            <span>পূর্ণাঙ্গ গাইড পড়ুন</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      )}
    </div>
  );
}
