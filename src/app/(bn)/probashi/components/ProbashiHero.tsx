import { MessageCircle, ShieldCheck, HeartHandshake, MapPin, Sparkles, PhoneCall } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { getWhatsAppUniversalUrl } from "@/lib/whatsapp";
import { InlineLanguageLink } from "@/components/seo/InlineLanguageLink";

interface ProbashiHeroProps {
  hotline: string;
  locale?: "bn" | "en";
}

export function ProbashiHero({ hotline, locale = "bn" }: ProbashiHeroProps) {
  const isEn = locale === "en";
  const defaultWhatsAppMsg = isEn
    ? "Hello Health Club Probashi Desk, I am living abroad and want to coordinate specialist doctor serials and healthcare support for my family in Feni."
    : "আসসালামু আলাইকুম। আমি প্রবাস থেকে ফেনীতে আমার পরিবারের বিশেষজ্ঞ ডাক্তার সিরিয়াল ও স্বাস্থ্যসেবা সহায়তার জন্য যোগাযোগ করছি।";
  const whatsappUrl = getWhatsAppUniversalUrl(hotline, defaultWhatsAppMsg);

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-primary/10 via-background to-background pt-10 pb-12 sm:pt-16 sm:pb-20 border-b border-border/60">
      {/* Decorative ambient background */}
      <div className="absolute top-0 right-1/4 -z-10 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-20 left-10 -z-10 w-80 h-80 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-6">
          <div className="flex flex-wrap items-center justify-center gap-2 mb-3 sm:mb-4">
            {/* Country flag pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-card border border-primary/20 shadow-xs text-xs font-semibold text-foreground">
              <span className="flex items-center gap-1">
                <span>🇸🇦</span>
                <span>🇦🇪</span>
                <span>🇶🇦</span>
                <span>🇴🇲</span>
                <span>🇰🇼</span>
                <span>🇲🇾</span>
                <span>🇮🇹</span>
              </span>
              <span className="h-3 w-px bg-border" />
              <span className="text-primary font-bold">
                {isEn ? "Probashi Feni Special Care" : "প্রবাসী ফেনীবাসী স্পেশাল কেয়ার"}
              </span>
            </div>
            <InlineLanguageLink
              href={isEn ? "/probashi" : "/en/probashi"}
              targetLocale={isEn ? "bn" : "en"}
            />
          </div>

          {/* Main H1 */}
          <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-secondary dark:text-white tracking-tight leading-[1.15]">
            {isEn ? (
              <>
                You Are Abroad, Your Family&apos;s <br />
                <span className="text-primary bg-gradient-to-r from-primary to-emerald-600 bg-clip-text text-transparent">
                  Health Protected by Health Club
                </span>
              </>
            ) : (
              <>
                প্রবাসে আপনি, দেশে পরিবারের <br />
                <span className="text-primary bg-gradient-to-r from-primary to-emerald-600 bg-clip-text text-transparent">
                  স্বাস্থ্য সুরক্ষায় হেলথ ক্লাব
                </span>
              </>
            )}
          </h1>

          {/* BLUF Direct Answer Capsule for AEO/GEO */}
          <div className="bg-card/80 backdrop-blur-sm border border-border/80 rounded-2xl p-4 sm:p-5 text-left text-xs sm:text-sm text-foreground/90 leading-relaxed shadow-xs">
            <p className="font-semibold text-secondary dark:text-white mb-1 flex items-center gap-1.5">
              <Sparkles className="h-4 w-4 text-primary shrink-0" />
              <span>
                {isEn
                  ? "What is Probashi Health Care? (Quick Summary)"
                  : "প্রবাসী স্বাস্থ্য সেবা কী? (Quick Summary)"}
              </span>
            </p>
            <p className="text-muted-foreground">
              {isEn
                ? "From Saudi Arabia, UAE, or anywhere in the world, expatriates can arrange verified specialist doctor chamber serials in Feni Sadar, unlock 10-30% member discounts at contracted partner hospitals & diagnostics, and coordinate priority care for their parents, spouse, and children."
                : "সৌদি আরব, সংযুক্ত আরব আমিরাত বা বিশ্বের যেকোনো প্রান্ত থেকে প্রবাসী ভাইবোনদের পরিবারের (পিতা-মাতা, স্ত্রী, সন্তান) জন্য ফেনী সদরের নির্ভরযোগ্য বিশেষজ্ঞ ডাক্তারের চেম্বার সিরিয়াল বুকিং, পার্টনার হাসপাতাল ও ডায়াগনস্টিক্সে ১০-৩০% মেম্বার ডিসকাউন্ট এবং অগ্রাধিকারমূলক (Priority) চিকিৎসা সহায়তার সমন্বিত ফ্রন্টডেস্ক সেবা।"}
            </p>
          </div>

          {/* CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                buttonVariants({ size: "lg" }),
                "bg-emerald-600 hover:bg-emerald-700 text-white shadow-md hover:shadow-lg gap-2 text-sm sm:text-base font-bold px-6 py-6 rounded-2xl"
              )}
            >
              <MessageCircle className="h-5 w-5 fill-current" />
              <span>
                {isEn ? "Book Serial on WhatsApp" : "হোয়াটসঅ্যাপে সরাসরি সিরিয়াল নিন"}
              </span>
            </a>

            <a
              href="#probashi-form"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "border-primary/40 text-primary hover:bg-primary/5 gap-2 text-sm sm:text-base font-semibold px-6 py-6 rounded-2xl"
              )}
            >
              <HeartHandshake className="h-5 w-5" />
              <span>{isEn ? "Fill Concierge Form" : "সহায়তা ফর্ম পূরণ করুন"}</span>
            </a>
          </div>

          {/* Core Trust Pillars */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-6 border-t border-border/50 text-left">
            <div className="flex items-center gap-2 p-2 rounded-xl bg-muted/40">
              <ShieldCheck className="h-4 w-4 text-primary shrink-0" />
              <span className="text-[11px] sm:text-xs font-medium text-foreground">
                {isEn ? "Broker-Free Official Serial" : "দালালমুক্ত অফিসিয়াল সিরিয়াল"}
              </span>
            </div>
            <div className="flex items-center gap-2 p-2 rounded-xl bg-muted/40">
              <Sparkles className="h-4 w-4 text-emerald-600 shrink-0" />
              <span className="text-[11px] sm:text-xs font-medium text-foreground">
                {isEn ? "10-30% Member Discount (Feni Sadar)" : "১০-৩০% মেম্বার ছাড় (ফেনী সদর)"}
              </span>
            </div>
            <div className="flex items-center gap-2 p-2 rounded-xl bg-muted/40">
              <MapPin className="h-4 w-4 text-sky-600 shrink-0" />
              <span className="text-[11px] sm:text-xs font-medium text-foreground">
                {isEn ? "Priority Desk for Elderly" : "বয়োজ্যেষ্ঠদের অগ্রাধিকার ডেস্ক"}
              </span>
            </div>
            <div className="flex items-center gap-2 p-2 rounded-xl bg-muted/40">
              <PhoneCall className="h-4 w-4 text-rose-500 shrink-0" />
              <span className="text-[11px] sm:text-xs font-medium text-foreground">
                {isEn ? "24/7 Emergency Support" : "২৪/৭ ইমার্জেন্সি সাপোর্ট"}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
