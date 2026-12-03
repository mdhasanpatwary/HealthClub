import Link from "next/link";
import { BookOpen, ChevronDown, FileText } from "lucide-react";
import { BlogPostCardItem } from "@/types/blog";
import { toBanglaNums } from "@/lib/utils";

interface AllBlogsCrawlableIndexProps {
  posts: BlogPostCardItem[];
  locale?: "bn" | "en";
}

/**
 * Server-Rendered (RSC) All-Blogs Crawlable Directory Index.
 * Uses native HTML <details> accordion so that 100% of blog articles have direct <a> links
 * in the initial server DOM for Googlebot / Bingbot / AI crawlers (preventing Orphan Pages and
 * eliminating pagination crawl depth barriers), while keeping the page clean and compact for human mobile UX.
 */
export function AllBlogsCrawlableIndex({ posts, locale = "bn" }: AllBlogsCrawlableIndexProps) {
  const isEn = locale === "en";
  const sortedPosts = [...posts].sort((a, b) =>
    isEn
      ? (a.titleEn || a.titleBn || "").localeCompare(b.titleEn || b.titleBn || "", "en")
      : (a.titleBn || "").localeCompare(b.titleBn || "", "bn")
  );

  return (
    <section
      id="all-blogs-directory-index"
      aria-label={
        isEn
          ? "Alphabetical Index of All Healthcare & Medical Guides"
          : "সকল স্বাস্থ্য ও মেডিকেল ব্লগ আর্টিকেলের বর্ণানুক্রমিক সূচি"
      }
      className="pt-4"
    >
      <details className="group rounded-3xl border border-border/80 bg-card p-4 sm:p-5 shadow-2xs transition-all hover:border-primary/40 open:border-primary/40 open:shadow-xs">
        <summary className="flex items-center justify-between gap-3 cursor-pointer list-none select-none">
          <div className="flex items-center gap-3 min-w-0">
            <div className="h-10 w-10 rounded-2xl bg-primary/10 text-primary flex items-center justify-center shrink-0 group-open:bg-primary group-open:text-white transition-colors">
              <BookOpen className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <h2 className="font-heading text-sm sm:text-base font-bold text-secondary dark:text-white truncate">
                {isEn
                  ? "Complete Directory Index of All Healthcare Guides"
                  : "সকল স্বাস্থ্য গাইড ও হাসপাতাল আর্টিকেলের সম্পূর্ণ সূচি (All Blog Articles Index)"}
              </h2>
              <p className="text-[11px] sm:text-xs text-muted-foreground truncate">
                {isEn
                  ? `Direct links to all ${posts.length} published medical guides • Tap to expand`
                  : `মোট ${toBanglaNums(posts.length)}টি প্রকাশিত মেডিকেল গাইডের সরাসরি লিঙ্ক • বিস্তারিত দেখতে ট্যাপ করুন`}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <span className="hidden sm:inline-flex items-center gap-1 text-[11px] font-bold text-primary bg-primary/10 border border-primary/20 px-2.5 py-1 rounded-full">
              <FileText className="h-3 w-3" />
              <span>{isEn ? `${posts.length} Guides` : `${toBanglaNums(posts.length)}টি গাইড`}</span>
            </span>
            <div className="h-8 w-8 rounded-xl bg-muted/60 flex items-center justify-center text-muted-foreground group-hover:text-primary transition-colors">
              <ChevronDown className="h-4 w-4 transition-transform duration-300 group-open:rotate-180" />
            </div>
          </div>
        </summary>

        <div className="mt-4 pt-4 border-t border-border/60 space-y-4">
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            {isEn
              ? "Below is the complete alphabetical index of healthcare guides, hospital & diagnostic lab reviews, surgery cost directories, and clinical condition guides prepared by the Health Club Editorial Team."
              : "নিচে হেলথ ক্লাব এডিটোরিয়াল টিমের প্রস্তুতকৃত সকল স্বাস্থ্যসেবা নির্দেশিকা, হাসপাতাল ও ডায়াগনস্টিক ল্যাব রিভিউ, সার্জারি খরচ এবং সাধারণ রোগব্যাধি বিষয়ক আর্টিকেলের সম্পূর্ণ বর্ণানুক্রমিক তালিকা দেওয়া হলো। সরাসরি বিস্তারিত পড়তে যেকোনো টাইটেলে ক্লিক করুন।"}
          </p>

          {/* Crawlable Semantic Link Grid for 100% Internal Link Equity (Skipped by layout engine when closed via content-visibility) */}
          <nav
            aria-label={isEn ? "All published healthcare guide links" : "সকল প্রকাশিত স্বাস্থ্য আর্টিকেলের লিংক সূচি"}
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5 [content-visibility:auto] [contain-intrinsic-size:auto_600px]"
          >
            {sortedPosts.map((post) => {
              const label = isEn ? post.titleEn || post.titleBn : post.titleBn;
              return (
                <Link
                  key={post.slug}
                  href={isEn ? `/en/blog/${encodeURIComponent(post.slug)}` : `/blog/${encodeURIComponent(post.slug)}`}
                  prefetch={false}
                  className="px-3 py-2 rounded-xl bg-muted/30 hover:bg-muted/70 border border-border/60 hover:border-primary/40 text-xs font-semibold text-foreground hover:text-primary transition-colors truncate block"
                  title={label}
                >
                  {label}
                </Link>
              );
            })}
          </nav>
        </div>
      </details>
    </section>
  );
}
