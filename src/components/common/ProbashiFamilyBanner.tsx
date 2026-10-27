import Link from "next/link";
import { Globe2, MessageCircle, Phone, ShieldCheck, Users, Sparkles } from "lucide-react";
import { getWhatsAppUniversalUrl } from "@/lib/whatsapp";

interface ProbashiFamilyBannerProps {
  className?: string;
  sourceArticle?: string;
}

export function ProbashiFamilyBanner({ className = "", sourceArticle }: ProbashiFamilyBannerProps) {
  const hotline = process.env.NEXT_PUBLIC_WHATSAPP_PHONE || "01886763849";
  const defaultMessage = sourceArticle
    ? `আসসালামু আলাইকুম। আমি প্রবাস থেকে ফেনীতে পরিবারের চিকিৎসার জন্য হেলথ ক্লাবের ডাক্তার সিরিয়াল ও সহায়তা চাচ্ছি (${sourceArticle})।`
    : "আসসালামু আলাইকুম। আমি প্রবাস থেকে ফেনীতে পরিবারের চিকিৎসার জন্য হেলথ ক্লাবের ডাক্তার সিরিয়াল ও সহায়তা চাচ্ছি।";

  const whatsappUrl = getWhatsAppUniversalUrl(hotline, defaultMessage);

  return (
    <aside
      aria-label="প্রবাসী ভাইদের জন্য দেশে পরিবারের স্বাস্থ্যসেবা সহায়তা"
      className={`rounded-3xl border border-sky-500/30 bg-gradient-to-br from-sky-500/10 via-background to-teal-500/5 p-6 sm:p-8 shadow-sm relative overflow-hidden space-y-5 ${className}`}
    >
      {/* Background Decorative Glow */}
      <div className="absolute -top-12 -right-12 w-40 h-40 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border/50 pb-4">
        <div className="flex items-center gap-3">
          <div className="h-11 w-11 rounded-2xl bg-sky-600 text-white flex items-center justify-center shrink-0 shadow-sm">
            <Globe2 className="h-6 w-6" />
          </div>
          <div className="space-y-0.5">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400">
                প্রবাসী হেলথ কনসিয়ার্জ
              </span>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-sky-500/10 text-sky-600 dark:text-sky-400 border border-sky-500/20">
                <Sparkles className="h-2.5 w-2.5" /> ফ্রি হেল্পডেস্ক
              </span>
            </div>
            <h3 className="font-heading text-lg sm:text-xl font-bold text-foreground">
              প্রবাস থেকে দেশে পরিবারের বিশেষজ্ঞ ডাক্তার ও চিকিৎসা সহায়তা
            </h3>
          </div>
        </div>

        {/* Expatriate Community Flags */}
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-card border border-border/70 text-xs text-muted-foreground self-start sm:self-auto shrink-0">
          <span title="Saudi Arabia">🇸🇦</span>
          <span title="UAE">🇦🇪</span>
          <span title="Oman">🇴🇲</span>
          <span title="Qatar">🇶🇦</span>
          <span title="Kuwait">🇰🇼</span>
          <span className="font-semibold text-foreground text-[11px] ml-1">প্রবাসী ফেনীবাসী</span>
        </div>
      </div>

      <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
        সৌদি আরব, সংযুক্ত আরব আমিরাত, ওমান বা মধ্যপ্রাচ্য থেকে সরাসরি আপনার পিতা-মাতা, স্ত্রী বা সন্তানের জন্য ফেনীর অভিজ্ঞ বিশেষজ্ঞ ডাক্তারের চেম্বার সিরিয়াল এবং পার্টনার ডায়াগনস্টিক্সে ১০-৩০% মেম্বার ছাড়ের সুবিধা গ্রহণ করুন। আমাদের প্রতিনিধি দল প্রবাসীদের পরিবারের স্বাস্থ্যসেবা সমন্বয়ে সার্বক্ষণিক প্রস্তুত।
      </p>

      {/* Expatriate Support Highlights */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="rounded-2xl border border-border/60 bg-card/70 p-3 flex items-start gap-2.5">
          <MessageCircle className="h-4 w-4 text-sky-600 shrink-0 mt-0.5" />
          <div className="space-y-0.5">
            <span className="text-xs font-bold text-foreground block">
              সরাসরি হোয়াটসঅ্যাপ হটলাইন
            </span>
            <p className="text-[11px] text-muted-foreground leading-snug">
              প্রবাস থেকে যেকোনো সময় সরাসরি হোয়াটসঅ্যাপে মেসেজ পাঠিয়ে পরামর্শ নিন।
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-border/60 bg-card/70 p-3 flex items-start gap-2.5">
          <Users className="h-4 w-4 text-sky-600 shrink-0 mt-0.5" />
          <div className="space-y-0.5">
            <span className="text-xs font-bold text-foreground block">
              পরিবারের জন্য ১০-৩০% ছাড়
            </span>
            <p className="text-[11px] text-muted-foreground leading-snug">
              ফেনী সদরের পার্টনার প্রতিষ্ঠানে পরিবারের যেকোনো টেস্টে ১০-৩০% বিশেষ ছাড়।
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-border/60 bg-card/70 p-3 flex items-start gap-2.5">
          <ShieldCheck className="h-4 w-4 text-sky-600 shrink-0 mt-0.5" />
          <div className="space-y-0.5">
            <span className="text-xs font-bold text-foreground block">
              সঠিক চেম্বার ও সময়সূচি
            </span>
            <p className="text-[11px] text-muted-foreground leading-snug">
              সরকারি সদর হাসপাতাল ও প্রাইভেট চেম্বারের নির্ভুল সময়সূচি জেনে যান।
            </p>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <div className="flex flex-wrap items-center gap-3">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold shadow-xs transition-colors"
          >
            <MessageCircle className="h-4 w-4" />
            <span>হোয়াটসঅ্যাপে হেল্প নিন</span>
          </a>

          <Link
            href="/register?plan=free&source=probashi"
            prefetch={false}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-border/80 bg-card hover:bg-muted text-xs sm:text-sm font-semibold text-foreground transition-all"
          >
            <Users className="h-4 w-4 text-primary" />
            <span>পরিবারের জন্য ফ্রি কার্ড নিন (৳০)</span>
          </Link>
        </div>

        <a
          href={`tel:${hotline.replace(/[^0-9]/g, "")}`}
          className="text-xs font-semibold text-muted-foreground hover:text-foreground inline-flex items-center gap-1.5"
        >
          <Phone className="h-3.5 w-3.5 text-sky-600" />
          <span>হটলাইন: {hotline}</span>
        </a>
      </div>
    </aside>
  );
}
