import Link from "next/link";
import { MedicineCardItem } from "@/types/medicineGuide";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Pill, ArrowRight, Clock, Utensils } from "lucide-react";

interface MedicineCardProps {
  medicine: MedicineCardItem;
}

export function MedicineCard({ medicine }: MedicineCardProps) {
  return (
    <Card className="h-full flex flex-col border border-slate-200 dark:border-slate-800 hover:border-primary/50 hover:shadow-md transition-all duration-200 group bg-card">
      <CardContent className="p-5 flex flex-col flex-1">
        {/* Top badges */}
        <div className="flex items-center justify-between gap-2 mb-3">
          <Badge
            variant="outline"
            className="text-[11px] font-medium border-primary/30 text-primary bg-primary/5"
          >
            {medicine.categoryNameBn}
          </Badge>
          <div className="flex items-center gap-1.5">
            <Badge
              variant={medicine.prescriptionRequired ? "destructive" : "secondary"}
              className="text-[11px] font-medium"
            >
              {medicine.prescriptionRequired ? "প্রেসক্রিপশন (Rx)" : "ওটিসি (OTC)"}
            </Badge>
            <Badge
              variant="outline"
              className="text-[10px] text-slate-600 dark:text-slate-400 border-slate-300 dark:border-slate-700"
            >
              FDA {medicine.pregnancyCategory}
            </Badge>
          </div>
        </div>

        {/* Title */}
        <div className="space-y-1 mb-2.5">
          <Link
            href={`/medicines/${medicine.slug}`}
            prefetch={false}
            className="font-heading text-lg font-bold text-slate-900 dark:text-slate-100 group-hover:text-primary transition-colors flex items-center gap-1.5"
          >
            <Pill className="h-4 w-4 text-primary shrink-0" />
            <span className="line-clamp-1">{medicine.genericNameBn}</span>
          </Link>
          <p className="text-xs text-slate-500 dark:text-slate-400 font-mono">
            {medicine.genericNameEn}
          </p>
        </div>

        {/* Familiar Bangladesh Brands */}
        <div className="mb-2.5">
          <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-1">
            পরিচিত ব্র্যান্ড:
          </p>
          <div className="flex flex-wrap gap-1">
            {medicine.brandNamesBn.slice(0, 4).map((brand, idx) => (
              <span
                key={idx}
                className="text-[11px] px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-medium"
              >
                {brand}
              </span>
            ))}
            {medicine.brandNamesBn.length > 4 && (
              <span className="text-[10px] px-1.5 py-0.5 text-slate-500 dark:text-slate-400">
                +{medicine.brandNamesBn.length - 4}টি
              </span>
            )}
          </div>
        </div>

        {/* Food Timing Indicator */}
        {medicine.foodTimingBn && (
          <div className="mb-3">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-emerald-700 dark:text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded-lg border border-emerald-500/20">
              <Utensils className="h-3 w-3 shrink-0" />
              <span className="line-clamp-1">{medicine.foodTimingBn}</span>
            </span>
          </div>
        )}

        {/* BLUF snippet */}
        <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-3 leading-relaxed mb-4 flex-1">
          {medicine.blufAnswerBn}
        </p>

        {/* Bottom action */}
        <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
          <div className="flex items-center gap-1 text-slate-500 dark:text-slate-400">
            <Clock className="h-3.5 w-3.5" />
            <span>{medicine.readTimeBn} পড়া</span>
          </div>
          <Link
            href={`/medicines/${medicine.slug}`}
            prefetch={false}
            className="font-semibold text-primary group-hover:translate-x-0.5 transition-transform flex items-center gap-1"
          >
            <span>ডোজ ও তথ্য দেখুন</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
