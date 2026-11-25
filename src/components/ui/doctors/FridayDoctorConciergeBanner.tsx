import { Sparkles } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/SocialBrandIcons";
import {
  generateFridayDoctorConciergeMessage,
  getWhatsAppUniversalUrl,
  openWhatsApp,
} from "@/lib/utils/whatsappHelper";

export function FridayDoctorConciergeBanner() {
  return (
    <div className="rounded-3xl border-2 border-emerald-500/30 bg-gradient-to-br from-emerald-500/10 via-card to-card p-4 sm:p-6 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
      <div className="space-y-1.5 flex-1">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 text-xs font-bold border border-emerald-500/30">
            <Sparkles className="h-3.5 w-3.5 text-primary" />
            <span>শুক্রবার স্পেশাল রোস্টার • ফেনী সদর</span>
          </span>
          <span className="text-[11px] font-bold text-amber-700 dark:text-amber-400 bg-amber-500/15 px-2.5 py-0.5 rounded-full border border-amber-500/30">
            ১০-৩০% মেম্বার ছাড়
          </span>
        </div>
        <h3 className="font-heading font-extrabold text-base sm:text-lg text-foreground">
          শুক্রবার ও ছুটির দিনে বিশেষজ্ঞ ডাক্তার সিরিয়াল সহায়তা
        </h3>
        <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
          ঢাকা ও চট্টগ্রামের ভিজিটিং প্রফেসর এবং স্থানীয় বিশেষজ্ঞদের শুক্রবারের সিরিয়াল ও ফেনী সদরের পার্টনার ল্যাবে টেস্টে ১০-৩০% মেম্বার ডিসকাউন্টের জন্য হেলথ ক্লাব কনসিয়ার্জে মেসেজ দিন।
        </p>
      </div>
      <a
        href={getWhatsAppUniversalUrl("01886763849", generateFridayDoctorConciergeMessage())}
        onClick={(e) => {
          e.preventDefault();
          openWhatsApp({
            phone: "01886763849",
            message: generateFridayDoctorConciergeMessage(),
          });
        }}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center gap-2 py-3 px-5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-heading font-bold text-xs sm:text-sm shadow-md shadow-emerald-600/20 transition-all shrink-0 w-full md:w-auto cursor-pointer"
      >
        <WhatsAppIcon className="h-4 w-4 shrink-0" />
        <span>শুক্রবারের সিরিয়ালে হোয়াটসঅ্যাপ সহায়তা</span>
      </a>
    </div>
  );
}
