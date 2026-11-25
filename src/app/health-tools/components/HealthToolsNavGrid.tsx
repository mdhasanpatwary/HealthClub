import Link from "next/link";
import AdSenseUnit from "@/components/ads/AdSenseUnit";
import {
  Baby,
  Scale,
  Flame,
  Droplet,
  HeartPulse,
  FlaskConical,
  ArrowRight,
  Heart,
  Activity,
  Sparkles,
} from "lucide-react";

export interface HealthToolItem {
  slug: string;
  href: string;
  titleBn: string;
  titleEn: string;
  badgeBn: string;
  descriptionBn: string;
  icon: typeof Scale;
  colorClass: string;
  bgLightClass: string;
  borderColorClass: string;
}

export const HEALTH_TOOLS_LIST: HealthToolItem[] = [
  {
    slug: "body-age-calculator",
    href: "/health-tools/body-age-calculator",
    titleBn: "লাইফস্টাইল বডি বয়স ও শেয়ার কার্ড",
    titleEn: "Body Age & Health Meter",
    badgeBn: "🔥 ভাইরাল কুইজ",
    descriptionBn: "আপনার আসল বয়স বনাম অভ্যাসের শরীরের বয়স জেনে নিন। ১ মিনিটের মজার টেস্ট দিয়ে স্টোরি কার্ড শেয়ার করুন।",
    icon: Sparkles,
    colorClass: "text-emerald-600 dark:text-emerald-400",
    bgLightClass: "bg-emerald-500/10",
    borderColorClass: "border-emerald-500/20 hover:border-emerald-500/40",
  },
  {
    slug: "ovulation-calculator",
    href: "/health-tools/ovulation-calculator",
    titleBn: "ওভুলেশন ও উর্বর দিন ক্যালকুলেটর",
    titleEn: "Ovulation & Fertile Days",
    badgeBn: "গর্ভধারণের সেরা সময়",
    descriptionBn: "মাসিক চক্র অনুযায়ী ডিম্বস্ফোটনের দিন, সর্বোচ্চ উর্বর ৬ দিনের উইন্ডো ও সম্ভাব্য প্রসবের তারিখ বের করুন।",
    icon: Heart,
    colorClass: "text-rose-600 dark:text-rose-400",
    bgLightClass: "bg-rose-500/10",
    borderColorClass: "border-rose-500/20 hover:border-rose-500/40",
  },
  {
    slug: "pregnancy-calculator",
    href: "/health-tools/pregnancy-calculator",
    titleBn: "গর্ভকালীন ডেলিভারি ডেট (EDD)",
    titleEn: "Pregnancy Due Date",
    badgeBn: "জনপ্রিয় ও বিশ্বস্ত",
    descriptionBn: "শেষ মাসিকের তারিখ (LMP) বা আল্ট্রাসাউন্ড দিয়ে প্রসবের সম্ভাব্য তারিখ ও শিশুর বর্তমান সপ্তাহ হিসাব করুন।",
    icon: Baby,
    colorClass: "text-pink-600 dark:text-pink-400",
    bgLightClass: "bg-pink-500/10",
    borderColorClass: "border-pink-500/20 hover:border-pink-500/40",
  },
  {
    slug: "child-growth-calculator",
    href: "/health-tools/child-growth-calculator",
    titleBn: "শিশুর আদর্শ ওজন ও বৃদ্ধি (WHO)",
    titleEn: "Child Growth Percentile",
    badgeBn: "WHO স্ট্যান্ডার্ড",
    descriptionBn: "০-৫ বছর বয়সী ছেলে ও মেয়ে শিশুর বয়স অনুযায়ী আদর্শ ওজন, স্বাভাবিক রেঞ্জ ও পুষ্টি স্ট্যাটাস যাচাই করুন।",
    icon: Baby,
    colorClass: "text-blue-600 dark:text-blue-400",
    bgLightClass: "bg-blue-500/10",
    borderColorClass: "border-blue-500/20 hover:border-blue-500/40",
  },
  {
    slug: "blood-sugar-converter",
    href: "/health-tools/blood-sugar-converter",
    titleBn: "ব্লাড সুগার কনভার্টার (mmol/L ⇄ mg/dL)",
    titleEn: "Blood Sugar Converter",
    badgeBn: "ডায়াবেটিস মনিটরিং",
    descriptionBn: "রক্তের শর্করার মান সহজে mmol/L থেকে mg/dL এবং HbA1c থেকে ৩ মাসের গড় গ্লুকোজে (eAG) রূপান্তর করুন।",
    icon: Activity,
    colorClass: "text-emerald-600 dark:text-emerald-400",
    bgLightClass: "bg-emerald-500/10",
    borderColorClass: "border-emerald-500/20 hover:border-emerald-500/40",
  },
  {
    slug: "bmi-calculator",
    href: "/health-tools/bmi-calculator",
    titleBn: "বিএমআই ও আদর্শ ওজন",
    titleEn: "BMI & Ideal Weight",
    badgeBn: "দ্রুত স্বাস্থ্য চেক",
    descriptionBn: "উচ্চতা ও ওজন অনুযায়ী আপনার বডি ম্যাস ইনডেক্স এবং বয়স অনুযায়ী আদর্শ ওজনের পরিসীমা জেনে নিন।",
    icon: Scale,
    colorClass: "text-emerald-600 dark:text-emerald-400",
    bgLightClass: "bg-emerald-500/10",
    borderColorClass: "border-emerald-500/20 hover:border-emerald-500/40",
  },
  {
    slug: "calorie-calculator",
    href: "/health-tools/calorie-calculator",
    titleBn: "দৈনিক ক্যালোরি চাহিদা (BMR)",
    titleEn: "Calorie & BMR",
    badgeBn: "ডায়েট ও ফিটনেস",
    descriptionBn: "ওজন বজায় রাখা, কমানো বা বাড়ানোর জন্য দৈনিক কত ক্যালোরি খাবার প্রয়োজন তা বের করুন।",
    icon: Flame,
    colorClass: "text-orange-600 dark:text-orange-400",
    bgLightClass: "bg-orange-500/10",
    borderColorClass: "border-orange-500/20 hover:border-orange-500/40",
  },
  {
    slug: "blood-pressure-evaluator",
    href: "/health-tools/blood-pressure-evaluator",
    titleBn: "রক্তচাপ ও ডায়াবেটিস মূল্যায়ন",
    titleEn: "BP & Blood Sugar",
    badgeBn: "জরুরি মনিটরিং",
    descriptionBn: "রক্তচাপ ও ব্লাড সুগার রিডিং স্বাভাবিক, প্রি-হাইপারটেনশন নাকি ঝুঁকির তালিকায় আছে তা যাচাই করুন।",
    icon: HeartPulse,
    colorClass: "text-rose-600 dark:text-rose-400",
    bgLightClass: "bg-rose-500/10",
    borderColorClass: "border-rose-500/20 hover:border-rose-500/40",
  },
  {
    slug: "water-intake-calculator",
    href: "/health-tools/water-intake-calculator",
    titleBn: "দৈনিক পানির চাহিদা ক্যালকুলেটর",
    titleEn: "Water Intake",
    badgeBn: "দৈনন্দিন সুস্থতা",
    descriptionBn: "আপনার শরীরের ওজন, পরিশ্রমের মাত্রা ও আবহাওয়ার ওপর ভিত্তি করে দৈনিক প্রয়োজনীয় পানির হিসাব।",
    icon: Droplet,
    colorClass: "text-cyan-600 dark:text-cyan-400",
    bgLightClass: "bg-cyan-500/10",
    borderColorClass: "border-cyan-500/20 hover:border-cyan-500/40",
  },
  {
    slug: "test-calculator",
    href: "/tools/test-calculator",
    titleBn: "ডায়াগনস্টিক টেস্ট খরচ ও সাশ্রয়",
    titleEn: "Test Cost & Savings",
    badgeBn: "১০-৩০% মেম্বার ছাড়",
    descriptionBn: "৬০+ প্যাথলজি ও রেডিওলজি টেস্টের নিয়মিত বাজারদর ও হেলথ ক্লাব কার্ডের নিশ্চিত সাশ্রয় হিসাব করুন।",
    icon: FlaskConical,
    colorClass: "text-primary dark:text-emerald-400",
    bgLightClass: "bg-primary/10",
    borderColorClass: "border-primary/20 hover:border-primary/40",
  },
];

