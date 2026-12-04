import { MessageSquareText, CalendarCheck2, BadgePercent, CheckCircle2 } from "lucide-react";

export function ProbashiWorkflow({ locale = "bn" }: { locale?: "bn" | "en" }) {
  const isEn = locale === "en";
  const steps = isEn
    ? [
        {
          step: "1",
          title: "Send Details from Abroad",
          subtitle: "WhatsApp or Online Form",
          desc: "From Saudi Arabia, UAE, or any country, share your parent's or family member's symptoms and preferred specialist via WhatsApp or this form.",
          icon: MessageSquareText,
          badge: "Easy Contact",
          color: "text-sky-600 bg-sky-500/10 border-sky-500/20",
        },
        {
          step: "2",
          title: "Doctor Serial Confirmed",
          subtitle: "Right Chamber & Schedule",
          desc: "Our local Feni team coordinates directly with the specialist doctor's chamber in Feni Sadar and sends you the official serial token.",
          icon: CalendarCheck2,
          badge: "Broker-Free Serial",
          color: "text-emerald-600 bg-emerald-500/10 border-emerald-500/20",
        },
        {
          step: "3",
          title: "Priority & 10-30% Discount",
          subtitle: "At Feni Sadar Partner Labs",
          desc: "When your family visits contracted partner centers in Feni Sadar, they receive priority assistance and 10-30% member discounts on tests.",
          icon: BadgePercent,
          badge: "10-30% Member Discount",
          color: "text-amber-600 bg-amber-500/10 border-amber-500/20",
        },
        {
          step: "4",
          title: "Live Updates Abroad",
          subtitle: "Reports & Prescriptions",
          desc: "After the consultation and lab tests, prescription and diagnostic report updates are shared directly to your WhatsApp for full peace of mind.",
          icon: CheckCircle2,
          badge: "Complete Peace of Mind",
          color: "text-primary bg-primary/10 border-primary/20",
        },
      ]
    : [
    {
      step: "১",
      title: "প্রবাস থেকে তথ্য পাঠান",
      subtitle: "হোয়াটসঅ্যাপ বা অনলাইন ফর্ম",
      desc: "সৌদি আরব, আমিরাত বা যেকোনো দেশ থেকে হোয়াটসঅ্যাপে আপনার পিতা-মাতা বা পরিবারের সমস্যা এবং কাঙ্ক্ষিত ডাক্তারের নাম জানান।",
      icon: MessageSquareText,
      badge: "সহজ যোগাযোগ",
      color: "text-sky-600 bg-sky-500/10 border-sky-500/20",
    },
    {
      step: "২",
      title: "ডাক্তার সিরিয়াল নিশ্চিতকরণ",
      subtitle: "সঠিক চেম্বার ও সময়সূচি",
      desc: "আমাদের স্থানীয় টিম ফেনী সদরের সংশ্লিষ্ট হাসপাতালের বিশেষজ্ঞ চিকিৎসকের চেম্বার থেকে অফিসিয়াল সিরিয়াল টোকেন সংগ্রহ করে আপনাকে জানাবে।",
      icon: CalendarCheck2,
      badge: "দালালমুক্ত সিরিয়াল",
      color: "text-emerald-600 bg-emerald-500/10 border-emerald-500/20",
    },
    {
      step: "৩",
      title: "অগ্রাধিকার ও ১০-৩০% ছাড়",
      subtitle: "ফেনী সদর পার্টনার সেন্টারে",
      desc: "রোগী হাসপাতালে পৌঁছালে ডায়াগনস্টিক টেস্ট ও সেবায় বিশেষ অগ্রাধিকার পাবেন এবং প্যাথলজি/রেডিওলজি টেস্টে ১০-৩০% মেম্বার ছাড় উপভোগ করবেন।",
      icon: BadgePercent,
      badge: "১০-৩০% মেম্বার ছাড়",
      color: "text-amber-600 bg-amber-500/10 border-amber-500/20",
    },
    {
      step: "৪",
      title: "প্রবাসে সার্বক্ষণিক আপডেট",
      subtitle: "রিপোর্ট ও প্রেসক্রিপশন",
      desc: "চিকিৎসা ও পরীক্ষা শেষে ডাক্তারের প্রেসক্রিপশন এবং টেস্টের রিপোর্ট সংক্রান্ত যাবতীয় তথ্য সরাসরি আপনার হোয়াটসঅ্যাপ নম্বরে আপডেট পেয়ে যাবেন।",
      icon: CheckCircle2,
      badge: "মানসিক নিশ্চিন্ততা",
      color: "text-primary bg-primary/10 border-primary/20",
    },
  ];

  return (
    <section className="py-12 sm:py-16 bg-muted/20 border-b border-border/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="inline-block text-xs font-bold text-primary tracking-widest uppercase bg-primary/10 px-3.5 py-1 rounded-full border border-primary/20 mb-2 sm:mb-2.5">
            {isEn ? "How It Works (Process)" : "কীভাবে কাজ করে (Process)"}
          </span>
          <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-bold text-secondary dark:text-white">
            {isEn
              ? "4 Simple Steps to Care for Family from Abroad"
              : "প্রবাস থেকে পরিবারের সেবা নেওয়ার ৪টি সহজ ধাপ"}
          </h2>
          <p className="text-xs sm:text-sm text-muted-foreground">
            {isEn
              ? "Even from thousands of miles away, Health Club stands beside your loved ones at every step of their medical care in Feni."
              : "দূর পরবাসে থেকেও আপনি যাতে পরিবারের চিকিৎসা সেবা নিয়ে সম্পূর্ণ নিশ্চিন্ত থাকতে পারেন, হেলথ ক্লাব প্রতিটি ধাপে স্বজনদের পাশে থাকে।"}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="relative flex flex-col rounded-3xl border border-border/80 bg-card p-6 shadow-xs hover:shadow-md transition-shadow"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className={`p-3 rounded-2xl border ${item.color}`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <span className="text-3xl font-extrabold text-muted-foreground/30 font-mono">
                    0{item.step}
                  </span>
                </div>

                <div className="space-y-1.5 flex-1">
                  <span className="inline-block text-[11px] font-semibold text-primary">
                    {item.subtitle}
                  </span>
                  <h3 className="font-heading text-lg font-bold text-secondary dark:text-white">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-border/60">
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-foreground">
                    ✓ {item.badge}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
