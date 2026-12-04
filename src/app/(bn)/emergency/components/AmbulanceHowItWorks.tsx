import Link from "next/link";
import {
  HelpCircle,
  Target,
  Truck,
  PhoneCall,
  Activity,
  ShieldCheck,
  MapPin,
  Clock,
  ArrowRight,
  PlusCircle,
  AlertCircle,
} from "lucide-react";

export function AmbulanceHowItWorks({ locale = "bn" }: { locale?: "bn" | "en" }) {
  const isEn = locale === "en";

  const steps = isEn
    ? [
        {
          step: "01",
          icon: Truck,
          title: "Select Vehicle Type",
          desc: "Choose between standard Non-AC, premium AC, life-support ICU ventilator, or freezing mortuary ambulance based on the patient's condition.",
        },
        {
          step: "02",
          icon: PhoneCall,
          title: "Call Driver Directly",
          desc: "Call the driver or service owner directly without hospital-gate brokers. Share the destination and patient details for immediate dispatch.",
        },
        {
          step: "03",
          icon: Clock,
          title: "Safe & Fast Transfer",
          desc: "For ICU transfers, confirm the availability of a ventilator, oxygen cylinder, and trained paramedic before departure.",
        },
      ]
    : [
        {
          step: "০১",
          icon: Truck,
          title: "গাড়ির ধরন নির্বাচন",
          desc: "রোগীর অবস্থা অনুযায়ী স্ট্যান্ডার্ড নন-এসি, প্রিমিয়াম এসি, লাইফ সাপোর্ট আইসিইউ (ICU) বা লাশবাহী ফ্রিজিং অ্যাম্বুলেন্স এবং উপজেলা নির্বাচন করুন।",
        },
        {
          step: "০২",
          icon: PhoneCall,
          title: "সরাসরি চালককে কল",
          desc: "হাসপাতালের গেটের দালাল ছাড়াই সরাসরি ড্রাইভার বা সার্ভিস ওনারের নম্বরে কল করুন। গন্তব্য ও রোগীর বিস্তারিত জানিয়ে দ্রুত পিকআপ কনফার্ম করুন।",
        },
        {
          step: "০৩",
          icon: Clock,
          title: "নিরাপদ ও দ্রুত স্থানান্তর",
          desc: "আইসিইউ রোগীর ক্ষেত্রে ভেন্টিলেটর, অক্সিজেন সিলিন্ডার ও প্রশিক্ষিত প্যারামেডিক উপস্থিত রয়েছে কি না নিশ্চিত করে গন্তব্যে রওনা দিন।",
        },
      ];

  const purposes = isEn
    ? [
        {
          icon: ShieldCheck,
          title: "Broker-Free Fair Fares",
          desc: "Eliminate middlemen syndicates around hospitals and ensure fair, transparent pricing directly between patients and drivers.",
        },
        {
          icon: Activity,
          title: "24/7 ICU Life Support Readiness",
          desc: "Rapidly dispatch portable ventilator-equipped ICU ambulances for stroke, heart attack, or trauma transfers to Dhaka or Chattogram.",
        },
        {
          icon: MapPin,
          title: "Coverage Across All Feni Upazilas",
          desc: "Keep on-call ambulance networks active across Feni Sadar, Mohipal, Daganbhuiyan, Chhagalnaiya, Parshuram, Fulgazi, and Sonagazi.",
        },
        {
          icon: Clock,
          title: "Late-Night & Highway Response",
          desc: "Ensure patients never get stranded during late-night emergencies or along the Dhaka-Chattogram highway.",
        },
      ]
    : [
        {
          icon: ShieldCheck,
          title: "দালালমুক্ত ন্যায্য ভাড়া",
          desc: "হাসপাতাল চত্বরের মধ্যস্বত্বভোগী সিন্ডিকেট নির্মূল করে রোগী ও ড্রাইভারের মধ্যে সরাসরি ন্যায্য মূল্যে সেবা নিশ্চিত করা।",
        },
        {
          icon: Activity,
          title: "২৪/৭ আইসিইউ লাইফ সাপোর্ট নিশ্চয়তা",
          desc: "স্ট্রোক, হার্ট অ্যাটাক বা ট্রমা রোগীদের জরুরি ভিত্তিতে ঢাকা বা চট্টগ্রাম নেওয়ার জন্য পোর্টেবল ভেন্টিলেটরযুক্ত আইসিইউ অ্যাম্বুলেন্স দ্রুত পৌঁছে দেওয়া।",
        },
        {
          icon: MapPin,
          title: "ফেনীর সব উপজেলায় কভারেজ",
          desc: "ফেনী সদর ছাড়াও মহিপাল, দাগনভূঞা, ছাগলনাইয়া, পরশুরাম, ফুলগাজী ও সোনাগাজীতে অন-কল অ্যাম্বুলেন্স নেটওয়ার্ক সচল রাখা।",
        },
        {
          icon: Clock,
          title: "জরুরি রেসপন্স ও সার্বক্ষণিক মনিটরিং",
          desc: "গভীর রাতে বা দূরপাল্লার হাইওয়েতে জরুরি প্রয়োজনে রোগী যেন আটকে না পড়েন, তার সার্বক্ষণিক তথ্য সরবরাহ।",
        },
      ];

  return (
    <section
      aria-labelledby="ambulance-how-it-works-heading"
      className="rounded-3xl border border-primary/20 bg-linear-to-b from-primary/5 via-card to-card p-6 sm:p-10 space-y-10 shadow-sm"
    >
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold border border-primary/20">
          <HelpCircle className="h-3.5 w-3.5" />
          <span>{isEn ? "How It Works & Purpose" : "কার্যপ্রণালী ও উদ্দেশ্য"}</span>
        </div>
        <h2
          id="ambulance-how-it-works-heading"
          className="text-2xl sm:text-3xl font-extrabold text-foreground font-heading tracking-tight"
        >
          {isEn ? (
            <>
              How the Feni Ambulance Directory <span className="text-primary">Works</span> & Our Purpose
            </>
          ) : (
            <>
              ফেনী অ্যাম্বুলেন্স ডিরেক্টরি <span className="text-primary">কীভাবে কাজ করে</span> ও আমাদের উদ্দেশ্য কী?
            </>
          )}
        </h2>
        {!isEn && (
          <p className="text-xs font-semibold text-primary">
            How 24/7 Emergency Ambulance Service in Feni Works
          </p>
        )}
        <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
          {isEn
            ? "To prevent delays during critical medical transfers, Health Club provides verified direct contact numbers for ambulance drivers and operators in Feni."
            : "জরুরি মুহূর্তে মুমূর্ষু রোগীকে হাসপাতালে স্থানান্তরে সময় অপচয় রোধে হেলথ ক্লাব ফেনীর যাচাইকৃত অ্যাম্বুলেন্স চালক ও মালিকদের সরাসরি তথ্য সরবরাহ করে।"}
        </p>
      </div>

      {/* 3 Step Workflow */}
      <div className="space-y-4">
        <h3 className="text-sm font-bold text-foreground uppercase tracking-wider flex items-center gap-2">
          <Clock className="h-4 w-4 text-primary" />
          <span>{isEn ? "3 Simple Steps to Book an Ambulance:" : "অ্যাম্বুলেন্স ডাকার ৩টি সহজ ধাপ:"}</span>
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {steps.map((st) => {
            const Icon = st.icon;
            return (
              <div
                key={st.step}
                className="relative p-5 rounded-2xl bg-card border border-border/70 hover:border-primary/40 transition-all space-y-3 shadow-2xs group"
              >
                <div className="flex items-center justify-between">
                  <div className="h-10 w-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center font-bold">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="text-xl font-extrabold text-primary/30 group-hover:text-primary/60 transition-colors font-heading">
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
          <Target className="h-4 w-4 text-primary" />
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
                <div className="h-9 w-9 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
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

      {/* Fair Fare Notice & Deep Guide Banner */}
      <div className="rounded-2xl bg-primary/10 border border-primary/30 p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <AlertCircle className="h-5 w-5 text-primary shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h4 className="text-xs sm:text-sm font-bold text-foreground">
              {isEn
                ? "Dhaka & Chattogram Route Fare Transparency"
                : "ঢাকা ও চট্টগ্রাম রুটের ভাড়ার স্বচ্ছতা"}
            </h4>
            <p className="text-xs text-muted-foreground leading-relaxed max-w-2xl">
              {isEn
                ? "Standard AC ambulance fares from Feni to Dhaka typically range around BDT 8,000–12,000 (Chattogram BDT 4,000–6,000), while ICU ventilator ambulances range BDT 12,000–18,000. Read our full guide for route details."
                : "ফেনী থেকে ঢাকা এসি অ্যাম্বুলেন্স সাধারণত ৫,৫০০-৭,০০০ টাকা এবং আইসিইউ ভেন্টিলেটর অ্যাম্বুলেন্স ১২,০০০-১৮,০০০ টাকা। বিস্তারিত ভাড়া তালিকা ও গাইড পড়তে আমাদের মূল ব্লগ পোস্টটি দেখুন।"}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <Link
            href={
              isEn
                ? "/en/blog/feni-ambulance-and-oxygen-service-guide"
                : "/blog/feni-ambulance-and-oxygen-service-guide"
            }
            prefetch={false}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary hover:bg-primary-dark text-white font-bold text-xs transition-colors shadow-xs"
          >
            <span>{isEn ? "Full Ambulance Guide" : "সম্পূর্ণ অ্যাম্বুলেন্স গাইড"}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <Link
            prefetch={false}
            href="/emergency/ambulances/register"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-card hover:bg-muted text-foreground border border-border font-bold text-xs transition-colors shadow-2xs"
          >
            <PlusCircle className="h-3.5 w-3.5 text-primary" />
            <span>{isEn ? "Register Ambulance" : "অ্যাম্বুলেন্স যুক্ত করুন"}</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

