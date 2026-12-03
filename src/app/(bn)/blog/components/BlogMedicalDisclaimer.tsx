import Link from "next/link";
import { ShieldCheck } from "lucide-react";

export function BlogMedicalDisclaimer({ locale = "bn" }: { locale?: "bn" | "en" }) {
  const isEn = locale === "en";
  return (
    <aside
      aria-label={isEn ? "Medical information disclaimer" : "মেডিকেল তথ্য নির্দেশিকা ও ডিসক্লেইমার"}
      className="rounded-2xl border border-primary/20 bg-primary/5 p-4 sm:p-5 flex items-start gap-3.5 text-xs text-muted-foreground"
    >
      <ShieldCheck className="h-5 w-5 text-primary shrink-0 mt-0.5" />
      <div className="space-y-1 leading-relaxed">
        <p className="font-bold text-foreground">
          {isEn
            ? "Medical Verification & Clinical Disclaimer"
            : "মেডিকেল তথ্য যাচাই ও ক্লিনিক্যাল ডিসক্লেইমার"}
        </p>
        <p>
          {isEn
            ? "The medical information in this guide is published for public health awareness in accordance with national clinical protocols and reviewed by the Health Club Editorial Team. It does not replace direct consultation or a prescription from a registered physician."
            : "এই স্বাস্থ্য গাইডের তথ্যসমূহ জাতীয় স্বাস্থ্য প্রটোকল ও BMDC নিবন্ধিত বিশেষজ্ঞ চিকিৎসকের পর্যালোচনায় সাধারণ মানুষের সচেতনতার জন্য প্রকাশিত। এটি কোনো অবস্থাতেই চিকিৎসকের সরাসরি পরামর্শ বা প্রেসক্রিপশনের বিকল্প নয়।"}
        </p>
        <p className="pt-0.5">
          <Link
            href={isEn ? "/en/editorial-policy" : "/editorial-policy"}
            prefetch={false}
            className="text-primary font-medium hover:underline inline-flex items-center gap-1"
          >
            <span>
              {isEn
                ? "Read our complete Editorial & Fact-Checking Policy"
                : "আমাদের সম্পূর্ণ এডিটোরিয়াল ও ফ্যাক্ট-চেকিং নীতিমালা পড়ুন"}
            </span>{" "}
            →
          </Link>
        </p>
      </div>
    </aside>
  );
}
