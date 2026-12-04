import { ShieldCheck, AlertCircle, Droplets, UtensilsCrossed, CalendarOff } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export function MedicineSafeUsageRules({ locale = "bn" }: { locale?: "bn" | "en" }) {
  const isEn = locale === "en";
  const rules = isEn
    ? [
        {
          icon: UtensilsCrossed,
          title: "Empty Stomach vs. Full Stomach Science",
          desc: "Gastric PPIs (Omeprazole/Esomeprazole) must be taken 30 minutes before breakfast and Bilastine on an empty stomach. In contrast, painkillers and Metformin should be taken after food to protect the stomach lining.",
          badge: "Timing Matters",
          badgeColor: "bg-blue-500/10 text-blue-700 dark:text-blue-400 border-blue-500/20",
        },
        {
          icon: Droplets,
          title: "Take Medicines Only with Plain Water",
          desc: "Never swallow tablets with tea, coffee, milk, or citrus juices. Fruit juices can reduce absorption of allergy meds (Fexofenadine/Bilastine) and milk blocks antibiotics (Ciprofloxacin) by 70–90%.",
          badge: "Drink Caution",
          badgeColor: "bg-teal-500/10 text-teal-700 dark:text-teal-400 border-teal-500/20",
        },
        {
          icon: AlertCircle,
          title: "Complete the Full Antibiotic Course",
          desc: "Even if fever or pain subsides after 2 days, never stop a prescribed 3, 5, or 7-day antibiotic course early. Stopping early breeds drug-resistant superbugs.",
          badge: "Stop Resistance",
          badgeColor: "bg-red-500/10 text-red-700 dark:text-red-400 border-red-500/20",
        },
        {
          icon: CalendarOff,
          title: "Expiry & Moisture Degradation Risks",
          desc: "Tablets degrade rapidly once exposed to humidity. Reconstituted ORS must be discarded after 12 hours, and antibiotic suspensions after 5–7 days.",
          badge: "Expiry & Storage",
          badgeColor: "bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/20",
        },
      ]
    : [
        {
          icon: UtensilsCrossed,
          title: "খালি পেট বনাম ভরা পেটের বিজ্ঞান",
          desc: "গ্যাস্ট্রিকের পিপিআই (সেক্লো) নাস্তার ৩০ মিনিট আগে এবং বিলাস্টিন খালি পেটে খাওয়া বাধ্যতামূলক। অন্যদিকে ব্যথানাশক (প্যারাসিটামল) ও মেটফরমিন সবসময় ভরা পেটে খাওয়া উচিত যাতে পাকস্থলীর মিউকোসা সুরক্ষিত থাকে।",
          badge: "সময়জ্ঞান জরুরি",
          badgeColor: "bg-blue-500/10 text-blue-700 dark:text-blue-400 border-blue-500/20",
        },
        {
          icon: Droplets,
          title: "শুধু বিশুদ্ধ সাধারণ পানি দিয়ে ওষুধ সেবন",
          desc: "কখনোই চা, কফি, দুধ, লেবুর শরবত বা কমলার জুস দিয়ে ওষুধ গিলবেন না। ফলের জুস অ্যালার্জির ওষুধ (ফেক্সো/বিলাস্টিন) এবং দুধ অ্যান্টিবায়োটিকের (সিপ্রোসিন) শোষণ প্রায় ৭০-৯০% পর্যন্ত নষ্ট করে দেয়।",
          badge: "পানীয় সতর্কতা",
          badgeColor: "bg-teal-500/10 text-teal-700 dark:text-teal-400 border-teal-500/20",
        },
        {
          icon: AlertCircle,
          title: "অ্যান্টিবায়োটিকের পূর্ণ কোর্স সমাপ্ত করা",
          desc: "২ দিন ওষুধ খেয়ে জ্বর বা ব্যথা কমে গেলেও ডাক্তারের নির্দেশিত পূর্ণ ৩, ৫ বা ৭ দিনের কোর্স কখনোই অসম্পূর্ণ রাখা যাবে না। কোর্স অসম্পূর্ণ রাখলে ব্যাকটেরিয়া ওষুধ প্রতিরোধী (Superbug) হয়ে ভবিষ্যতে মহাবিপদ ডেকে আনে।",
          badge: "রেজিস্ট্যান্স রোধ",
          badgeColor: "bg-red-500/10 text-red-700 dark:text-red-400 border-red-500/20",
        },
        {
          icon: CalendarOff,
          title: "মেয়াদোত্তীর্ণ ও আর্দ্রতায় নষ্ট ওষুধের ঝুঁকি",
          desc: "স্ট্রিপ কাটার পর ট্যাবলেট বা ক্যাপসুল আর্দ্রতা পেলে দ্রুত নষ্ট হয়ে যায়। বিশেষ করে খাবার স্যালাইন বা অ্যান্টিবায়োটিক সাসপেনশন প্রস্তুত করার নির্ধারিত সময় (স্যালাইন ১২ ঘণ্টা, সিরাপ ৫-৭ দিন) পর ফেলে দিতে হবে।",
          badge: "মেয়াদ ও সংরক্ষণ",
          badgeColor: "bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/20",
        },
      ];

  return (
    <section className="space-y-4 my-8">
      <div className="space-y-1">
        <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary uppercase">
          <ShieldCheck className="h-4 w-4" />
          <span>{isEn ? "Medical Guidelines" : "মেডিকেল গাইডলাইনস"}</span>
        </div>
        <h2 className="font-heading text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100">
          {isEn
            ? "4 Golden Rules of Safe Medication"
            : "ওষুধ সেবনের ৪টি জীবনরক্ষাকারী সুবর্ণ নিয়ম (Golden Rules of Safe Medication)"}
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          {isEn
            ? "Even the right medicine can act like a poison if taken at the wrong time or with the wrong liquid. Follow these WHO-aligned rules."
            : "সঠিক ওষুধও ভুল সময়ে বা ভুল তরলের সাথে সেবন করলে বিষের মতো কাজ করতে পারে। বিশ্ব স্বাস্থ্য সংস্থার আলোকে নিচের নিয়মগুলো সবসময় মেনে চলুন।"}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {rules.map((rule, idx) => {
          const Icon = rule.icon;
          return (
            <Card key={idx} className="border border-slate-200 dark:border-slate-800 bg-card hover:border-primary/40 transition-colors">
              <CardContent className="p-4 sm:p-5 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <div className="p-2 rounded-xl bg-primary/10 text-primary shrink-0">
                      <Icon className="h-4 w-4" />
                    </div>
                    <h3 className="font-heading text-sm sm:text-base font-bold text-slate-900 dark:text-slate-100">
                      {rule.title}
                    </h3>
                  </div>
                  <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-md border ${rule.badgeColor}`}>
                    {rule.badge}
                  </span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {rule.desc}
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
