"use client";

import { Share2 } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import { toast } from "sonner";
import { SITE_URL } from "@/lib/siteConfig";

interface ProtocolShareButtonProps {
  slug: string;
  titleBn: string;
  titleEn: string;
  blufAnswerBn: string;
  firstRedFlag?: string;
}

export function ProtocolShareButton({
  slug,
  titleBn,
  titleEn,
  blufAnswerBn,
  firstRedFlag,
}: ProtocolShareButtonProps) {
  const handleShare = async () => {
    const protocolUrl = `${SITE_URL}/emergency/first-aid/${slug}`;
    const shareText = `জরুরি ফার্স্ট এইড গাইড: ${titleBn} (${titleEn})\n\n💡 তাৎক্ষণিক করণীয়:\n${blufAnswerBn}${firstRedFlag ? `\n\n🚨 রেড-ফ্ল্যাগ লক্ষণ: ${firstRedFlag}` : ""
      }\n\nসম্পূর্ণ নির্দেশিকা দেখুন:\n${protocolUrl}`;

    trackEvent("emergency_share", {
      service_type: "first_aid_protocol",
      target_slug: slug,
      target_title: titleEn,
    });

    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({
          title: `জরুরি ফার্স্ট এইড: ${titleBn} - হেলথ ক্লাব ফেনী`,
          text: shareText,
          url: protocolUrl,
        });
        toast.success("ফার্স্ট এইড প্রটোকল সফলভাবে শেয়ার করা হয়েছে");
        return;
      } catch (err) {
        if ((err as Error).name === "AbortError") return;
      }
    }

    const waShareUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(shareText)}`;
    window.open(waShareUrl, "_blank", "noopener,noreferrer");
    toast.success("হোয়াটসঅ্যাপে শেয়ারের জন্য খোলা হচ্ছে...");
  };

  return (
    <button
      type="button"
      onClick={handleShare}
      className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-border/80 bg-background hover:bg-muted text-foreground text-xs font-bold transition-all shadow-2xs active:scale-95 cursor-pointer"
      title="ফার্স্ট এইড প্রটোকল হোয়াটসঅ্যাপ বা সোশ্যাল মিডিয়ায় শেয়ার করুন"
    >
      <Share2 className="h-3.5 w-3.5 text-primary" />
      <span>শেয়ার করুন</span>
    </button>
  );
}

