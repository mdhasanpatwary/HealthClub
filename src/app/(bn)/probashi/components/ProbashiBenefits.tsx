import { ShieldCheck, BadgePercent, Users, PhoneCall, FileText, CheckCircle2 } from "lucide-react";

export function ProbashiBenefits({ locale = "bn" }: { locale?: "bn" | "en" }) {
  const isEn = locale === "en";
  const benefits = isEn
    ? [
        {
          title: "Broker-Free Official Chamber Serial",
          description:
            "Official serial booking at top specialist chambers in Feni Sadar with transparent doctor fees and zero hidden commissions or middlemen.",
          icon: ShieldCheck,
          color: "text-emerald-600 bg-emerald-500/10 border-emerald-500/20",
        },
        {
          title: "10-30% Member Discount (Feni Sadar Partners)",
          description:
            "Guaranteed 10-30% member savings on pathology, biochemistry, X-Ray, USG, and diagnostic tests at contracted partner centers in Feni Sadar.",
          icon: BadgePercent,
          color: "text-primary bg-primary/10 border-primary/20",
        },
        {
          title: "Priority Desk for Elderly Parents",
          description:
            "Dedicated coordination at partner desks so senior citizens visiting alone face shorter queues and smoother test completion.",
          icon: Users,
          color: "text-sky-600 bg-sky-500/10 border-sky-500/20",
        },
        {
          title: "24/7 Emergency Blood & Ambulance Desk",
          description:
            "Rapid coordination with Feni's verified blood donor directory and 24/7 ambulance network during sudden family medical emergencies.",
          icon: PhoneCall,
          color: "text-rose-600 bg-rose-500/10 border-rose-500/20",
        },
        {
          title: "Reports & Prescription Summary Abroad",
          description:
            "Photos and summaries of doctor prescriptions and diagnostic lab reports are sent directly to your WhatsApp so you can track recovery.",
          icon: FileText,
          color: "text-amber-600 bg-amber-500/10 border-amber-500/20",
        },
        {
          title: "Specialist Doctor Selection Guidance",
          description:
            "Unbiased clinical guidance to help match symptoms with the right specialist (Medicine, Cardiology, Gynecology, or Orthopedics).",
          icon: CheckCircle2,
          color: "text-indigo-600 bg-indigo-500/10 border-indigo-500/20",
        },
      ]
    : [
    {
      title: "দালালমুক্ত অফিসিয়াল চেম্বার সিরিয়াল",
      description:
        "ফেনী সদরের শীর্ষ বিশেষজ্ঞ চিকিৎসকদের চেম্বারে অফিসিয়াল সিরিয়াল ব্যবস্থা করা হয়। কোনো প্রকার বাড়তি কমিশন বা দালাল চক্রের হয়রানি ছাড়া সঠিক ভিজিট ফি ও সিরিয়াল নিশ্চিত করা হয়।",
      icon: ShieldCheck,
      color: "text-emerald-600 bg-emerald-500/10 border-emerald-500/20",
    },
    {
      title: "১০-৩০% মেম্বার ছাড় (ফেনী সদর পার্টনার সেন্টারে)",
      description:
        "হেলথ ক্লাবের সাথে চুক্তিবদ্ধ ফেনী সদরের শীর্ষ পার্টনার হাসপাতাল ও ডায়াগনস্টিক সেন্টারে সব ধরনের প্যাথলজি, বায়োকেমিস্ট্রি, এক্স-রে, ইউএসজি ও প্রয়োজনীয় টেস্টে ১০-৩০% মেম্বার ডিসকাউন্ট সুবিধা।",
      icon: BadgePercent,
      color: "text-primary bg-primary/10 border-primary/20",
    },
    {
      title: "বয়োজ্যেষ্ঠ পিতা-মাতার বিশেষ অগ্রাধিকার",
      description:
        "প্রবীণ বাবা-মা একা হাসপাতালে গেলে লম্বা লাইনে দাঁড়িয়ে থাকার কষ্ট কমাতে পার্টনার সেন্টারে দ্রুত টেস্ট সম্পন্ন এবং অগ্রাধিকারমূলক ড্রিল নিশ্চিত করার সমন্বয়।",
      icon: Users,
      color: "text-sky-600 bg-sky-500/10 border-sky-500/20",
    },
    {
      title: "২৪/৭ জরুরি রক্ত ও অ্যাম্বুলেন্স সমন্বয়",
      description:
        "প্রবাসে থাকা অবস্থায় পরিবারে যেকোনো আকস্মিক মেডিকেল জরুরি প্রয়োজনে ফেনীর ভেরিফাইড রক্তদাতা তালিকা ও ২৪/৭ অ্যাম্বুলেন্স সেবা সমন্বয়ে দ্রুত সহায়তা।",
      icon: PhoneCall,
      color: "text-rose-600 bg-rose-500/10 border-rose-500/20",
    },
    {
      title: "রিপোর্ট ও প্রেসক্রিপশনের সারসংক্ষেপ প্রবাসে",
      description:
        "ডাক্তার দেখানোর পর প্রেসক্রিপশন ও টেস্টের রিপোর্টের ছবি বা তথ্য হোয়াটসঅ্যাপে সরাসরি প্রবাসে থাকা সদস্যের কাছে পাঠিয়ে দেওয়া হয়, যাতে রোগীর অবস্থা সহজে ট্র্যাক করা যায়।",
      icon: FileText,
      color: "text-amber-600 bg-amber-500/10 border-amber-500/20",
    },
    {
      title: "সঠিক চিকিৎসা বিশেষজ্ঞ নির্বাচন গাইডেন্স",
      description:
        "রোগের লক্ষণ অনুযায়ী কোনো বিশেষজ্ঞ ডাক্তার (মেডিসিন, কার্ডিওলজি, গাইনী বা অর্থোপেডিক) দেখানো প্রয়োজন, সে বিষয়ে হেলথ ক্লাব টিম নিরপেক্ষ ও সঠিক তথ্য দিয়ে সহায়তা করে।",
      icon: CheckCircle2,
      color: "text-indigo-600 bg-indigo-500/10 border-indigo-500/20",
    },
  ];

  return (
    <section className="py-12 sm:py-16 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="inline-block text-xs font-bold text-emerald-600 tracking-widest uppercase bg-emerald-500/10 px-3.5 py-1 rounded-full border border-emerald-500/20 mb-2 sm:mb-2.5">
            {isEn ? "Probashi Privileges & Benefits" : "প্রবাসী প্রিভিলেজ ও সুবিধা"}
          </span>
          <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-bold text-secondary dark:text-white">
            {isEn
              ? "Why Expatriates Trust Health Club"
              : "কেন প্রবাসীরা হেলথ ক্লাবের ওপর আস্থা রাখেন?"}
          </h2>
          <p className="text-xs sm:text-sm text-muted-foreground">
            {isEn
              ? "So distance never becomes a barrier to healthcare — Health Club serves as a trusted health companion for your family in Feni."
              : "দূরত্ব যাতে চিকিৎসার প্রতিবন্ধকতা না হয় — আপনার পরিবারের পাশে একজন বিশ্বস্ত স্বাস্থ্য সহযোগীর মতো হেলথ ক্লাব দায়িত্ব পালন করে।"}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((benefit) => {
            const Icon = benefit.icon;
            return (
              <div
                key={benefit.title}
                className="rounded-3xl border border-border/80 bg-card p-6 space-y-3 shadow-xs hover:border-primary/40 transition-colors"
              >
                <div className={`p-3 rounded-2xl border w-fit ${benefit.color}`}>
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="font-heading text-lg font-bold text-secondary dark:text-white">
                  {benefit.title}
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
