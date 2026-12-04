import Link from "next/link";
import {
  HelpCircle,
  Target,
  HeartPulse,
  AlertTriangle,
  Stethoscope,
  ShieldCheck,
  CheckCircle2,
  XCircle,
  Clock,
  ArrowRight,
  BookOpen,
} from "lucide-react";

export function FirstAidHowItWorks({ locale = "bn" }: { locale?: "bn" | "en" }) {
  const isEn = locale === "en";
  const steps = isEn
    ? [
        {
          step: "01",
          icon: HeartPulse,
          title: "Select the Emergency Condition",
          desc: "Choose the patient's exact emergency from the navigator above (snakebite, burns, drowning, fracture, seizure, or CPR).",
        },
        {
          step: "02",
          icon: Stethoscope,
          title: "Follow Do's & Avoid Don'ts",
          desc: "Strictly avoid the red prohibited myths and calmly apply the green evidence-based first-aid steps until reaching the hospital.",
        },
        {
          step: "03",
          icon: Clock,
          title: "Rapid Hospital Transfer",
          desc: "While giving first aid, immediately transfer the patient to 250-Bed Feni General Hospital ER or the nearest health complex.",
        },
      ]
    : [
        {
          step: "০১",
          icon: HeartPulse,
          title: "জরুরি পরিস্থিতি নির্বাচন",
          desc: "উপরের নেভিগেটর থেকে আক্রান্ত রোগীর সুনির্দিষ্ট জরুরি অবস্থা (সাপে কাটা, আগুনে পোড়া, পানিতে ডোবা, ফ্র্যাকচার, খিঁচুনি বা সিপিআর) নির্বাচন করুন।",
        },
        {
          step: "০২",
          icon: Stethoscope,
          title: "কী করবেন ও কী করবেন না",
          desc: "লাল রঙের নিষিদ্ধ কাজগুলো বর্জন করে সবুজ রঙের সঠিক বৈজ্ঞানিক অ্যাকশনগুলো হাসপাতালে পৌঁছানোর পূর্ব পর্যন্ত শান্তভাবে ধাপে ধাপে প্রয়োগ করুন।",
        },
        {
          step: "০৩",
          icon: Clock,
          title: "দ্রুত হাসপাতালে স্থানান্তর",
          desc: "প্রাথমিক চিকিৎসা দেওয়ার পাশাপাশি কালক্ষেপণ না করে ফেনী ২৫০ শয্যা সদর হাসপাতাল বা নিকটস্থ স্বাস্থ্য কমপ্লেক্সের জরুরি বিভাগে রোগী নিয়ে যান।",
        },
      ];

  const purposes = isEn
    ? [
        {
          icon: XCircle,
          title: "Stop Harmful Traditional Myths",
          desc: "Prevent fatal mistakes like tying tight tourniquets or cutting snakebites, or applying ice/toothpaste on thermal burns.",
        },
        {
          icon: Clock,
          title: "Protect the Brain in the Golden Hour",
          desc: "Teach proper CPR steps within the first 4–6 minutes of drowning or cardiac arrest to prevent irreversible brain damage.",
        },
        {
          icon: ShieldCheck,
          title: "WHO & DGHS-Aligned Protocols",
          desc: "All clinical instructions are aligned with World Health Organization (WHO) and national clinical guidelines.",
        },
        {
          icon: CheckCircle2,
          title: "Empower Families with First-Aid Skills",
          desc: "Equip every household with clear, actionable emergency first-aid knowledge and confidence.",
        },
      ]
    : [
        {
          icon: XCircle,
          title: "ভুল ও ক্ষতিকর লোকজ চিকিৎসা রোধ",
          desc: "সাপে কাটলে দড়ি দিয়ে শক্ত করে বাঁধা বা ব্লেড দিয়ে কাটা, আগুনে পোড়ায় বরফ বা টুথপেস্ট লাগানো—এসব প্রাণঘাতী ভুল ধারণা প্রতিহত করা।",
        },
        {
          icon: Clock,
          title: "গোল্ডেন আওয়ারে মস্তিষ্কের সুরক্ষা",
          desc: "পানিতে ডোবা বা কার্ডিয়াক অ্যারেস্টে প্রথম ৪-৬ মিনিটে সিপিআর প্রয়োগের সঠিক নিয়ম শিখিয়ে মস্তিষ্ক ডেড হওয়া থেকে বাঁচানো।",
        },
        {
          icon: ShieldCheck,
          title: "ডব্লিউএইচও ও ডিজিএইচএস স্বীকৃত প্রোটোকল",
          desc: "সকল তথ্য বিশ্ব স্বাস্থ্য সংস্থা ও জাতীয় ক্লিনিক্যাল গাইডলাইনের সরাসরি বাংলায় প্রস্তুত করা হয়েছে।",
        },
        {
          icon: CheckCircle2,
          title: "সাধারণ মানুষকে প্রাথমিক চিকিৎসায় সক্ষম করা",
          desc: "প্রত্যেক পরিবার ও সাধারণ মানুষকে জরুরি অবস্থায় তাৎক্ষণিক ফার্স্ট এইড প্রদানের উপযুক্ত জ্ঞান ও আত্মবিশ্বাস জোগানো।",
        },
      ];

  return (
    <section
      aria-labelledby="first-aid-how-it-works-heading"
      className="rounded-3xl border border-emerald-500/20 bg-linear-to-b from-emerald-500/5 via-card to-card p-6 sm:p-10 space-y-10 shadow-sm"
    >
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 text-xs font-bold border border-emerald-500/20">
          <HelpCircle className="h-3.5 w-3.5" />
          <span>{isEn ? "How It Works & Purpose" : "কার্যপ্রণালী ও উদ্দেশ্য"}</span>
        </div>
        <h2
          id="first-aid-how-it-works-heading"
          className="text-2xl sm:text-3xl font-extrabold text-foreground font-heading tracking-tight"
        >
          {isEn ? (
            <>
              How the Feni First-Aid Guide <span className="text-emerald-600 dark:text-emerald-500">Works</span> & Our Purpose
            </>
          ) : (
            <>
              ফেনী প্রাথমিক চিকিৎসা গাইড <span className="text-emerald-600 dark:text-emerald-500">কীভাবে কাজ করে</span> ও আমাদের উদ্দেশ্য কী?
            </>
          )}
        </h2>
        <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
          {isEn
            ? "During sudden accidents, proper first aid often saves lives before reaching a doctor."
            : "আকস্মিক দুর্ঘটনায় সঠিক প্রাথমিক চিকিৎসা অনেক সময় ডাক্তারের কাছে পৌঁছানোর আগেই জীবন বাঁচিয়ে দেয়।"}
        </p>
      </div>

      {/* 3 Step Workflow */}
      <div className="space-y-4">
        <h3 className="text-sm font-bold text-foreground uppercase tracking-wider flex items-center gap-2">
          <Clock className="h-4 w-4 text-emerald-600" />
          <span>{isEn ? "3 Golden Rules of First Aid:" : "ফার্স্ট এইড প্রয়োগের ৩টি সোনালী নিয়ম:"}</span>
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {steps.map((st) => {
            const Icon = st.icon;
            return (
              <div
                key={st.step}
                className="relative p-5 rounded-2xl bg-card border border-border/70 hover:border-emerald-500/40 transition-all space-y-3 shadow-2xs group"
              >
                <div className="flex items-center justify-between">
                  <div className="h-10 w-10 rounded-xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center font-bold">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="text-xl font-extrabold text-emerald-600/30 group-hover:text-emerald-600/60 transition-colors font-heading">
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
          <Target className="h-4 w-4 text-emerald-600" />
          <span>{isEn ? "Our Purpose & Core Goals:" : "আমাদের উদ্দেশ্য ও মূল লক্ষ্য:"}</span>
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {purposes.map((p, idx) => {
            const Icon = p.icon;
            return (
              <div
                key={idx}
                className="flex items-start gap-3.5 p-4 rounded-2xl bg-muted/40 border border-border/60 hover:bg-muted/60 transition-colors"
              >
                <div className="h-9 w-9 rounded-xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center shrink-0">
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

      {/* Guide Link Banner */}
      <div className="rounded-2xl bg-emerald-500/10 border border-emerald-500/30 p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <AlertTriangle className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h4 className="text-xs sm:text-sm font-bold text-foreground">
              {isEn
                ? "Complete Emergency First-Aid Clinical Guide"
                : "জরুরি প্রাথমিক চিকিৎসা পূর্ণাঙ্গ গাইড ২০২৬"}
            </h4>
            <p className="text-xs text-muted-foreground leading-relaxed max-w-2xl">
              {isEn
                ? "Read detailed clinical protocols on snakebite antivenom schedules, burn fluid management, choking rescue, and hemorrhage control."
                : "সাপে কাটা ও অ্যান্টিভেনম শিডিউল, পোড়া রোগীর ফ্লুইড ম্যানেজমেন্ট, শ্বাসরোধ ও রক্তক্ষরণ বন্ধে বিস্তারিত ক্লিনিক্যাল গাইড পড়ুন।"}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <Link
            href={isEn ? "/en/blog/feni-emergency-first-aid-guide" : "/blog/feni-emergency-first-aid-guide"}
            prefetch={false}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs transition-colors shadow-xs"
          >
            <span>{isEn ? "Read Detailed First-Aid Guide" : "ফার্স্ট এইড বিশদ গাইড পড়ুন"}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <Link
            prefetch={false}
            href={isEn ? "/en/emergency/hotlines" : "/emergency/hotlines"}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-card hover:bg-muted text-foreground border border-border font-bold text-xs transition-colors shadow-2xs"
          >
            <BookOpen className="h-3.5 w-3.5 text-emerald-600" />
            <span>{isEn ? "Emergency Helplines" : "জরুরি হেল্পলাইন"}</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