interface HealthToolsNavGridProps {
  currentSlug?: string;
  title?: string;
  description?: string;
}

export function HealthToolsNavGrid({
  currentSlug,
  title = "অন্যান্য স্বাস্থ্য মূল্যায়ন টুলস ও ক্যালকুলেটর",
  description = "সুস্থ ও সচেতন জীবনযাপনে হেলথ ক্লাবের ফ্রি ডিজিটাল হেলথ টুলস ব্যবহার করুন।",
}: HealthToolsNavGridProps) {
  const filteredTools = currentSlug
    ? HEALTH_TOOLS_LIST.filter((t) => t.slug !== currentSlug)
    : HEALTH_TOOLS_LIST;

  return (
    <section className="space-y-4 pt-6">
      {/* High-Viewability Sponsored Banner Unit on Individual Tool Pages */}
      {currentSlug && (
        <AdSenseUnit variant="banner" format="horizontal" className="mb-6" />
      )}

      <div className="space-y-1 text-center sm:text-left">
        <h2 className="font-heading font-bold text-lg sm:text-2xl text-secondary dark:text-white">
          {title}
        </h2>
        {description && (
          <p className="text-xs sm:text-sm text-muted-foreground">
            {description}
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4">
        {filteredTools.map((tool) => {
          const Icon = tool.icon;
          return (
            <Link
              key={tool.slug}
              href={tool.href}
              prefetch={false}
              className={`group p-4 sm:p-5 rounded-2xl bg-card border ${tool.borderColorClass} transition-all duration-200 hover:shadow-md hover:-translate-y-0.5 flex flex-col justify-between`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div
                    className={`h-10 w-10 sm:h-11 sm:w-11 rounded-xl ${tool.bgLightClass} ${tool.colorClass} flex items-center justify-center shrink-0`}
                  >
                    <Icon className="h-5 w-5 sm:h-5.5 sm:w-5.5" />
                  </div>
                  <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-muted text-muted-foreground border border-border/50">
                    {tool.badgeBn}
                  </span>
                </div>

                <div>
                  <h3 className="font-heading font-bold text-sm sm:text-base text-secondary dark:text-white group-hover:text-primary transition-colors flex items-center gap-1.5">
                    <span>{tool.titleBn}</span>
                  </h3>
                  <p className="text-xs text-muted-foreground mt-1 line-clamp-2 leading-relaxed">
                    {tool.descriptionBn}
                  </p>
                </div>
              </div>

              <div className="pt-3 mt-3 border-t border-border/40 flex items-center justify-between text-xs font-semibold text-primary">
                <span>টুল ব্যবহার করুন</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
