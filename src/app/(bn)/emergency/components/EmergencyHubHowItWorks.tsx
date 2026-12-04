import Link from "next/link";
import {
  HelpCircle,
  Target,
  Siren,
  PhoneCall,
  Flame,
  ShieldAlert,
  Building2,
  Clock,
  ArrowRight,
  Sparkles,
} from "lucide-react";

export function EmergencyHubHowItWorks({ locale = "bn" }: { locale?: "bn" | "en" }) {
  const isEn = locale === "en";
  const steps = isEn
    ? [
        {
          step: "01",
          icon: Siren,
          title: "Identify Service Type",
          desc: "Select the immediate support you need—medical emergency, road accident, fire rescue, or law enforcement.",
        },
        {
          step: "02",
          icon: PhoneCall,
          title: "1-Tap Direct Dial",
          desc: "Don't waste time searching for numbers—tap the call button to reach Sadar Hospital ER, Fire Service, or Police directly.",
        },
        {
          step: "03",
          icon: Clock,
          title: "Share Exact Location & Details",
          desc: "Provide your exact road, landmark, and the patient's condition clearly to the emergency response team.",
        },
      ]
    : [
        {
          step: "০১",
          icon: Siren,
          title: "সেবার ধরন চিহ্নিত করুন",
          desc: "মেডিকেল ইমার্জেন্সি, সড়ক দুর্ঘটনা, অগ্নিকাণ্ড বা আইনশৃঙ্খলা সহায়তা—আপনার তাৎক্ষণিক প্রয়োজনীয় সেবা নির্বাচন করুন।",
        },
        {
          step: "০২",
          icon: PhoneCall,
          title: "১-ট্যাপে সরাসরি ডায়াল",
          desc: "নাম্বার খোঁজাখুঁজির সময় নষ্ট না করে সরাসরি সবুজ কল বাটনে চাপ দিয়ে সদর হাসপাতাল ইমার্জেন্সি, ফায়ার সার্ভিস বা পুলিশের সাথে কথা বলুন।",
        },
        {
          step: "০৩",
          icon: Clock,
          title: "সঠিক অবস্থান ও তথ্য দিন",
          desc: "জরুরি সেবা প্রদানকারী টিমকে আপনার সুনির্দিষ্ট অবস্থান, সড়ক বা ল্যান্ডমার্ক এবং রোগীর শারীরিক অবস্থা স্পষ্ট করে বলুন।",
        },
      ];

  const purposes = isEn
    ? [
        {
          icon: Clock,
          title: "Save Time in the Golden Hour",
          desc: "The first hour after an accident or acute illness is critical. Instant helpline access helps prevent loss of life.",
        },
        {
          icon: Building2,
          title: "Bridge Public & Private Services",
          desc: "Unify Feni 250-Bed Sadar Hospital, Red Crescent, Fire Service, and private hospital hotlines in one central hub.",
        },
        {
          icon: ShieldAlert,
          title: "Eliminate Outdated Numbers",
          desc: "Every hotline is verified so families never face dead or wrong numbers during a crisis.",
        },
        {
          icon: Flame,
          title: "District-Wide Upazila Response",
          desc: "Ensure fire and police control room numbers are accessible across Feni Sadar, Daganbhuiyan, Chhagalnaiya, Parshuram, Fulgazi, and Sonagazi.",
        },
      ]
    : [
        {
          icon: Clock,
          title: "গোল্ডেন আওয়ারে সময় বাঁচানো",
          desc: "দুর্ঘটনা ও তীব্র অসুস্থতায় প্রথম এক ঘণ্টা সবচেয়ে গুরুত্বপূর্ণ। তাৎক্ষণিক হেল্পলাইনে সংযোগ স্থাপন করে জীবনহানি রোধ করা আমাদের প্রধান লক্ষ্য।",
        },
        {
          icon: Building2,
          title: "সরকারি ও বেসরকারি সেবার মেলবন্ধন",
          desc: "ফেনী ২৫০ শয্যা সদর হাসপাতাল, রেড ক্রিসেন্ট, ফায়ার সার্ভিস এবং বেসরকারি বিশেষজ্ঞ হাসপাতালের হটলাইন একটি কেন্দ্রীয় ড্যাশবোর্ডে রূপান্তর।",
        },
        {
          icon: ShieldAlert,
          title: "গুজব ও বিভ্রান্তি দূরীকরণ",
          desc: "জরুরি মুহূর্তে ভুল বা অচল ফোন নম্বরে কল করে হতাশ হওয়া ঠেকাতে প্রতিটি নম্বর সরেজমিনে যাচাইকৃত রাখা হয়।",
        },
        {
          icon: Flame,
          title: "সকল উপজেলায় তাৎক্ষণিক দুর্যোগ রেসপন্স",
          desc: "সদর ছাড়াও দাগনভূঞা, ছাগলনাইয়া, পরশুরাম, ফুলগাজী ও সোনাগাজী উপজেলার সকল জরুরি ফায়ার ও পুলিশ স্টেশনের নম্বর নিশ্চিত করা।",
        },
      ];

  return (
    <section
      aria-labelledby="emergency-hub-how-it-works-heading"
      className="rounded-3xl border border-rose-500/20 bg-linear-to-b from-rose-500/5 via-card to-card p-6 sm:p-10 space-y-10 shadow-sm"
    >
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-500/10 text-rose-700 dark:text-rose-400 text-xs font-bold border border-rose-500/20">
          <HelpCircle className="h-3.5 w-3.5" />
          <span>{isEn ? "How It Works & Purpose" : "কার্যপ্রণালী ও উদ্দেশ্য"}</span>
        </div>
        <h2
          id="emergency-hub-how-it-works-heading"
          className="text-2xl sm:text-3xl font-extrabold text-foreground font-heading tracking-tight"
        >
          {isEn ? (
            <>
              How the Feni Emergency Directory <span className="text-rose-600 dark:text-rose-500">Works</span> & Our Purpose
            </>
          ) : (
            <>
              ফেনী জরুরি সেবা ডিরেক্টরি <span className="text-rose-600 dark:text-rose-500">কীভাবে কাজ করে</span> ও আমাদের উদ্দেশ্য কী?
            </>
          )}
        </h2>
        <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
          {isEn
            ? "An integrated digital emergency network ready 24/7 to support residents of Feni during disasters, accidents, or medical crises."
            : "যেকোনো প্রাকৃতিক দুর্যোগ, দুর্ঘটনা বা শারীরিক সংকটে ফেনীর সাধারণ মানুষের পাশে সার্বক্ষণিক প্রস্তুত একটি সমন্বিত ডিজিটাল জরুরি নেটওয়ার্ক।"}
        </p>
      </div>

      {/* 3 Step Workflow */}
      <div className="space-y-4">
        <h3 className="text-sm font-bold text-foreground uppercase tracking-wider flex items-center gap-2">
          <Clock className="h-4 w-4 text-rose-600" />
          <span>{isEn ? "3 Simple Steps to Get Emergency Help:" : "জরুরি সহায়তা পাওয়ার ৩টি সহজ পদক্ষেপ:"}</span>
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

      {/* Guide Link Banner */}
      <div className="rounded-2xl bg-rose-500/10 border border-rose-500/30 p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <Sparkles className="h-5 w-5 text-rose-600 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h4 className="text-xs sm:text-sm font-bold text-foreground">
              {isEn
                ? "Feni District Emergency Medical & Crisis Guide"
                : "ফেনী জেলা জরুরি মেডিকেল ও ক্রাইসিস গাইড ২০২৬"}
            </h4>
            <p className="text-xs text-muted-foreground leading-relaxed max-w-2xl">
              {isEn
                ? "Read detailed guidance on Feni Sadar Hospital ER, oxygen cylinder home delivery, fire service stations, and police control rooms."
                : "ফেনী সদর হাসপাতাল জরুরি বিভাগ, অক্সিজেন সিলিন্ডার হোম ডেলিভারি, ফায়ার সার্ভিস স্টেশন ও থানাভিত্তিক পুলিশ কন্ট্রোল রুমের বিস্তারিত বিবরণ জানুন।"}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <Link
            href={isEn ? "/en/blog/feni-emergency-services-guide" : "/blog/feni-emergency-services-guide"}
            prefetch={false}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs transition-colors shadow-xs"
          >
            <span>{isEn ? "Read Full Emergency Guide" : "সম্পূর্ণ জরুরি সেবা গাইড পড়ুন"}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <Link
            prefetch={false}
            href={isEn ? "/en/emergency/hotlines" : "/emergency/hotlines"}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-card hover:bg-muted text-foreground border border-border font-bold text-xs transition-colors shadow-2xs"
          >
            <PhoneCall className="h-3.5 w-3.5 text-rose-600" />
            <span>{isEn ? "All Hotlines" : "সকল হটলাইন"}</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

