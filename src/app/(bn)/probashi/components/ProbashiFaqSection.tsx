import { ChevronDown } from "lucide-react";

export const PROBASHI_FAQS = [
  {
    question: "প্রবাস থেকে আমি কীভাবে পরিবারের জন্য ডাক্তার সিরিয়াল বুক করব?",
    answer:
      "খুবই সহজ। হেলথ ক্লাবের ডেডিকেটেড হোয়াটসঅ্যাপ নম্বরে (+8801886763849) মেসেজ পাঠিয়ে অথবা এই পেজের ফর্মটি পূরণ করে রোগীর নাম, বয়স ও শারীরিক সমস্যার বিবরণ দিন। আমাদের প্রতিনিধি দল ফেনী সদরের কাঙ্ক্ষিত বিশেষজ্ঞ ডাক্তারের চেম্বারে যোগাযোগ করে কনফার্ম সিরিয়াল টোকেন আপনাকে হোয়াটসঅ্যাপে পাঠিয়ে দেবে।",
  },
  {
    question: "ডাক্তার সিরিয়াল ম্যানেজ করার জন্য হেলথ ক্লাব কি কোনো আলাদা ফি নেয়?",
    answer:
      "না, ডাক্তার সিরিয়াল বুকিং সেবার জন্য হেলথ ক্লাব কোনো প্রকার বাড়তি চার্জ বা গোপন কমিশন নেয় না। চিকিৎসকের নির্ধারিত চেম্বার ভিজিট ফি রোগী সরাসরি চেম্বারের কাউন্টারে জমা দেবেন।",
  },
  {
    question: "পার্টনার হাসপাতাল ও ডায়াগনস্টিক্সে ১০-৩০% মেম্বার ছাড় কীভাবে নিশ্চিত হবে?",
    answer:
      "রোগী বা তার পরিবার হেলথ ক্লাবের ডিজিটাল মেম্বার কার্ড দেখালে অথবা আমাদের রেফারেন্সে ফেনী সদরের চুক্তিবদ্ধ পার্টনার ডায়াগনস্টিক ল্যাবগুলোতে গেলে সব ধরনের রক্ত পরীক্ষা, এক্স-রে, ইউএসজি ও প্রয়োজনীয় টেস্টে ১০-৩০% মেম্বার ছাড় উপভোগ করতে পারবেন।",
  },
  {
    question: "দাগনভূঞা, সোনাগাজী বা অন্যান্য উপজেলার রোগীরা কি এই সুবিধা পাবেন?",
    answer:
      "হ্যাঁ। রোগী ফেনী জেলার যেকোনো উপজেলাতেই থাকুন না কেন, প্রবাস থেকে আপনি সিরিয়াল বুক করতে পারবেন। হেলথ ক্লাবের চুক্তিবদ্ধ পার্টনার চিকিৎসাকেন্দ্রগুলো ফেনী সদরে অবস্থিত হওয়ায় রোগীকে ফেনী সদরের নির্ধারিত পার্টনার ক্লিনিকে পাঠানো হবে এবং সেখানে সব মেম্বার সুবিধা পাবেন।",
  },
  {
    question: "বয়স্ক পিতা-মাতা একা হাসপাতালে গেলে কী ধরনের অগ্রাধিকার (Priority) পাবেন?",
    answer:
      "বয়োজ্যেষ্ঠ ব্যক্তিরা যাতে হাসপাতালের দীর্ঘ লাইনে ভিড় ও জটিলতার শিকার না হন, সেজন্য আমাদের টিম সংশ্লিষ্ট পার্টনার সেন্টারের হেল্পডেস্কে আগে থেকেই সমন্বয় করে রাখে। ফলে টেস্ট বা ভিজিটের ক্ষেত্রে তারা দ্রুত ও সম্মানজনক সেবা পান।",
  },
  {
    question: "টেস্ট রিপোর্ট বা ডাক্তারের ব্যবস্থাপত্র আমি প্রবাসে কীভাবে দেখতে পাব?",
    answer:
      "ডাক্তার দেখানো এবং টেস্টের পর প্রেসক্রিপশন ও রিপোর্টের ছবি বা তথ্য হোয়াটসঅ্যাপের মাধ্যমে প্রবাসে থাকা স্বজনের কাছে পাঠিয়ে দেওয়া হয়, যাতে প্রবাসে বসেও চিকিৎসার অগ্রগতি নিয়ে সম্পূর্ণ নিশ্চিত থাকতে পারেন।",
  },
];

export function ProbashiFaqSection() {
  return (
    <section id="probashi-faq" className="py-12 sm:py-16 bg-muted/20 border-b border-border/50">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-2">
          <span className="inline-block text-xs font-bold text-primary tracking-widest uppercase bg-primary/10 px-3.5 py-1 rounded-full border border-primary/20 mb-2 sm:mb-2.5">
            জিজ্ঞাসা ও উত্তর
          </span>
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-secondary dark:text-white">
            প্রবাসী সেবা সংক্রান্ত সাধারণ প্রশ্নোত্তর (FAQ)
          </h2>
          <p className="text-xs sm:text-sm text-muted-foreground">
            প্রবাস থেকে পরিবারের চিকিৎসা সমন্বয় সম্পর্কে সচরাচর জিজ্ঞাসিত প্রশ্নগুলোর স্পষ্ট উত্তর নিচে দেওয়া হলো।
          </p>
        </div>

        <div className="space-y-4">
          {PROBASHI_FAQS.map((faq, idx) => (
            <details
              key={idx}
              className="group border border-border/80 rounded-2xl bg-card hover:bg-muted/30 transition-colors overflow-hidden"
            >
              <summary className="w-full flex justify-between items-center p-5 text-left font-heading font-bold text-secondary dark:text-white text-base md:text-lg focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-inset cursor-pointer list-none [&::-webkit-details-marker]:hidden select-none">
                <span>{faq.question}</span>
                <ChevronDown className="h-5 w-5 text-primary shrink-0 transition-transform duration-300 group-open:rotate-180" />
              </summary>
              <div className="border-t border-border/60 p-5 bg-muted/10">
                <p className="text-xs sm:text-sm md:text-base leading-relaxed text-muted-foreground">
                  {faq.answer}
                </p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
