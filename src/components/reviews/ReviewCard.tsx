import { Star, ShieldCheck, User } from "lucide-react";
import { Review } from "@/services/db";
import { toBanglaNums } from "@/lib/utils";

interface ReviewCardProps {
  review: Review;
}

const REVIEW_DATE_FORMATTER = new Intl.DateTimeFormat("bn-BD", {
  year: "numeric",
  month: "short",
  day: "numeric",
});

function formatReviewDate(dateStr: string): string {
  try {
    const date = new Date(dateStr);
    if (isNaN(date.getTime())) return dateStr;
    return REVIEW_DATE_FORMATTER.format(date);
  } catch {
    return dateStr;
  }
}

export function ReviewCard({ review }: ReviewCardProps) {
  const memberName = review.member?.name || "সদস্য";
  const memberTier = review.member?.tier;

  return (
    <div className="p-4 sm:p-5 rounded-2xl border border-border/70 bg-card hover:border-primary/30 transition-all duration-200 shadow-2xs space-y-3">
      {/* Header: Member Info & Rating */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          {/* Member Avatar */}
          <div className="h-10 w-10 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-primary font-bold text-sm shrink-0">
            {review.member?.name ? (
              review.member.name.charAt(0).toUpperCase()
            ) : (
              <User className="h-5 w-5 text-primary" />
            )}
          </div>

          {/* Member Name & Badges */}
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-sm font-bold text-foreground truncate font-heading">
                {memberName}
              </span>
              {(memberTier === "founding" || memberTier === "free") && (
                <span className="px-1.5 py-0.5 rounded-md text-[10px] font-bold bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                  ফ্রি মেম্বার
                </span>
              )}
              {memberTier === "premium" && (
                <span className="px-1.5 py-0.5 rounded-md text-[10px] font-bold bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20">
                  প্রিমিয়াম
                </span>
              )}
            </div>

            <div className="flex items-center gap-2 text-xs text-muted-foreground mt-0.5">
              <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
                <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
                <span>ভেরিফাইড সেবাগ্রহীতা</span>
              </span>
              <span>•</span>
              <span className="text-[11px] text-muted-foreground/80 font-mono">
                {formatReviewDate(review.createdAt)}
              </span>
            </div>
          </div>
        </div>

        {/* Star Rating Badge */}
        <div className="flex items-center gap-0.5 bg-amber-500/10 dark:bg-amber-500/15 border border-amber-500/25 px-2 py-1 rounded-xl shrink-0">
          <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-500" />
          <span className="text-xs font-black text-amber-600 dark:text-amber-400 font-heading">
            {toBanglaNums(review.rating)}
          </span>
        </div>
      </div>

      {/* Comment Body */}
      {review.comment && (
        <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed pl-0.5 whitespace-pre-line">
          {review.comment}
        </p>
      )}
    </div>
  );
}
