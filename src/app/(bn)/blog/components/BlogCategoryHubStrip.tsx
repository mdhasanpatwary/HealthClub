import Link from "next/link";
import { FolderOpen } from "lucide-react";
import { BLOG_CATEGORY_HUBS } from "@/data/blog/blogCategories";
import { cn } from "@/lib/utils";

interface BlogCategoryHubStripProps {
  activeSlug?: string;
  locale?: "bn" | "en";
}

/**
 * Crawlable SSR navigation strip linking directly to all static clean `/blog/category/[slug]` hubs.
 * Uses `<Link prefetch={false}>` per Vercel Fast Origin Transfer rules.
 */
export function BlogCategoryHubStrip({ activeSlug = "all", locale = "bn" }: BlogCategoryHubStripProps) {
  const isEn = locale === "en";
  return (
    <nav
      aria-label={isEn ? "Healthcare Blog Category Hubs" : "স্বাস্থ্য ব্লগ ক্যাটাগরি হাব"}
      className="flex flex-wrap items-center gap-2"
    >
      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-muted-foreground mr-1">
        <FolderOpen className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
        <span>{isEn ? "Category Hubs:" : "ক্যাটাগরি হাব:"}</span>
      </span>

      <Link
        href={isEn ? "/en/blog" : "/blog"}
        prefetch={false}
        className={cn(
          "px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors",
          activeSlug === "all"
            ? "bg-primary text-primary-foreground border-primary"
            : "bg-card border-border/80 text-muted-foreground hover:text-foreground hover:border-primary/40"
        )}
      >
        {isEn ? "All Guides" : "সকল ব্লগ"}
      </Link>

      {BLOG_CATEGORY_HUBS.map((hub) => {
        const isActive = activeSlug === hub.hubSlug || activeSlug === hub.id;
        return (
          <Link
            key={hub.hubSlug}
            href={isEn ? `/en/blog/category/${hub.hubSlug}` : `/blog/category/${hub.hubSlug}`}
            prefetch={false}
            className={cn(
              "px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors",
              isActive
                ? "bg-primary text-primary-foreground border-primary"
                : "bg-card border-border/80 text-muted-foreground hover:text-foreground hover:border-primary/40"
            )}
          >
            {isEn ? hub.nameEn : hub.nameBn}
          </Link>
        );
      })}
    </nav>
  );
}
