import { Pill, Layers, Package, Thermometer, UserCheck, Utensils } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface MedicineQuickFactsProps {
  therapeuticClassBn: string;
  therapeuticClassEn: string;
  brandNamesBn: string[];
  availableFormsBn: string[];
  foodTimingBn?: string;
  storageInstructionsBn: string;
  lastUpdatedDate: string;
  reviewerBn: string;
  reviewerRoleBn: string;
  locale?: "bn" | "en";
}

export function MedicineQuickFacts({
  therapeuticClassBn,
  therapeuticClassEn,
  brandNamesBn,
  availableFormsBn,
  foodTimingBn,
  storageInstructionsBn,
  lastUpdatedDate,
  reviewerBn,
  reviewerRoleBn,
  locale = "bn",
}: MedicineQuickFactsProps) {
  const isEn = locale === "en";
  return (
    <aside className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-card p-5 sm:p-6 space-y-5 shadow-xs">
      <div className="flex items-center gap-2.5 pb-4 border-b border-slate-200 dark:border-slate-800">
        <div className="p-2 rounded-xl bg-primary/10 text-primary">
          <Pill className="h-5 w-5" />
        </div>
        <div>
          <h3 className="font-heading text-base font-bold text-slate-900 dark:text-slate-100">
            {isEn ? "Drug Overview & Quick Facts" : "ওষুধের সংক্ষিপ্ত পরিচিতি (Drug Overview)"}
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {isEn ? `Last Updated: ${lastUpdatedDate}` : `সর্বশেষ আপডেট: ${lastUpdatedDate}`}
          </p>
        </div>
      </div>

      {/* Therapeutic Class */}
      <div className="space-y-1.5">
        <div className="flex items-center gap-1.5 text-xs font-semibold uppercase text-slate-500 dark:text-slate-400">
          <Layers className="h-3.5 w-3.5 text-primary" />
          <span>{isEn ? "Therapeutic Drug Class" : "থেরাপিউটিক ক্লাস (Drug Class)"}</span>
        </div>
        <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
          {isEn ? therapeuticClassEn : therapeuticClassBn}
        </p>
        {!isEn && (
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {therapeuticClassEn}
          </p>
        )}
      </div>

      {/* Popular Bangladesh Brands */}
      <div className="space-y-2">
        <div className="flex items-center gap-1.5 text-xs font-semibold uppercase text-slate-500 dark:text-slate-400">
          <Package className="h-3.5 w-3.5 text-primary" />
          <span>{isEn ? "Popular Brands in Bangladesh" : "বাংলাদেশে পরিচিত ব্র্যান্ডসমূহ (Brands)"}</span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {brandNamesBn.map((brand, idx) => (
            <Badge
              key={idx}
              variant="secondary"
              className="text-xs bg-slate-100 dark:bg-slate-800 font-medium text-slate-800 dark:text-slate-200"
            >
              {brand}
            </Badge>
          ))}
        </div>
      </div>

      {/* Available forms */}
      {availableFormsBn.length > 0 && (
        <div className="space-y-2">
          <div className="flex items-center gap-1.5 text-xs font-semibold uppercase text-slate-500 dark:text-slate-400">
            <Layers className="h-3.5 w-3.5 text-primary" />
            <span>{isEn ? "Available Dosage Forms" : "উপলব্ধ ফর্মুলেশন (Dosage Forms)"}</span>
          </div>
          <ul className="space-y-1 text-xs text-slate-700 dark:text-slate-300">
            {availableFormsBn.map((form, idx) => (
              <li key={idx} className="flex items-start gap-1.5">
                <span className="text-primary font-bold">•</span>
                <span>{form}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Storage instructions */}
      {storageInstructionsBn && (
        <div className="space-y-1.5">
          <div className="flex items-center gap-1.5 text-xs font-semibold uppercase text-slate-500 dark:text-slate-400">
            <Thermometer className="h-3.5 w-3.5 text-primary" />
            <span>{isEn ? "Storage Instructions" : "সংরক্ষণ নির্দেশনা (Storage)"}</span>
          </div>
          <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
            {storageInstructionsBn}
          </p>
        </div>
      )}

      {/* Food Timing */}
      {foodTimingBn && (
        <div className="space-y-1.5">
          <div className="flex items-center gap-1.5 text-xs font-semibold uppercase text-slate-500 dark:text-slate-400">
            <Utensils className="h-3.5 w-3.5 text-primary" />
            <span>{isEn ? "Food Timing" : "খাবারের সাথে সময়সূচী (Food Timing)"}</span>
          </div>
          <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400 bg-emerald-500/10 p-2.5 rounded-xl border border-emerald-500/20 leading-relaxed">
            {foodTimingBn}
          </p>
        </div>
      )}

      {/* Medical Review Attribution - STRICT RULE: Health Club Editorial Team only */}
      <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex items-start gap-2.5 bg-slate-50 dark:bg-slate-900/60 p-3 rounded-xl">
        <UserCheck className="h-4 w-4 text-primary shrink-0 mt-0.5" />
        <div className="text-xs space-y-0.5">
          <p className="text-slate-500 dark:text-slate-400">
            {isEn ? "Medical Information Reviewed By:" : "মেডিকেল তথ্য পর্যালোচনা করেছেন:"}
          </p>
          <p className="font-semibold text-slate-900 dark:text-slate-100">
            {isEn ? "Health Club Editorial Team" : reviewerBn}
          </p>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            {isEn ? "Clinical Pharmacology & Public Health Review Board" : reviewerRoleBn}
          </p>
        </div>
      </div>
    </aside>
  );
}

