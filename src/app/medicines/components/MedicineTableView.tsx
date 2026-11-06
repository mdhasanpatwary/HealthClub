import Link from "next/link";
import { MedicineCardItem } from "@/types/medicineGuide";
import { Badge } from "@/components/ui/badge";
import { Pill, ArrowRight, Utensils } from "lucide-react";

interface MedicineTableViewProps {
  medicines: MedicineCardItem[];
}

export function MedicineTableView({ medicines }: MedicineTableViewProps) {
  return (
    <div className="bg-card rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-xs">
      {/* Desktop & Tablet Table */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 dark:bg-slate-900/60 border-b border-slate-200 dark:border-slate-800 text-xs font-semibold text-slate-600 dark:text-slate-400">
            <tr>
              <th className="py-3.5 px-4 font-heading">ওষুধ ও জেনেরিক নাম</th>
              <th className="py-3.5 px-4 font-heading">ক্যাটাগরি</th>
              <th className="py-3.5 px-4 font-heading">পরিচিত ব্র্যান্ডসমূহ</th>
              <th className="py-3.5 px-4 font-heading">খাবার নিয়ম / স্ট্যাটাস</th>
              <th className="py-3.5 px-4 text-right font-heading">ডোজ ও নির্দেশিকা</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
            {medicines.map((med) => (
              <tr
                key={med.slug}
                className="hover:bg-slate-50/80 dark:hover:bg-slate-900/40 transition-colors group"
              >
                {/* Generic Name */}
                <td className="py-3.5 px-4">
                  <Link
                    href={`/medicines/${med.slug}`}
                    prefetch={false}
                    className="font-bold text-slate-900 dark:text-slate-100 group-hover:text-primary transition-colors flex items-center gap-2"
                  >
                    <Pill className="h-4 w-4 text-primary shrink-0" />
                    <div>
                      <p className="line-clamp-1">{med.genericNameBn}</p>
                      <p className="text-xs text-slate-500 font-mono font-normal">
                        {med.genericNameEn}
                      </p>
                    </div>
                  </Link>
                </td>

                {/* Category */}
                <td className="py-3.5 px-4">
                  <Badge
                    variant="outline"
                    className="text-[11px] font-medium border-primary/20 text-primary bg-primary/5 whitespace-nowrap"
                  >
                    {med.categoryNameBn}
                  </Badge>
                </td>

                {/* Brands */}
                <td className="py-3.5 px-4">
                  <div className="flex flex-wrap gap-1 max-w-xs">
                    {med.brandNamesBn.slice(0, 3).map((brand, idx) => (
                      <span
                        key={idx}
                        className="text-[11px] px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-medium whitespace-nowrap"
                      >
                        {brand}
                      </span>
                    ))}
                    {med.brandNamesBn.length > 3 && (
                      <span className="text-[10px] text-slate-400 self-center">
                        +{med.brandNamesBn.length - 3}
                      </span>
                    )}
                  </div>
                </td>

                {/* Timing & OTC Status */}
                <td className="py-3.5 px-4">
                  <div className="space-y-1">
                    <Badge
                      variant={med.prescriptionRequired ? "destructive" : "secondary"}
                      className="text-[10px] font-medium"
                    >
                      {med.prescriptionRequired ? "প্রেসক্রিপশন (Rx)" : "ওটিসি (OTC)"}
                    </Badge>
                    {med.foodTimingBn && (
                      <p className="text-[11px] text-emerald-700 dark:text-emerald-400 flex items-center gap-1 line-clamp-1">
                        <Utensils className="h-2.5 w-2.5 shrink-0" />
                        <span>{med.foodTimingBn}</span>
                      </p>
                    )}
                  </div>
                </td>

                {/* Action Link */}
                <td className="py-3.5 px-4 text-right">
                  <Link
                    href={`/medicines/${med.slug}`}
                    prefetch={false}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline group-hover:translate-x-0.5 transition-transform"
                  >
                    <span>ডোজ দেখুন</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Compact List View */}
      <div className="md:hidden divide-y divide-slate-100 dark:divide-slate-800">
        {medicines.map((med) => (
          <Link
            key={med.slug}
            href={`/medicines/${med.slug}`}
            prefetch={false}
            className="p-3.5 block hover:bg-slate-50 dark:hover:bg-slate-900/40 transition-colors"
          >
            <div className="flex items-start justify-between gap-2 mb-1">
              <div className="flex items-center gap-1.5 flex-1 min-w-0">
                <Pill className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                <span className="font-bold text-sm text-slate-900 dark:text-slate-100 truncate">
                  {med.genericNameBn}
                </span>
              </div>
              <Badge
                variant={med.prescriptionRequired ? "destructive" : "secondary"}
                className="text-[10px] shrink-0"
              >
                {med.prescriptionRequired ? "Rx" : "OTC"}
              </Badge>
            </div>

            <p className="text-xs text-slate-500 font-mono mb-1.5 ml-5.5">
              {med.genericNameEn}
            </p>

            <div className="flex items-center justify-between ml-5.5 text-xs text-slate-500">
              <span className="truncate max-w-[200px]">
                {med.brandNamesBn.slice(0, 3).join(", ")}
              </span>
              <span className="font-semibold text-primary flex items-center gap-0.5 shrink-0">
                ডোজ <ArrowRight className="h-3 w-3" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

