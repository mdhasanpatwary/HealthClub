import { MedicineDosageGuideline } from "@/types/medicineGuide";
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Clock, Info, ShieldCheck } from "lucide-react";

interface MedicineDosageTableProps {
  guidelines: MedicineDosageGuideline[];
  administrationRules: string[];
  missedDose: string;
  overdoseWarning: string;
  locale?: "bn" | "en";
}

export function MedicineDosageTable({
  guidelines,
  administrationRules,
  missedDose,
  overdoseWarning,
  locale = "bn",
}: MedicineDosageTableProps) {
  const isEn = locale === "en";
  return (
    <section className="space-y-6 my-8">
      <div>
        <h2 className="font-heading text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
          <Clock className="h-5 w-5 text-primary" />
          {isEn
            ? "Dosage Guidelines & Administration Schedule (By Age Group)"
            : "বয়সভিত্তিক খাবার সঠিক নিয়ম ও আদর্শ মাত্রা (Dosage Guidelines)"}
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
          {isEn
            ? "The doses below are general reference guidelines based on WHO & clinical pharmacology standards. Always follow your physician's exact prescription."
            : "নিচের মাত্রাসমূহ বিশ্ব স্বাস্থ্য সংস্থা (WHO) ও ক্লিনিক্যাল ফার্মাকোলজি নির্দেশিকা অনুযায়ী সাধারণ নির্দেশক মাত্র। রোগীর শারীরিক অবস্থা বিবেচনায় চিকিৎসকের সুনির্দিষ্ট পরামর্শ চূড়ান্ত।"}
        </p>
      </div>

      {/* Semantic Structured HTML Table */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden bg-card shadow-xs">
        <div className="overflow-x-auto">
          <Table>
            <TableCaption className="pb-3 text-xs text-slate-500 dark:text-slate-400">
              {isEn
                ? "Standard Adult & Pediatric Dosage Schedule"
                : "বয়সভিত্তিক আদর্শ ডোজ ও খাওয়ার নিয়ম (Adult & Pediatric Dosage Schedule)"}
            </TableCaption>
            <TableHeader className="bg-slate-50 dark:bg-slate-900/50">
              <TableRow>
                <TableHead className="font-bold text-slate-900 dark:text-slate-100 min-w-[140px]">
                  {isEn ? "Age / Patient Group" : "গ্রুপ / বয়স (Age Group)"}
                </TableHead>
                <TableHead className="font-bold text-slate-900 dark:text-slate-100 min-w-[160px]">
                  {isEn ? "Standard Dose" : "আদর্শ ডোজ (Standard Dose)"}
                </TableHead>
                <TableHead className="font-bold text-slate-900 dark:text-slate-100 min-w-[150px]">
                  {isEn ? "Frequency" : "খাওয়ার ব্যবধান (Frequency)"}
                </TableHead>
                <TableHead className="font-bold text-slate-900 dark:text-slate-100 min-w-[160px]">
                  {isEn ? "Max Daily Limit" : "সর্বোচ্চ দৈনিক মাত্রা (Max Dose)"}
                </TableHead>
                <TableHead className="font-bold text-slate-900 dark:text-slate-100 min-w-[180px]">
                  {isEn ? "Instructions" : "বিশেষ নির্দেশনা (Instructions)"}
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {guidelines.map((item, index) => (
                <TableRow key={index} className="hover:bg-muted/40 transition-colors">
                  <TableCell className="font-semibold text-slate-900 dark:text-slate-100">
                    {isEn ? item.targetGroupEn || "Adult" : item.targetGroupBn}
                    {!isEn && item.targetGroupEn && (
                      <span className="block text-[11px] font-normal text-slate-500 dark:text-slate-400 mt-0.5">
                        {item.targetGroupEn}
                      </span>
                    )}
                  </TableCell>
                  <TableCell className="text-primary font-medium">
                    {isEn ? item.standardDoseEn || "-" : item.standardDoseBn}
                    {!isEn && item.standardDoseEn && item.standardDoseEn !== item.standardDoseBn && (
                      <span className="block text-[11px] font-normal text-slate-500 dark:text-slate-400 mt-0.5">
                        {item.standardDoseEn}
                      </span>
                    )}
                  </TableCell>
                  <TableCell className="text-slate-700 dark:text-slate-300">
                    {isEn ? item.frequencyEn || "-" : item.frequencyBn}
                    {!isEn && item.frequencyEn && (
                      <span className="block text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                        {item.frequencyEn}
                      </span>
                    )}
                  </TableCell>
                  <TableCell className="font-medium text-amber-700 dark:text-amber-400">
                    {isEn ? item.maxDailyDoseEn || "-" : item.maxDailyDoseBn}
                    {!isEn && item.maxDailyDoseEn && (
                      <span className="block text-[11px] font-normal text-slate-500 dark:text-slate-400 mt-0.5">
                        {item.maxDailyDoseEn}
                      </span>
                    )}
                  </TableCell>
                  <TableCell className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {isEn ? item.specialNoteEn || "Take as directed by your physician." : item.specialNoteBn || "—"}
                    {!isEn && item.specialNoteEn && (
                      <span className="block text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                        {item.specialNoteEn}
                      </span>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>

      {/* Administration & Timing Rules */}
      {(administrationRules.length > 0 || missedDose || overdoseWarning) && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {administrationRules.length > 0 && (
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-card p-4 sm:p-5 space-y-3">
              <div className="flex items-center gap-2 text-primary font-bold text-base">
                <ShieldCheck className="h-5 w-5" />
                <span>{isEn ? "Administration Rules" : "ওষুধ গ্রহণের সুনির্দিষ্ট নিয়মাবলী"}</span>
              </div>
              <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
                {administrationRules.map((rule, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary shrink-0 mt-2" />
                    <span className="leading-relaxed">{rule}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="space-y-4">
            {missedDose && (
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-card p-4 space-y-1.5">
                <div className="flex items-center gap-2 text-slate-900 dark:text-slate-100 font-semibold text-sm">
                  <Info className="h-4 w-4 text-cyan-600 dark:text-cyan-400" />
                  <span>{isEn ? "What to Do If You Miss a Dose" : "ডোজ খেতে ভুলে গেলে করণীয়"}</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {missedDose}
                </p>
              </div>
            )}

            {overdoseWarning && (
              <div className="rounded-xl border border-red-500/30 bg-red-500/5 p-4 space-y-1.5">
                <div className="flex items-center gap-2 text-red-700 dark:text-red-400 font-semibold text-sm">
                  <ShieldCheck className="h-4 w-4" />
                  <span>{isEn ? "Overdose & Emergency Warning" : "অতিরিক্ত মাত্রা (Overdose) ও জরুরি প্রতিকার"}</span>
                </div>
                <p className="text-xs sm:text-sm text-red-900 dark:text-red-200 leading-relaxed">
                  {overdoseWarning}
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}

