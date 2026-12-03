import Link from "next/link";
import Image from "next/image";
import { BlogPost } from "@/types/blog";
import { Badge } from "@/components/ui/badge";
import { ShieldCheck, Calendar, Clock, Sparkles, CheckCircle2 } from "lucide-react";
import { BlogShareBar } from "./BlogShareBar";
import { formatArticleDate, getArticleIsoDate } from "@/lib/dateUtils";
import { resolveBlogCoverAlt } from "@/lib/seo/bilingualProfileHelper";

interface BlogArticleHeaderProps {
  post: BlogPost;
  pageUrl: string;
  hideEnglishExcerpt?: boolean;
  locale?: "bn" | "en";
}

export function BlogArticleHeader({
  post,
  pageUrl,
  hideEnglishExcerpt = false,
  locale = "bn",
}: BlogArticleHeaderProps) {
  const isEn = locale === "en";
  const title = isEn ? post.titleEn || post.titleBn : post.titleBn;
  const highlights = isEn
    ? post.keyHighlightsEn && post.keyHighlightsEn.length > 0
      ? post.keyHighlightsEn
      : post.keyHighlightsBn
    : post.keyHighlightsBn;
  const categoryLabel = isEn
    ? post.categoryNameEn || post.categoryNameBn
    : post.categoryNameBn;
  const editorialPolicyHref = isEn ? "/en/editorial-policy" : "/editorial-policy";
  const authorLabel = isEn
    ? post.author?.nameEn || "Health Club Editorial Team"
    : post.author.nameBn;
  const readTimeLabel = isEn ? post.readTimeEn || "6 min read" : post.readTimeBn;
  const displayDate = isEn
    ? getArticleIsoDate(post.modifiedDate || post.publishedDate).slice(0, 10)
    : formatArticleDate(post.publishedDate);

  return (
    <header className="space-y-6 w-full">
      <div className="flex flex-wrap items-center gap-2">
        <Badge className="bg-primary text-primary-foreground font-semibold">
          {categoryLabel}
        </Badge>
        <Badge variant="outline" className="text-xs border-border/80">
          {isEn ? "Verified Guide 2026" : "তথ্যবহুল পর্যালোচনা ২০২৬"}
        </Badge>
        <Link
          href={editorialPolicyHref}
          prefetch={false}
          className="hover:opacity-85 transition-opacity"
          title={
            isEn
              ? "Read Health Club Editorial & Fact-Checking Policy"
              : "হেলথ ক্লাব এডিটোরিয়াল ও ফ্যাক্ট-চেকিং নীতিমালা পড়ুন"
          }
        >
          <Badge variant="outline" className="text-xs border-primary/30 text-primary bg-primary/5 flex items-center gap-1 cursor-pointer">
            <CheckCircle2 className="h-3 w-3" />
            <span>
              {isEn ? "Verified by Clinical Research Team" : "ক্লিনিক্যাল রিসার্চ টিম কর্তৃক যাচাইকৃত"}
            </span>
          </Badge>
        </Link>
      </div>

      <h1 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight text-foreground leading-[1.2]">
        {title}
        {!isEn && post.titleEn && (
          <span className="block text-base sm:text-lg md:text-xl font-normal text-muted-foreground mt-2">
            {post.titleEn}
          </span>
        )}
      </h1>

      {/* Meta Bar + Social Share */}
      <div className="flex flex-wrap items-center justify-between gap-3 py-2.5 border-y border-border/60 text-xs sm:text-sm">
        <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-muted-foreground">
          <span className="flex items-center gap-1.5 font-medium text-foreground">
            <ShieldCheck className="h-4 w-4 text-primary" />
            <Link
              href={editorialPolicyHref}
              prefetch={false}
              className="hover:text-primary hover:underline transition-colors"
              title={
                isEn
                  ? "Editorial Team & Fact-Checking Policy"
                  : "এডিটোরিয়াল টিম ও ফ্যাক্ট-চেকিং নীতিমালা"
              }
            >
              {authorLabel}
            </Link>
          </span>
          <span>•</span>
          <time
            dateTime={getArticleIsoDate(post.publishedDate)}
            className="flex items-center gap-1.5"
          >
            <Calendar className="h-4 w-4" />
            {displayDate}
          </time>
          <span>•</span>
          <span className="flex items-center gap-1.5">
            <Clock className="h-4 w-4" />
            {readTimeLabel}
          </span>
        </div>

        <BlogShareBar url={pageUrl} title={title} />
      </div>

      {/* Featured Hero Cover Image — LCP Optimized */}
      {post.coverImage && (
        <div className="relative aspect-16/9 w-full overflow-hidden rounded-2xl sm:rounded-3xl border border-border/80 bg-muted shadow-xs">
          <Image
            src={post.coverImage}
            alt={resolveBlogCoverAlt(post, locale)}
            fill
            priority
            loading="eager"
            fetchPriority="high"
            decoding="sync"
            quality={65}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 768px, 896px"
            className="object-cover"
          />
        </div>
      )}

      {/* Lead Excerpt */}
      <div className="space-y-1.5">
        <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
          {isEn ? post.excerptEn || post.excerptBn : post.excerptBn}
        </p>
        {!isEn && !hideEnglishExcerpt && post.excerptEn && post.excerptEn.trim() !== post.excerptBn?.trim() && (
          <p className="text-xs sm:text-sm text-muted-foreground/85 leading-relaxed">
            {post.excerptEn}
          </p>
        )}
      </div>


      {/* Key Highlights Box */}
      {highlights && highlights.length > 0 && (
        <div id="key-highlights" className="rounded-2xl border border-primary/20 bg-primary/5 p-5 sm:p-6 space-y-3">
          <h2 className="font-heading text-sm font-bold uppercase tracking-wider text-primary flex items-center gap-2">
            <Sparkles className="h-4 w-4" />
            <span>{isEn ? "Key Highlights" : "এই লেখার মূল বিষয়সমূহ"}</span>
          </h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm text-foreground/90">
            {highlights.map((hl, idx) => {
              const text =
                typeof hl === "string"
                  ? hl
                  : hl.titleBn && hl.descriptionBn
                  ? `${hl.titleBn}: ${hl.descriptionBn}`
                  : hl.titleBn || hl.descriptionBn || "";
              return (
                <li key={idx} className="flex items-start gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary shrink-0 mt-2" />
                  <span className="leading-snug">{text}</span>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </header>
  );
}
