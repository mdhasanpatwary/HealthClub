import { HelpCircle, CheckCircle2 } from "lucide-react";

export function TestsFaqSection() {
  return (
    <section id="tests-faq-section" aria-label="সাধারণ প্রশ্নোত্তর" className="space-y-4">
      <div className="space-y-1">
        <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground flex items-center gap-2">
          <HelpCircle className="h-5 w-5 text-primary" />
          <span>ডায়াগনস্টিক টেস্ট ও পরীক্ষা সংক্রান্ত সাধারণ প্রশ্নোত্তর (FAQ)</span>
        </h2>
        <p className="text-xs sm:text-sm text-muted-foreground">
          ল্যাব টেস্টের পূর্ব প্রস্তুতি, ফাস্টিং ও মেম্বার ছাড় সংক্রান্ত সবচেয়ে বেশি জিজ্ঞাসিত প্রশ্নের চিকিৎসাবিজ্ঞানের উত্তর।
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-2xl border border-border/80 bg-card p-5 space-y-2">
          <h3 className="text-sm font-bold text-foreground flex items-start gap-2">
            <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
            <span>সিবিসি রক্তের পরীক্ষায় কি ফাস্টিং (খালি পেট) থাকতে হয়?</span>
          </h3>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            না, কমপ্লিট ব্লাড কাউন্ট (CBC) টেস্টের জন্য খালি পেটে থাকার কোনো বাধ্যবাধকতা নেই। দিনের যেকোনো সময়ে স্বাভাবিক খাবার খেয়ে রক্ত দেওয়া যায়। তবে সাথে যদি ব্লাড সুগার বা লিপিড প্রোফাইল থাকে, তবে ফাস্টিং আবশ্যক।
          </p>
        </div>

        <div className="rounded-2xl border border-border/80 bg-card p-5 space-y-2">
          <h3 className="text-sm font-bold text-foreground flex items-start gap-2">
            <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
            <span>এমআরআই পরীক্ষার সময় মেটাল বা ধাতব জিনিস কেন নিষিদ্ধ?</span>
          </h3>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            ১.৫ টেসলা এমআরআই মেশিন শক্তিশালী চৌম্বক ক্ষেত্র তৈরি করে। পেসমেকার, কৃত্রিম ধাতব জয়েন্ট, ঘড়ি বা বেল্ট থাকলে তা ম্যাগনেটে আকৃষ্ট হয়ে মারাত্মক দুর্ঘটনার ঝুঁকি তৈরি করে এবং ছবির স্বচ্ছতা নষ্ট করে।
          </p>
        </div>

        <div className="rounded-2xl border border-border/80 bg-card p-5 space-y-2">
          <h3 className="text-sm font-bold text-foreground flex items-start gap-2">
            <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
            <span>হেলথ ক্লাব কার্ডে কোন কোন ডায়াগনস্টিক সেন্টারে মেম্বার ছাড় পাওয়া যায়?</span>
          </h3>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            ফেনী সদরের অনুমোদিত পার্টনার ডায়াগনস্টিক সেন্টার ও হাসপাতালগুলোতে (যেমন: লাইফ কেয়ার, ইমপেরিয়াল নিউরোকেয়ার, নিরাময় ডায়াগনস্টিক, ফেনী ম্যাক্স ও প্যাসিফিক হেলথ কেয়ার) সকল প্যাথলজি ও রেডিওলজি পরীক্ষায় নিশ্চিত ১০-৩০% মেম্বার ছাড় পাওয়া যায়।
          </p>
        </div>

        <div className="rounded-2xl border border-border/80 bg-card p-5 space-y-2">
          <h3 className="text-sm font-bold text-foreground flex items-start gap-2">
            <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
            <span>ইউরিন কালচার টেস্টের আগে অ্যান্টিবায়োটিক বন্ধ রাখা কেন জরুরি?</span>
          </h3>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            অ্যান্টিবায়োটিক চলমান অবস্থায় প্রস্রাবের নমুনা দিলে ওষুধ ব্যাকটেরিয়া মেরে ফেলে বা বৃদ্ধি স্তব্ধ করে দেয়, ফলে কালচার প্লেটে জীবাণু জন্মায় না এবং রিপোর্ট ভুল নেগেটিভ আসার আশঙ্কা তৈরি হয়।
          </p>
        </div>

        <div className="rounded-2xl border border-border/80 bg-card p-5 space-y-2">
          <h3 className="text-sm font-bold text-foreground flex items-start gap-2">
            <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
            <span>EEG টেস্ট করতে কত টাকা লাগে এবং কী কী প্রস্তুতি প্রয়োজন?</span>
          </h3>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            ফেনী সদরে ডিজিটাল ইইজি পরীক্ষার নিয়মিত বাজার খরচ সাধারণত ৳১,৮০০ থেকে ৳২,৮০০ টাকা। হেলথ ক্লাব মেম্বাররা ডিজিটাল কার্ড দেখালে নির্ধারিত ১০-৩০% মেম্বার ছাড় পান। পরীক্ষার আগের রাতে শ্যাম্পু দিয়ে চুল তেলমুক্ত ও পরিষ্কার রাখা আবশ্যক।
          </p>
        </div>

        <div className="rounded-2xl border border-border/80 bg-card p-5 space-y-2">
          <h3 className="text-sm font-bold text-foreground flex items-start gap-2">
            <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
            <span>সিরাম ক্রিয়েটিনিন, জিএফআর ও কোলেস্টেরল পরীক্ষা খরচ কত?</span>
          </h3>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            ফেনীতে সিরাম ক্রিয়েটিনিন টেস্ট খরচ ৳৩৫০-৳৫০০, জিএফআর (eGFR) ৳৪০০-৳৬০০ এবং কোলেস্টেরল ও লিপিড প্রোফাইল টেস্টের নিয়মিত খরচ ৳১,০০০-৳১,৫০০ টাকা। হেলথ ক্লাব মেম্বারশিপে প্রতিটিতে নিশ্চিত ১০-৩০% মেম্বার ছাড় পাওয়া যায়।
          </p>
        </div>

        <div className="rounded-2xl border border-border/80 bg-card p-5 space-y-2">
          <h3 className="text-sm font-bold text-foreground flex items-start gap-2">
            <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
            <span>ইকো টেস্ট, হিস্টোপ্যাথলজি ও বিএমডি পরীক্ষা করতে কত খরচ হয়?</span>
          </h3>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            ২ডি কালার ডপলার ইকো টেস্টে খরচ হয় ৳১,৮০০-৳২,৮০০, হিস্টোপ্যাথলজি বায়োপসিতে ৳১,৫০০-৳৩,০০০ এবং বিএমডি ডেক্সা স্ক্যানে খরচ হয় ৳২,০০০-৳৩,২০০ টাকা। ফেনী সদরের পার্টনার ল্যাবগুলোতে হেলথ ক্লাব মেম্বাররা ১০-৩০% ছাড় পান।
          </p>
        </div>

        <div className="rounded-2xl border border-border/80 bg-card p-5 space-y-2">
          <h3 className="text-sm font-bold text-foreground flex items-start gap-2">
            <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
            <span>ডায়াগনস্টিক টেস্টের আগে কোন কোন পরীক্ষায় ফাস্টিং বাধ্যতামূলক?</span>
          </h3>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            ফাস্টিং ব্লাড সুগার (FBS), লিপিড প্রোফাইল (১০-১২ ঘণ্টা ফাস্টিং), পেটের আল্ট্রাসনোগ্রাম (৬ ঘণ্টা ফাস্টিং), ভিডিও এন্ডোস্কোপি (৮ ঘণ্টা ফাস্টিং) এবং কন্ট্রাস্ট সিটি স্ক্যানের পূর্বে খালি পেটে থাকা অপরিহার্য। তবে সাধারণ সিবিসি, ইসিজি বা ডেঙ্গু টেস্টে ফাস্টিং লাগে না।
          </p>
        </div>

        <div className="rounded-2xl border border-border/80 bg-card p-5 space-y-2">
          <h3 className="text-sm font-bold text-foreground flex items-start gap-2">
            <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
            <span>পেটের আল্ট্রাসনোগ্রামের আগে কেন পানি খেয়ে প্রস্রাবের বেগ রাখতে হয়?</span>
          </h3>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            মূত্রথলি তরল প্রস্রাবে পূর্ণ থাকলে তা সোনোগ্রাফিক উইন্ডো হিসেবে কাজ করে, যার ফলে তলপেটের মূত্রথলি, জরায়ু, ওভারি বা প্রোস্টেটের ছবি নিখুঁত ও পরিষ্কার দেখা যায়।
          </p>
        </div>

        <div className="rounded-2xl border border-border/80 bg-card p-5 space-y-2">
          <h3 className="text-sm font-bold text-foreground flex items-start gap-2">
            <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
            <span>টেস্টের রিপোর্ট কত দ্রুত সরবরাহ করা হয়?</span>
          </h3>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            রুটিন সিবিসি, ব্লাড সুগার, ক্রিয়েটিনিন ও ইসিজির রিপোর্ট সাধারণত ১ থেকে ৪ ঘণ্টার মধ্যে পাওয়া যায়। তবে কালচার ও বায়োপসি পরীক্ষার জন্য যথাক্রমে ৪৮ ঘণ্টা ও ৫-৭ দিন সময় প্রয়োজন।
          </p>
        </div>
      </div>
    </section>
  );
}
