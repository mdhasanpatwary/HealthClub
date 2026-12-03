import {
  Percent,
  UserCheck,
  Ambulance,
  Zap,
  HelpCircle,
} from "lucide-react";

interface BenefitCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  badge?: string;
}

function BenefitCard({ icon, title, description, badge }: BenefitCardProps) {
  return (
    <div className="p-5 rounded-2xl bg-card border border-border/80 shadow-xs hover:border-primary/40 transition-all">
      <div className="flex items-start gap-4">
        <div className="size-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
          {icon}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="text-sm font-bold text-foreground">{title}</h3>
            {badge && (
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-primary/15 text-primary">
                {badge}
              </span>
            )}
          </div>
          <p className="text-xs text-muted-foreground leading-relaxed">{description}</p>
        </div>
      </div>
    </div>
  );
}

const FAQS = [
  {
    q: "পূর্বে অ্যাপ ইনস্টলের পপআপ কেটে দিলে আবার কীভাবে ইনস্টল করব?",
    a: "আপনি যেকোনো সময় এই পেইজে (healthclubfeni.com/install) এসে 'অ্যাপ ইনস্টল করুন' বাটনে ক্লিক করলেই অ্যাপটি ইনস্টল হয়ে যাবে। এছাড়াও ক্রোম ব্রাউজারের উপরের ৩-ডট মেনু (⋮) থেকে 'Install app' অথবা আইফোনে Safari-এর শেয়ার অপশন থেকে 'Add to Home Screen' চাপলেই পুনরায় ইনস্টল করতে পারবেন।",
  },
  {
    q: "অ্যাপটির সাইজ কত? আমার ফোনের মেমোরি কি বেশি লাগবে?",
    a: "হেলথ ক্লাব অ্যাপটি একটি আধুনিক প্রগ্রেসিভ ওয়েব অ্যাপ (PWA)। এর সাইজ ২ মেগাবাইটেরও কম! এটি আপনার ফোনে কোনো ভারী স্পেস বা স্টোরেজ দখল করে না এবং ফোনের গতি মোটেও কমায় না।",
  },
  {
    q: "গুগল প্লে-স্টোর বা অ্যাপল অ্যাপ স্টোরে কি এটি পাওয়া যাবে?",
    a: "প্লে-স্টোরে গিয়ে সার্চ করার বা বড় বড় ফাইল ডাউনলোড করার কোনো ঝামেলা নেই। ব্রাউজার থেকেই এটি সরাসরি ১-ট্যাপে ইনস্টল হয়ে যায় এবং গুগল প্লে-স্টোর অ্যাপের মতোই হোম স্ক্রিনে আইকন হিসেবে কাজ করে।",
  },
  {
    q: "হেলথ ক্লাব মোবাইল অ্যাপ ব্যবহার করা কি সম্পূর্ণ ফ্রি?",
    a: "হ্যাঁ, অ্যাপ ডাউনলোড ও ইনস্টল করা সম্পূর্ণ বিনামূল্যে। স্বাস্থ্য তথ্য দেখা, ডাক্তারদের সিরিয়াল নম্বর নেওয়া, জরুরি অ্যাম্বুলেন্স ও ব্লাড ডোনার খোঁজা সম্পূর্ণ ফ্রি।",
  },
  {
    q: "হাসপাতাল বা ল্যাবে ১০-৩০% মেম্বার ছাড় কীভাবে পাব?",
    a: "হেলথ ক্লাব ডিজিটাল মেম্বারশিপ কার্ড দেখালেই ফেনী সদরের নির্ধারিত পার্টনার হাসপাতাল ও ডায়াগনস্টিক ল্যাবগুলোতে যেকোনো প্যাথলজিক্যাল ও ডায়াগনস্টিক টেস্টে সরাসরি ১০-৩০% বিশেষ ছাড় পাওয়া যায়।",
  },
];

export function InstallAppFaq() {
  return (
    <section className="py-12 sm:py-16 max-w-4xl mx-auto px-4 sm:px-6">
      {/* Benefits Heading */}
      <div className="text-center mb-8">
        <h2 className="text-xl sm:text-2xl font-extrabold text-foreground tracking-tight">
          কেন হেলথ ক্লাব অ্যাপ ইনস্টল করবেন?
        </h2>
        <p className="text-xs sm:text-sm text-muted-foreground mt-1.5 max-w-lg mx-auto">
          জরুরি স্বাস্থ্য প্রয়োজন ও চিকিৎসার যাবতীয় সুবিধা সরাসরি আপনার হাতের মুঠোয়।
        </p>
      </div>

      {/* Benefits Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-14">
        <BenefitCard
          icon={<Percent className="size-5" />}
          title="১০-৩০% হাসপাতাল ও ল্যাব ছাড়"
          badge="মেম্বার বেনিফিট"
          description="ফেনী সদরের চুক্তিবদ্ধ পার্টনার হাসপাতাল ও ডায়াগনস্টিক সেন্টারে মেম্বারদের জন্য ১০-৩০% বিশেষ ছাড়।"
        />
        <BenefitCard
          icon={<UserCheck className="size-5" />}
          title="বিশেষজ্ঞ ডাক্তার ও চেম্বার শিডিউল"
          badge="ফেনী সদর"
          description="ফেনীর বিশেষজ্ঞ ডাক্তারদের চেম্বারের ঠিকানা, সময়সূচি এবং সরাসরি সিরিয়ালের হটলাইন নম্বর।"
        />
        <BenefitCard
          icon={<Ambulance className="size-5" />}
          title="২৪/৭ জরুরি সেবা ও ব্লাড ডোনার"
          badge="জরুরি হটলাইন"
          description="রাত-দিন যেকোনো জরুরি মুহূর্তে অ্যাম্বুলেন্স ড্রাইভার ও রক্তদাতাদের সাথে দ্রুত যোগাযোগের ডিরেক্টরি।"
        />
        <BenefitCard
          icon={<Zap className="size-5" />}
          title="বিদ্যুতগতির লোডিং ও অফলাইন অ্যাক্সেস"
          badge="&lt; ২ MB"
          description="স্লো ইন্টারনেটেও দ্রুত ওপেন হয়। পূর্বে দেখা তথ্য অফলাইনেও যেকোনো সময় এক্সেস করা যায়।"
        />
      </div>

      {/* FAQ Section */}
      <div className="pt-8 border-t border-border/80">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-muted text-muted-foreground mb-2">
            <HelpCircle className="size-3.5" />
            <span>সচরাচর জিজ্ঞাসা</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-foreground tracking-tight">
            অ্যাপ ইনস্টল সংক্রান্ত সাধারণ প্রশ্নোত্তর
          </h2>
        </div>

        <div className="space-y-3.5">
          {FAQS.map((faq, idx) => (
            <div
              key={idx}
              className="p-4 sm:p-5 rounded-2xl bg-card border border-border/70 shadow-xs"
            >
              <h3 className="text-sm font-bold text-foreground mb-1.5 flex items-start gap-2">
                <span className="text-primary font-extrabold">Q.</span>
                <span>{faq.q}</span>
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed pl-5">
                {faq.a}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

