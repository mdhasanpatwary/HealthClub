import Link from "next/link";
import { ShieldAlert } from "lucide-react";

export function MedicalDisclaimer({ locale = "bn" }: { locale?: "bn" | "en" }) {
  const isEn = locale === "en";
  return (
    <div className="rounded-2xl border border-border/80 bg-muted/30 p-4 sm:p-5 flex items-start gap-3.5 text-muted-foreground">
      <ShieldAlert className="h-5 w-5 text-primary shrink-0 mt-0.5" />
      <div className="space-y-1.5 text-xs leading-relaxed">
        <p className="font-bold text-foreground">
          {isEn ? "Medical & Health Information Disclaimer" : "মেডিকেল ও স্বাস্থ্য তথ্য বিষয়ক সতর্কবার্তা"}
        </p>
        <p>
          {isEn
            ? "All health tips and guides on Health Club are prepared based on international clinical guidelines and reviewed by the Health Club Editorial Team. This content is for public health awareness and does not replace a licensed physician's prescription or clinical diagnosis. For urgent or severe symptoms, consult a specialist doctor or visit the nearest hospital emergency department immediately."
            : "হেলথ ক্লাবের সকল স্বাস্থ্য টিপস ও গাইড নিবন্ধিত চিকিৎসকদের পরামর্শ ও আন্তর্জাতিক মেডিকেল গাইডলাইনের ভিত্তিতে প্রস্তুতকৃত। এই তথ্যগুলো স্বাস্থ্য সচেতনতা বৃদ্ধির উদ্দেশ্যে তৈরি এবং এটি চিকিৎসকের সরাসরি প্রেসক্রিপশন বা ক্লিনিক্যাল ডায়াগনোসিসের বিকল্প নয়। জরুরি বা জটিল শারীরিক সমস্যায় অবিলম্বে বিশেষজ্ঞ ডাক্তারের পরামর্শ নিন অথবা নিকটস্থ হাসপাতালের জরুরি বিভাগে যোগাযোগ করুন।"}
        </p>
        <p className="pt-0.5">
          <Link
            href={isEn ? "/en/editorial-policy" : "/editorial-policy"}
            prefetch={false}
            className="text-primary font-medium hover:underline inline-flex items-center gap-1"
          >
            <span>
              {isEn
                ? "Read our Editorial & Fact-Checking Policy"
                : "আমাদের এডিটোরিয়াল ও ফ্যাক্ট-চেকিং নীতিমালা পড়ুন"}
            </span>{" "}
            →
          </Link>
        </p>
      </div>
    </div>
  );
}

