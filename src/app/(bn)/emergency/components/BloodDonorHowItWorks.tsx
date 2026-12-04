import Link from "next/link";
import {
  HelpCircle,
  Target,
  Search,
  PhoneCall,
  Clock,
  ShieldCheck,
  Heart,
  Droplets,
  ArrowRight,
  UserPlus,
  AlertTriangle,
} from "lucide-react";

export function BloodDonorHowItWorks({ locale = "bn" }: { locale?: "bn" | "en" }) {
  const isEn = locale === "en";

  const steps = isEn
    ? [
        {
          step: "01",
          icon: Search,
          title: "Select Blood Group & Area",
          desc: "Choose the required blood group (e.g. A+, B+, O-, AB+) and the patient's upazila (e.g. Feni Sadar, Daganbhuiyan, Chhagalnaiya) from the filters above.",
        },
        {
          step: "02",
          icon: PhoneCall,
          title: "Call Donor Directly",
          desc: "Tap the green 'Call Now' or 'WhatsApp' button to speak directly with a verified voluntary blood donor—no middlemen or third parties.",
        },
        {
          step: "03",
          icon: Clock,
          title: "Arrange Blood at Hospital",
          desc: "Share the patient's condition, hospital name, bed number, and required time. Always complete lab cross-matching and TTI screening before transfusion.",
        },
      ]
    : [
        {
          step: "০১",
          icon: Search,
          title: "গ্রুপ ও এলাকা নির্বাচন",
          desc: "উপরের ড্রপডাউন থেকে আপনার কাঙ্ক্ষিত রক্তের গ্রুপ (যেমন A+, B+, O-, AB+) এবং রোগী যে এলাকায় আছেন (যেমন ফেনী সদর, দাগনভূঞা, ছাগলনাইয়া) সিলেক্ট করুন।",
        },
        {
          step: "০২",
          icon: PhoneCall,
          title: "সরাসরি ডোনারকে কল",
          desc: "কোনো প্রকার মাধ্যম বা থার্ড পার্টি ছাড়াই সবুজ 'কল করুন' বা 'WhatsApp' বাটনে ট্যাপ করে সরাসরি ভেরিফাইড স্বেচ্ছাসেবী রক্তদাতার সাথে ফোনে কথা বলুন।",
        },
        {
          step: "০৩",
          icon: Clock,
          title: "হাসপাতালে রক্তের ব্যবস্থা",
          desc: "রোগীর অবস্থা, হাসপাতালের নাম, বেড নম্বর ও সময় জানিয়ে রক্তদাতাকে অনুরোধ করুন। রক্ত নেওয়ার আগে ল্যাবে ক্রস-ম্যাচিং ও টিটিআই টেস্ট সম্পন্ন করুন।",
        },
      ];

  const purposes = isEn
    ? [
        {
          icon: ShieldCheck,
          title: "Eliminate Blood Brokers & Sellers",
          desc: "Protect patients from commercial blood sellers and brokers around hospitals while ensuring selfless voluntary blood donation.",
        },
        {
          icon: Clock,
          title: "Save Lives in the Golden Hour",
          desc: "Connect road accident, emergency C-section, and ICU patients with verified donors in 1 click during critical moments.",
        },
        {
          icon: Droplets,
          title: "Rare Rh-Negative Donor Network",
          desc: "Maintain a dedicated district-wide pool of rare Rh-negative donors (O-, A-, B-, AB-) across Feni.",
        },
        {
          icon: Heart,
          title: "100% Free Humanitarian Service",
          desc: "Health Club's directory is completely non-profit and community-driven—there are zero fees or financial transactions.",
        },
      ]
    : [
        {
          icon: ShieldCheck,
          title: "দালাল ও রক্ত বিক্রি চক্র নির্মূল",
          desc: "হাসপাতালের আশপাশে ঘোরাঘুরি করা পেশাদার রক্ত বিক্রেতা ও দালালদের থেকে রোগীদের সুরক্ষা দেওয়া এবং নিঃস্বার্থ স্বেচ্ছাসেবী রক্তদান নিশ্চিত করা।",
        },
        {
          icon: Clock,
          title: "গোল্ডেন আওয়ারে জীবন রক্ষা",
          desc: "সড়ক দুর্ঘটনা, জরুরি সিজারিয়ান সেকশন ও আইসিইউ রোগীদের সংকট মুহূর্তে দ্রুততম সময়ে মাত্র ১ ক্লিকে রক্তদাতার সন্ধান পৌঁছে দেওয়া।",
        },
        {
          icon: Droplets,
          title: "দুর্লভ নেগেটিভ গ্রুপের নেটওয়ার্ক",
          desc: "O-, A-, B-, AB- এর মতো দুর্লভ নেগেটিভ গ্রুপের রোগীদের জন্য ফেনী জেলাভিত্তিক বিশেষায়িত রক্তদাতা পুল গঠন করা।",
        },
        {
          icon: Heart,
          title: "১০০% বিনামূল্যে মানবিক সেবা",
          desc: "হেলথ ক্লাবের এই ডিরেক্টরি সম্পূর্ণ অলাভজনক ও সামাজিক দায়বদ্ধতা থেকে পরিচালিত—এখানে কোনো আর্থিক লেনদেন বা ফি নেই।",
        },
      ];

  return (
    <section
      aria-labelledby="blood-how-it-works-heading"
      className="rounded-3xl border border-rose-500/20 bg-linear-to-b from-rose-500/5 via-card to-card p-6 sm:p-10 space-y-10 shadow-sm"
    >
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-500/10 text-rose-700 dark:text-rose-400 text-xs font-bold border border-rose-500/20">
          <HelpCircle className="h-3.5 w-3.5" />
          <span>{isEn ? "How It Works & Mission" : "কার্যপ্রণালী ও উদ্দেশ্য • How It Works"}</span>
        </div>
        <h2
          id="blood-how-it-works-heading"
          className="text-2xl sm:text-3xl font-extrabold text-foreground font-heading tracking-tight"
        >
          {isEn ? (
            <>
              How the Feni Blood Donor Directory{" "}
              <span className="text-rose-600 dark:text-rose-500">Works</span> & Our Mission
            </>
          ) : (
            <>
              ফেনী রক্তদাতা ডিরেক্টরি <span className="text-rose-600 dark:text-rose-500">কীভাবে কাজ করে</span> ও আমাদের উদ্দেশ্য কী?{" "}
              <span className="text-base sm:text-lg text-rose-600 dark:text-rose-500 block font-sans font-bold mt-1">
                (How Blood Donors in Feni Directory Works)
              </span>
            </>
          )}
        </h2>
        <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
          {isEn
            ? "To reduce family anxiety during urgent blood needs, Health Club connects voluntary blood donors across Feni on one trusted, direct platform."
            : "জরুরি রক্তের প্রয়োজনে রোগী ও পরিবারের মানসিক উদ্বেগ কমাতে হেলথ ক্লাব ফেনীর স্বেচ্ছাসেবী রক্তদাতাদের সরাসরি একটি নির্ভরযোগ্য প্ল্যাটফর্মে যুক্ত করেছে। Direct connection with voluntary blood donors in Feni."}
        </p>
      </div>

      {/* 3 Step Workflow */}
      <div className="space-y-4">
        <h3 className="text-sm font-bold text-foreground uppercase tracking-wider flex items-center gap-2">
          <Clock className="h-4 w-4 text-rose-600" />
          <span>{isEn ? "3 Simple Steps to Find a Blood Donor:" : "রক্তদাতা পাওয়ার ৩টি সহজ ধাপ:"}</span>
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {steps.map((st) => {
            const Icon = st.icon;
            return (
              <div
                key={st.step}
                className="relative p-5 rounded-2xl bg-card border border-border/70 hover:border-rose-500/40 transition-all space-y-3 shadow-2xs group"
              >
                <div className="flex items-center justify-between">
                  <div className="h-10 w-10 rounded-xl bg-rose-500/10 text-rose-600 flex items-center justify-center font-bold">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="text-xl font-extrabold text-rose-600/30 group-hover:text-rose-600/60 transition-colors font-heading">
                    {st.step}
                  </span>
                </div>
                <h4 className="text-sm sm:text-base font-bold text-foreground">{st.title}</h4>
                <p className="text-xs text-muted-foreground leading-relaxed">{st.desc}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Purpose Section */}
      <div className="space-y-4 pt-4 border-t border-border/50">
        <h3 className="text-sm font-bold text-foreground uppercase tracking-wider flex items-center gap-2">
          <Target className="h-4 w-4 text-rose-600" />
          <span>{isEn ? "Our Mission & Core Purpose:" : "আমাদের উদ্দেশ্য ও মূল লক্ষ্য:"}</span>
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {purposes.map((p, idx) => {
            const Icon = p.icon;
            return (
              <div
                key={idx}
                className="flex items-start gap-3.5 p-4 rounded-2xl bg-muted/40 border border-border/60 hover:bg-muted/60 transition-colors"
              >
                <div className="h-9 w-9 rounded-xl bg-rose-500/10 text-rose-600 flex items-center justify-center shrink-0">
                  <Icon className="h-4.5 w-4.5" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-xs sm:text-sm font-bold text-foreground">{p.title}</h4>
                  <p className="text-xs text-muted-foreground leading-relaxed">{p.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Safety Notice & Deep Guide Banner */}
      <div className="rounded-2xl bg-rose-500/10 border border-rose-500/30 p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <AlertTriangle className="h-5 w-5 text-rose-600 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h4 className="text-xs sm:text-sm font-bold text-foreground">
              {isEn
                ? "Mandatory Safety Screening (TTI Testing)"
                : "বাধ্যতামূলক নিরাপত্তা স্ক্রিনিং (TTI Testing)"}
            </h4>
            <p className="text-xs text-muted-foreground leading-relaxed max-w-2xl">
              {isEn
                ? "Before any blood transfusion, always ensure all 5 mandatory TTI screenings (HIV, HBV, HCV, Syphilis, Malaria) and lab cross-matching as per national regulations. Never purchase blood from commercial brokers."
                : "রক্ত পরিসঞ্চালনের পূর্বে জাতীয় আইন অনুযায়ী ৫টি স্ক্রিনিং (HIV, HBV, HCV, Syphilis, Malaria) এবং ল্যাবে ক্রস-ম্যাচিং নিশ্চিত করুন। কখনো পেশাদার রক্ত বিক্রেতাদের কাছ থেকে রক্ত কিনবেন না।"}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <Link
            href={isEn ? "/en/blog/feni-blood-bank-and-donors-guide" : "/blog/feni-blood-bank-and-donors-guide"}
            prefetch={false}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs transition-colors shadow-xs"
          >
            <span>{isEn ? "Read Full Blood Guide" : "সম্পূর্ণ রক্তদান গাইড পড়ুন"}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <Link
            prefetch={false}
            href={isEn ? "/en/emergency/blood-donors/register" : "/emergency/blood-donors/register"}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-card hover:bg-muted text-foreground border border-border font-bold text-xs transition-colors shadow-2xs"
          >
            <UserPlus className="h-3.5 w-3.5 text-rose-600" />
            <span>{isEn ? "Donor Registration" : "ডোনার নিবন্ধন"}</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

