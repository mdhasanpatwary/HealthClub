import Link from "next/link";
import { UserCheck, ChevronDown, ChevronRight, Stethoscope } from "lucide-react";
import { Doctor } from "@/services/db";
import { toBanglaNums } from "@/lib/utils";

interface AllDoctorsCrawlableIndexProps {
  doctors: Doctor[];
}

/**
 * Server-Rendered (RSC) All-Doctors Crawlable Directory Index.
 * Uses native HTML <details> accordion so that 100% of doctor links are present in
 * the initial server DOM for Googlebot / Ahrefs crawling (preventing Orphan Pages),
 * while keeping the page clean, compact, and fast for human mobile/desktop UX.
 */
export default function AllDoctorsCrawlableIndex({ doctors }: AllDoctorsCrawlableIndexProps) {
  // Sort doctors by name for clean, predictable directory indexing
  const sortedDoctors = [...doctors].sort((a, b) =>
    (a.name || "").localeCompare(b.name || "", "bn")
  );

  return (
    <section
      id="all-doctors-directory-index"
      aria-label="ফেনীর সকল বিশেষজ্ঞ ডাক্তারদের বর্ণানুক্রমিক সূচি"
      className="pt-2"
    >
      <details className="group rounded-3xl border border-border/80 bg-card p-4 sm:p-5 shadow-2xs transition-all hover:border-primary/40 open:border-primary/40 open:shadow-xs">
        <summary className="flex items-center justify-between gap-3 cursor-pointer list-none select-none">
          <div className="flex items-center gap-3 min-w-0">
            <div className="h-10 w-10 rounded-2xl bg-primary/10 text-primary flex items-center justify-center shrink-0 group-open:bg-primary group-open:text-white transition-colors">
              <UserCheck className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <h2 className="font-heading text-sm sm:text-base font-bold text-secondary dark:text-white truncate">
                ফেনীর সকল বিশেষজ্ঞ ডাক্তারদের বর্ণানুক্রমিক সূচি (A-Z Directory Index)
              </h2>
              <p className="text-[11px] sm:text-xs text-muted-foreground truncate">
                মোট {toBanglaNums(doctors.length)} জন চিকিৎসকের সরাসরি প্রোফাইল লিঙ্ক • বিস্তারিত দেখতে ট্যাপ করুন
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <span className="hidden sm:inline-flex items-center gap-1 text-[11px] font-bold text-primary bg-primary/10 border border-primary/20 px-2.5 py-1 rounded-full">
              <Stethoscope className="h-3 w-3" />
              <span>{toBanglaNums(doctors.length)} জন</span>
            </span>
            <div className="h-8 w-8 rounded-xl bg-muted/60 flex items-center justify-center text-muted-foreground group-hover:text-primary transition-colors">
              <ChevronDown className="h-4 w-4 transition-transform duration-300 group-open:rotate-180" />
            </div>
          </div>
        </summary>

        <div className="mt-4 pt-4 border-t border-border/60 space-y-4">
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            নিচের তালিকায় ফেনী সদরের সকল হাসপাতালের নিবন্ধিত বিশেষজ্ঞ চিকিৎসকদের বর্ণানুক্রমিক ডিরেক্টরি দেওয়া হলো। ডাক্তারের নাম বা স্পেশালিটিতে ক্লিক করে সরাসরি ভিজিট ফি, চেম্বার শিডিউল এবং সিরিয়াল নেওয়ার হটলাইন নাম্বার জেনে নিন।
          </p>

          {/* Crawlable Semantic Link Grid for 100% Internal Link Equity */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5">
            {sortedDoctors.map((doc) => {
              const slug = doc.slug || doc.id;
              const url = `/consultants/${encodeURIComponent(slug)}`;
              const specialty = doc.specialty ? doc.specialty.split(",")[0].trim() : "বিশেষজ্ঞ চিকিৎসক";
              const chamber = doc.chamberName ? doc.chamberName.split(",")[0].trim() : "ফেনী";

              return (
                <Link
                  key={doc.id}
                  href={url}
                  prefetch={false}
                  className="group/item p-2.5 rounded-xl bg-muted/30 hover:bg-muted/70 border border-border/60 hover:border-primary/40 transition-all shadow-2xs hover:shadow-xs flex items-center justify-between gap-2"
                >
                  <div className="min-w-0 flex-1">
                    <span className="font-semibold text-xs text-foreground group-hover/item:text-primary transition-colors block truncate">
                      {doc.name}
                    </span>
                    <span className="text-[11px] text-muted-foreground block truncate">
                      {specialty} • {chamber}
                    </span>
                  </div>
                  <ChevronRight className="h-3.5 w-3.5 text-muted-foreground/60 group-hover/item:text-primary shrink-0 transition-transform group-hover/item:translate-x-0.5" />
                </Link>
              );
            })}
          </div>
        </div>
      </details>
    </section>
  );
}
