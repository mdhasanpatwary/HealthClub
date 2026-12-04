import { MedicineSideEffects } from "@/types/medicineGuide";
import { AlertCircle, AlertOctagon, Ban, Shuffle } from "lucide-react";

interface MedicineSideEffectsSectionProps {
  sideEffects: MedicineSideEffects;
  contraindications: string[];
  drugInteractions: string[];
  locale?: "bn" | "en";
}

export function MedicineSideEffectsSection({
  sideEffects,
  contraindications,
  drugInteractions,
  locale = "bn",
}: MedicineSideEffectsSectionProps) {
  const isEn = locale === "en";
  const commonList = isEn ? sideEffects.commonEn || [] : sideEffects.commonBn;
  const severeList = isEn ? sideEffects.rareOrSevereEn || [] : sideEffects.rareOrSevereBn;

  return (
    <section className="space-y-6 my-8">
      <div>
        <h2 className="font-heading text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
          <AlertCircle className="h-5 w-5 text-amber-500" />
          {isEn
            ? "Side Effects & Risk Management"
            : "পার্শ্বপ্রতিক্রিয়া ও ঝুঁকি ব্যবস্থাপনা (Side Effects & Warnings)"}
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
          {isEn
            ? "Every medication may have potential side effects. Mild symptoms usually resolve over time, but severe reactions require urgent medical care."
            : "যেকোনো ওষুধেরই কিছু সম্ভাব্য পার্শ্বপ্রতিক্রিয়া থাকতে পারে। সাধারণ লক্ষণগুলো সময়ের সাথে কমে যায়, তবে মারাত্মক লক্ষণ দেখা দিলে জরুরি চিকিৎসা আবশ্যক।"}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Common side effects */}
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-card p-5 space-y-3">
          <div className="flex items-center gap-2 text-slate-900 dark:text-slate-100 font-bold text-base">
            <span className="h-2 w-2 rounded-full bg-amber-500" />
            <h3>{isEn ? "Common / Mild Side Effects" : "সাধারণ পার্শ্বপ্রতিক্রিয়া (Common / Mild)"}</h3>
          </div>
          <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
            {commonList.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="text-amber-600 dark:text-amber-400 font-bold">•</span>
                <span className="leading-relaxed">
                  {item}
                  {!isEn && sideEffects.commonEn?.[idx] && (
                    <span className="block text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                      {sideEffects.commonEn[idx]}
                    </span>
                  )}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Severe side effects */}
        <div className="rounded-xl border border-red-500/30 bg-red-500/5 p-5 space-y-3">
          <div className="flex items-center gap-2 text-red-700 dark:text-red-400 font-bold text-base">
            <AlertOctagon className="h-5 w-5" />
            <h3>
              {isEn
                ? "Urgent Warning Signs (Seek Immediate Doctor)"
                : "জরুরি সতর্কবার্তা ও মারাত্মক লক্ষণ (Seek Immediate Doctor)"}
            </h3>
          </div>
          <ul className="space-y-2 text-sm text-red-950 dark:text-red-200">
            {severeList.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="text-red-500 font-bold">!</span>
                <span className="leading-relaxed">
                  {item}
                  {!isEn && sideEffects.rareOrSevereEn?.[idx] && (
                    <span className="block text-[11px] text-red-800/80 dark:text-red-300/80 mt-0.5">
                      {sideEffects.rareOrSevereEn[idx]}
                    </span>
                  )}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Contraindications & Interactions */}
      {(contraindications.length > 0 || drugInteractions.length > 0) && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
          {contraindications.length > 0 && (
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-card p-5 space-y-3">
              <div className="flex items-center gap-2 text-slate-900 dark:text-slate-100 font-bold text-base">
                <Ban className="h-5 w-5 text-rose-500" />
                <h3>{isEn ? "Contraindications (Who Should Avoid)" : "যাদের জন্য সেবন নিষেধ (Contraindications)"}</h3>
              </div>
              <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
                {contraindications.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-rose-500 shrink-0 mt-2" />
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {drugInteractions.length > 0 && (
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-card p-5 space-y-3">
              <div className="flex items-center gap-2 text-slate-900 dark:text-slate-100 font-bold text-base">
                <Shuffle className="h-5 w-5 text-indigo-500" />
                <h3>{isEn ? "Drug Interactions" : "অন্যান্য ওষুধের সাথে প্রতিক্রিয়া (Drug Interactions)"}</h3>
              </div>
              <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
                {drugInteractions.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-indigo-500 shrink-0 mt-2" />
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </section>
  );
}

