import Link from "next/link";
import { Globe2, MessageCircle, ArrowRight, ShieldCheck, BadgePercent, Users } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { getWhatsAppUniversalUrl } from "@/lib/whatsapp";

interface LandingProbashiSpotlightProps {
  hotline?: string;
  locale?: "bn" | "en";
}

export function LandingProbashiSpotlight({
  hotline = "01886763849",
  locale = "bn",
}: LandingProbashiSpotlightProps) {
  const isEn = locale === "en";
  const defaultMsg = isEn
    ? "Assalamu Alaikum. I am contacting from abroad to arrange a doctor serial and partner discount for my family in Feni through Health Club."
    : "আসসালামু আলাইকুম। আমি প্রবাস থেকে পরিবারের চিকিৎসার জন্য হেলথ ক্লাবের ডাক্তার সিরিয়াল ও পার্টনার ছাড়ের সেবা নিতে চাচ্ছি।";
  const whatsappUrl = getWhatsAppUniversalUrl(hotline, defaultMsg);

  return (
    <section className="content-auto py-12 sm:py-20 bg-gradient-to-b from-sky-500/5 via-background to-background border-y border-sky-500/20 relative overflow-hidden">
      {/* Decorative ambient elements */}
      <div className="absolute top-0 right-10 w-72 h-72 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-72 h-72 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div className="space-y-3 text-center md:text-left max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-700 dark:text-sky-300 text-xs font-bold mb-2 sm:mb-2.5">
              <Globe2 className="h-3.5 w-3.5" />
              <span>
                {isEn
                  ? "Expatriate Family Special Care (Probashi Care Desk)"
                  : "প্রবাসী পরিবার স্পেশাল কেয়ার (Probashi Care Desk)"}
              </span>
            </div>
            <h2 className="font-heading text-2xl sm:text-4xl font-extrabold text-secondary dark:text-white leading-tight">
              {isEn ? (
                <>
                  Living Abroad? Care for Your Family&apos;s{" "}
                  <br className="hidden sm:inline" />
                  <span className="text-sky-600 dark:text-sky-400">Healthcare with Health Club</span>
                </>
              ) : (
                <>
                  প্রবাসে আপনি, দেশে পরিবারের <br className="hidden sm:inline" />
                  <span className="text-sky-600 dark:text-sky-400">চিকিৎসা সেবায় হেলথ ক্লাব</span>
                </>
              )}
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              {isEn
                ? "From Saudi Arabia, UAE, Qatar, or anywhere worldwide, arrange specialist doctor serials in Feni Sadar, 10-30% partner lab discounts, and priority care for your parents and family."
                : "সৌদি আরব, আমিরাত, কাতার বা বিশ্বের যেকোনো প্রান্ত থেকে আপনার পিতা-মাতা ও পরিবারের জন্য ফেনী সদরের বিশেষজ্ঞ ডাক্তার সিরিয়াল, পার্টনার ল্যাব টেস্টে ১০-৩০% মেম্বার ছাড় এবং অগ্রাধিকার সেবা নিশ্চিত করুন।"}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center md:justify-end gap-3 shrink-0">
            <Link
              href={isEn ? "/en/probashi" : "/probashi"}
              prefetch={false}
              className={cn(
                buttonVariants({ size: "lg" }),
                "bg-sky-600 hover:bg-sky-700 text-white font-bold px-6 rounded-2xl shadow-xs"
              )}
            >
              <span>{isEn ? "Explore Probashi Desk" : "প্রবাসী ডেস্ক দেখুন"}</span>
              <ArrowRight className="h-4 w-4 ml-1.5" />
            </Link>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "border-emerald-600/40 text-emerald-700 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-950/30 font-bold px-5 rounded-2xl"
              )}
            >
              <MessageCircle className="h-4 w-4 mr-1.5 fill-current" />
              <span>{isEn ? "Book via WhatsApp" : "হোয়াটসঅ্যাপে সিরিয়াল"}</span>
            </a>
          </div>
        </div>

        {/* 3 Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="rounded-3xl border border-border/80 bg-card p-6 space-y-3 shadow-xs hover:border-sky-500/40 transition-colors">
            <div className="h-10 w-10 rounded-2xl bg-sky-500/10 border border-sky-500/20 text-sky-600 flex items-center justify-center">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <h3 className="font-heading text-lg font-bold text-secondary dark:text-white">
              {isEn ? "Broker-Free Official Serials" : "দালালমুক্ত অফিসিয়াল সিরিয়াল"}
            </h3>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              {isEn
                ? "Send patient details from abroad and our team coordinates directly with Feni Sadar specialist chambers to confirm an official serial token."
                : "প্রবাস থেকে তথ্য পাঠালে আমাদের টিম ফেনী সদরের সঠিক বিশেষজ্ঞ ডাক্তারের চেম্বারে যোগাযোগ করে কনফার্ম সিরিয়াল টোকেন সংগ্রহ করে দেয়।"}
            </p>
          </div>

          <div className="rounded-3xl border border-border/80 bg-card p-6 space-y-3 shadow-xs hover:border-emerald-500/40 transition-colors">
            <div className="h-10 w-10 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 flex items-center justify-center">
              <BadgePercent className="h-5 w-5" />
            </div>
            <h3 className="font-heading text-lg font-bold text-secondary dark:text-white">
              {isEn ? "10-30% Member Discount (Feni Sadar)" : "১০-৩০% মেম্বার ছাড় (ফেনী সদর)"}
            </h3>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              {isEn
                ? "Expatriate families receive direct 10-30% member discounts on diagnostic tests and hospital bills at contracted Feni Sadar partner facilities."
                : "চুক্তিবদ্ধ পার্টনার ডায়াগনস্টিক ল্যাব ও হাসপাতালে সব ধরনের টেস্টে সরাসরি ১০-৩০% মেম্বার ছাড়ের সুবিধা পায় প্রবাসী পরিবার।"}
            </p>
          </div>

          <div className="rounded-3xl border border-border/80 bg-card p-6 space-y-3 shadow-xs hover:border-amber-500/40 transition-colors">
            <div className="h-10 w-10 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-600 flex items-center justify-center">
              <Users className="h-5 w-5" />
            </div>
            <h3 className="font-heading text-lg font-bold text-secondary dark:text-white">
              {isEn ? "Priority Care & Updates" : "অগ্রাধিকার কেয়ার ও আপডেট"}
            </h3>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              {isEn
                ? "Prevent elderly parents from facing hospital hassles alone, with prescription and lab report updates shared directly with you abroad."
                : "বয়স্ক পিতা-মাতা যাতে হাসপাতালে একা গিয়ে হয়রানির শিকার না হন এবং ডাক্তার দেখানো শেষে ব্যবস্থাপত্র ও টেস্ট রিপোর্ট প্রবাসে জানানো হয়।"}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
