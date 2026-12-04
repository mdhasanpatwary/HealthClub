import { Package, Check, AlertTriangle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export function MedicineHomeBoxGuide({ locale = "bn" }: { locale?: "bn" | "en" }) {
  const isEn = locale === "en";
  const homeBoxItems = isEn
    ? [
        {
          category: "Fever & Mild Pain",
          items: [
            "Paracetamol 500mg tablets (for adults)",
            "Pediatric Paracetamol syrup (120mg/5ml) & measuring dropper",
          ],
          note: "Consult a doctor if fever exceeds 101°F",
        },
        {
          category: "Diarrhea & Dehydration",
          items: ["ORS / Orsaline-N (5–10 packets)", "Clean 500ml measuring bottle"],
          note: "Always dissolve in 500ml boiled & cooled water",
        },
        {
          category: "Acidity & Indigestion",
          items: ["Antacid Plus syrup or chewable tablets", "PPI Omeprazole 20mg capsules"],
          note: "Do not take PPIs continuously for over 14 days without advice",
        },
        {
          category: "Allergy & Nasal Congestion",
          items: ["Fexofenadine 120mg or Bilastine 20mg", "Normal saline nasal drops"],
          note: "Keep non-sedating antihistamines on hand",
        },
        {
          category: "Cuts & Minor First Aid",
          items: ["Povidone-iodine 1% solution or ointment", "Sterile gauze bandages, cotton & micropore tape"],
          note: "Wash wounds with clean water before applying antiseptic",
        },
        {
          category: "Home Medical Devices",
          items: ["Digital clinical thermometer", "Digital blood pressure monitor (for seniors)"],
          note: "Sanitize thermometer tip with alcohol swab after use",
        },
      ]
    : [
        {
          category: "প্রাথমিক জ্বর ও ব্যথা",
          items: ["প্যারাসিটামল ৫০০ মিগ্রা ট্যাবলেট (প্রাপ্তবয়স্কদের জন্য)", "বাচ্চাদের প্যারাসিটামল সিরাপ (১২০ মিগ্রা/৫ মিলি) ও ড্রপার"],
          note: "জ্বর ১০১° এর বেশি হলে চিকিৎসকের পরামর্শ নিন",
        },
        {
          category: "ডায়রিয়া ও পানিশূন্যতা",
          items: ["ওরস্যালাইন-এন (৫-১০টি প্যাকেট)", "৫০ মিলি পরিমাপের চামচ বা গ্লাস"],
          note: "সর্বদা ৫০০ মিলি ফুটানো ঠান্ডা পানিতে গুলবেন",
        },
        {
          category: "গ্যাস্ট্রিক ও বদহজম",
          items: ["অ্যান্টাসিড প্লাস সিরাপ বা চিউয়েবল ট্যাবলেট", "পিপিআই ওমিপ্রাজল ২০ মিগ্রা ক্যাপসুল"],
          note: "টানা ১৪ দিনের বেশি গ্যাস্ট্রিকের ওষুধ খাওয়া নিষেধ",
        },
        {
          category: "অ্যালার্জি ও সর্দি",
          items: ["ফেক্সো ১২০ মিগ্রা বা বিলাস্টিন ২০ মিগ্রা ট্যাবলেট", "নরমাল স্যালাইন ন্যাজাল ড্রপস (নাক বন্ধ হলে)"],
          note: "ঘুম ঘুম ভাব তৈরি করে না এমন নন-সিডেটিং ওষুধ রাখুন",
        },
        {
          category: "কাটা-ছেঁড়া ও ফার্স্ট এইড",
          items: ["পোভিডন আয়োডিন ১% দ্রবণ বা মলম", "জীবাণুমুক্ত গজ ব্যান্ডেজ, তুলা ও মাইক্রোপোর টেপ"],
          note: "আহত স্থান পরিষ্কার পানি দিয়ে ধুয়ে আয়োডিন লাগান",
        },
        {
          category: "মেডিকেল ডিভাইস",
          items: ["ডিজিটাল থার্মোমিটার (শরীরের তাপমাত্রা মাপার জন্য)", "রক্তচাপ মাপার ডিজিটাল বিপি মেশিন (বয়স্কদের পরিবারে)"],
          note: "থার্মোমিটার ব্যবহারের পর অ্যালকোহল প্যাড দিয়ে মুছুন",
        },
      ];

  return (
    <section className="space-y-4 my-8">
      <div className="space-y-1">
        <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary uppercase">
          <Package className="h-4 w-4" />
          <span>{isEn ? "Family Preparedness" : "পারিবারিক প্রস্তুতি"}</span>
        </div>
        <h2 className="font-heading text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100">
          {isEn
            ? "Essential Home First-Aid & Medicine Box Checklist"
            : "ঘরে ফার্স্ট এইড ও প্রাথমিক মেডিসিন বক্সে কী কী থাকা আবশ্যক? (Home First Aid Checklist)"}
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          {isEn
            ? "Keep a safe OTC medicine box at home to handle sudden late-night or holiday minor illnesses."
            : "হঠাৎ গভীর রাতে বা ছুটির দিনে পরিবারে প্রাথমিক অসুস্থতায় জরুরি পরিস্থিতি সামাল দিতে প্রতিটি ঘরে একটি সুরক্ষিত ওটিসি মেডিসিন বক্স রাখা প্রয়োজন।"}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {homeBoxItems.map((box, idx) => (
          <Card key={idx} className="border border-slate-200 dark:border-slate-800 bg-card">
            <CardContent className="p-4 sm:p-5 space-y-3">
              <h3 className="font-heading text-sm font-bold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-primary shrink-0" />
                <span>{box.category}</span>
              </h3>
              <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
                {box.items.map((item, i) => (
                  <li key={i} className="flex items-start gap-1.5">
                    <Check className="h-3.5 w-3.5 text-primary shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-2 border-t border-slate-100 dark:border-slate-800/80">
                <p className="text-[11px] text-slate-500 dark:text-slate-400 flex items-start gap-1">
                  <span className="text-amber-500 font-bold shrink-0">{isEn ? "Tip:" : "টিপ:"}</span>
                  <span>{box.note}</span>
                </p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="rounded-xl border border-amber-500/30 bg-amber-500/5 p-4 flex items-start gap-3">
        <AlertTriangle className="h-5 w-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
        <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
          {isEn ? (
            <>
              <strong className="text-slate-900 dark:text-slate-100">Medicine Box Caution:</strong> Always keep the medicine box out of reach of children. Check expiry dates every 3 months and never store leftover antibiotics.
            </>
          ) : (
            <>
              <strong className="text-slate-900 dark:text-slate-100">মেডিসিন বক্সের সতর্কতা:</strong> ওষুধের বক্সটি অবশ্যই শিশুদের নাগালের বাইরে উঁচু স্থানে রাখুন। প্রতি ৩ মাস পরপর বক্সের ওষুধের মেয়াদ (Expiry Date) পরীক্ষা করুন এবং কোনো অ্যান্টিবায়োটিক অবশিষ্ট থাকলে তা বক্সে জমিয়ে রাখবেন না।
            </>
          )}
        </p>
      </div>
    </section>
  );
}
