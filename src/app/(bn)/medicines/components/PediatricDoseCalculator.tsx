"use client";

import { useState } from "react";
import { AlertCircle, Baby } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { toBanglaNums } from "@/lib/utils";
import { toAsciiDigits } from "@/lib/seo/bilingualProfileHelper";

export function PediatricDoseCalculator({ locale = "bn" }: { locale?: "bn" | "en" }) {
  const isEn = locale === "en";
  const [weightKg, setWeightKg] = useState<string>(isEn ? "10" : "১০");

  const parsedWeight = parseFloat(toAsciiDigits(weightKg));
  const isValid = !isNaN(parsedWeight) && parsedWeight >= 3 && parsedWeight <= 40;
  const fmt = (val: string | number) => (isEn ? String(val) : toBanglaNums(val));

  // WHO / BNF Pediatric Paracetamol formula: 10 to 15 mg/kg per dose (mean 12.5 mg/kg)
  // Standard BD Syrup: 120 mg / 5 ml = 24 mg per ml
  // Min dose (10 mg/kg): (parsedWeight * 10) / 24 ml
  // Max dose (15 mg/kg): (parsedWeight * 15) / 24 ml
  const minMg = isValid ? Math.round(parsedWeight * 10) : 0;
  const maxMg = isValid ? Math.round(parsedWeight * 15) : 0;
  const minMl = isValid ? ((parsedWeight * 10) / 24).toFixed(1) : "0";
  const maxMl = isValid ? ((parsedWeight * 15) / 24).toFixed(1) : "0";

  // In standard 5ml teaspoons
  const minTsp = isValid ? (parseFloat(minMl) / 5).toFixed(1) : "0";
  const maxTsp = isValid ? (parseFloat(maxMl) / 5).toFixed(1) : "0";

  // Max 24h dose (60 mg/kg max)
  const maxDailyMg = isValid ? Math.round(parsedWeight * 60) : 0;
  const maxDailyMl = isValid ? (maxDailyMg / 24).toFixed(0) : "0";

  return (
    <Card className="border-2 border-primary/30 bg-gradient-to-br from-primary/5 via-card to-card overflow-hidden shadow-xs my-8">
      <CardContent className="p-5 sm:p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="p-2.5 rounded-xl bg-primary/10 text-primary">
              <Baby className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-heading text-lg font-bold text-slate-900 dark:text-slate-100">
                {isEn
                  ? "Pediatric Paracetamol Syrup Dose Calculator (by Weight)"
                  : "শিশুর ওজন অনুযায়ী প্যারাসিটামল সিরাপ ডোজ ক্যালকুলেটর"}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {isEn
                  ? "WHO-approved clinical formula for 120 mg / 5 ml syrup (Napa, Ace)"
                  : "১২০ মিগ্রা / ৫ মিলি সিরাপের (নাপা, এইস সিরাপ) বিশ্ব স্বাস্থ্য সংস্থা অনুমোদিত ক্লিনিক্যাল ফর্মুলা"}
              </p>
            </div>
          </div>
          <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20 shrink-0 self-start sm:self-auto">
            {isEn ? "10–15 mg/kg/dose" : "১০-১৫ মিগ্রা/কেজি/ডোজ"}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-center">
          {/* Input side */}
          <div className="space-y-2 md:col-span-1">
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
              {isEn ? "Child's Weight (kg):" : "শিশুর সঠিক ওজন (কেজি / kg):"}
            </label>
            <div className="relative">
              <Input
                type="number"
                min="3"
                max="40"
                step="0.5"
                value={weightKg}
                onChange={(e) => setWeightKg(e.target.value)}
                placeholder={isEn ? "e.g. 10" : "যেমন: ১০"}
                className="text-lg font-bold pr-12 rounded-xl border-slate-300 dark:border-slate-700"
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400">
                {isEn ? "kg" : "কেজি (kg)"}
              </span>
            </div>
            <p className="text-[11px] text-slate-500">
              {isEn ? "Enter weight between 3 and 40 kg." : "৩ থেকে ৪০ কেজির মধ্যে ওজন প্রদান করুন।"}
            </p>
          </div>

          {/* Result side */}
          <div className="md:col-span-2 rounded-xl border border-primary/20 bg-primary/10 p-4 space-y-3">
            {isValid ? (
              <>
                <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-400">
                  <span>
                    {isEn ? "Safe single dose:" : "প্রতিটি একক ডোজের নিরাপদ মাত্রা (একবারে):"}
                  </span>
                  <span className="font-semibold text-primary">
                    {isEn ? "Every 4–6 hours" : "প্রতি ৪-৬ ঘণ্টা অন্তর"}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-1">
                  <div className="bg-card p-3 rounded-lg border border-slate-200 dark:border-slate-800 text-center">
                    <span className="text-xs text-slate-500 block">
                      {isEn ? "Syrup Volume (ml)" : "সিরাপের পরিমাণ (মিলি)"}
                    </span>
                    <strong className="text-xl font-heading text-primary font-black">
                      {fmt(minMl)} - {fmt(maxMl)} {isEn ? "ml" : "মিলি"}
                    </strong>
                    <span className="text-[11px] text-slate-500 block">
                      ({fmt(minMg)}-{fmt(maxMg)} {isEn ? "mg" : "মিগ্রা"})
                    </span>
                  </div>

                  <div className="bg-card p-3 rounded-lg border border-slate-200 dark:border-slate-800 text-center">
                    <span className="text-xs text-slate-500 block">
                      {isEn ? "Teaspoons (5 ml spoon)" : "চা চামচে পরিমাণ (৫ মিলি চামচ)"}
                    </span>
                    <strong className="text-xl font-heading text-slate-900 dark:text-slate-100 font-black">
                      {fmt(minTsp)} - {fmt(maxTsp)} {isEn ? "tsp" : "চামচ"}
                    </strong>
                    <span className="text-[11px] text-slate-500 block">
                      {isEn ? "(Measuring cup preferred)" : "(পরিমাপক ক্যাপ ব্যবহার শ্রেয়)"}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between text-[11px] text-slate-600 dark:text-slate-400 pt-1 border-t border-primary/20">
                  <span>
                    {isEn ? (
                      <>Max 24h safe limit: <strong>{fmt(maxDailyMl)} ml</strong> (max 4 doses)</>
                    ) : (
                      <>২৪ ঘণ্টায় সর্বোচ্চ নিরাপদ মাত্রা: <strong>{toBanglaNums(maxDailyMl)} মিলি</strong> (বা ৪ বার)</>
                    )}
                  </span>
                  <span className="text-amber-700 dark:text-amber-400 font-semibold">
                    {isEn ? "Do not repeat before 4 hours" : "৪ ঘণ্টার পূর্বে পুনরাবৃত্তি নিষেধ"}
                  </span>
                </div>
              </>
            ) : (
              <div className="text-center py-4 text-xs text-slate-500">
                {isEn
                  ? "Enter a child's weight between 3 and 40 kg to calculate the dose."
                  : "সঠিক ডোজ দেখতে শিশুর ওজন ৩ থেকে ৪০ কেজির মধ্যে লিখুন।"}
              </div>
            )}
          </div>
        </div>

        <div className="rounded-xl bg-slate-100 dark:bg-slate-900 p-3 flex items-start gap-2.5 text-xs text-slate-600 dark:text-slate-400">
          <AlertCircle className="h-4 w-4 text-amber-500 shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            {isEn ? (
              <>
                <strong>Pediatric Safety Warning:</strong> Never give any medication to infants under 3 months without a doctor&apos;s prescription. Consult a pediatrician immediately if fever exceeds 102°F or lasts more than 3 days.
              </>
            ) : (
              <>
                <strong>জরুরি শিশু সতর্কতা:</strong> শিশুর বয়স ৩ মাসের কম হলে ডাক্তারের প্রেসক্রিপশন ছাড়া কখনোই কোনো ওষুধ দেবেন না। শিশুর জ্বর ১০২° ফারেনহাইটের বেশি হলে বা ৩ দিনের বেশি স্থায়ী হলে অবিলম্বে শিশু বিশেষজ্ঞ দেখান।
              </>
            )}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
