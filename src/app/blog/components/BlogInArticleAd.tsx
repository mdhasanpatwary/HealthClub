import AdSenseUnit from "@/components/ads/AdSenseUnit";

interface BlogInArticleAdProps {
  slot: "slot-1" | "slot-2";
  className?: string;
}

/**
 * High-viewability in-article AdSense slot for long-form medical blog guides.
 * Injected after 2nd and 5th H2 headings where 90%+ of mobile reading time occurs.
 * Configured with the official Google AdSense Horizontal Wide Ads slot (1832835614).
 */
export function BlogInArticleAd({ slot, className = "" }: BlogInArticleAdProps) {
  const slotId =
    slot === "slot-1"
      ? process.env.NEXT_PUBLIC_ADSENSE_IN_ARTICLE_SLOT_1 ||
        process.env.NEXT_PUBLIC_ADSENSE_HORIZONTAL_SLOT_ID ||
        "1832835614"
      : process.env.NEXT_PUBLIC_ADSENSE_IN_ARTICLE_SLOT_2 ||
        process.env.NEXT_PUBLIC_ADSENSE_HORIZONTAL_SLOT_ID ||
        "1832835614";

  return (
    <div
      className={`blog-in-article-ad my-8 sm:my-10 px-2 py-1 rounded-2xl bg-muted/20 border border-border/40 min-h-[260px] sm:min-h-[290px] flex items-center justify-center ${className}`}
      data-ad-placement={slot}
    >
      <AdSenseUnit
        slotId={slotId}
        format="auto"
        responsive={true}
        className="my-1"
      />
    </div>
  );
}
