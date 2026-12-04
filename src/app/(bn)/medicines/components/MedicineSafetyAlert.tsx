import { AlertTriangle, ShieldAlert } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface MedicineSafetyAlertProps {
  mandatoryWarning: string;
  prescriptionRequired: boolean;
  otcStatus: string;
  pregnancyCategory: string;
  pregnancySafety: string;
  locale?: "bn" | "en";
}

export function MedicineSafetyAlert({
  mandatoryWarning,
  prescriptionRequired,
  otcStatus,
  pregnancyCategory,
  pregnancySafety,
  locale = "bn",
}: MedicineSafetyAlertProps) {
  const isEn = locale === "en";
  return (
    <div className="space-y-4 my-6">
      {/* Primary Mandatory Medical Warning Banner */}
      <div className="rounded-2xl border-2 border-red-500/40 bg-gradient-to-r from-red-500/10 via-amber-500/10 to-red-500/5 p-4 sm:p-5 shadow-sm">
        <div className="flex items-start gap-3.5">
          <div className="rounded-xl bg-red-500/20 p-2 text-red-600 dark:text-red-400 shrink-0">
            <ShieldAlert className="h-6 w-6" />
          </div>
          <div className="space-y-1.5 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-heading text-base sm:text-lg font-bold text-red-700 dark:text-red-400">
                {isEn
                  ? "Urgent Health & Prescription Warning"
                  : "জরুরি স্বাস্থ্য ও প্রেসক্রিপশন সতর্কতা"}
              </h3>
              <Badge
                variant={prescriptionRequired ? "destructive" : "secondary"}
                className="text-xs font-medium"
              >
                {isEn
                  ? prescriptionRequired
                    ? "Prescription Only (Rx)"
                    : "OTC / Physician Guidance"
                  : prescriptionRequired
                  ? "প্রেসক্রিপশন অনলি (Rx)"
                  : "ওটিসি (OTC)"}
              </Badge>
            </div>
            <p className="text-sm font-semibold text-slate-900 dark:text-slate-100 leading-relaxed">
              {mandatoryWarning}
            </p>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              {otcStatus}
            </p>
          </div>
        </div>
      </div>

      {/* Pregnancy & Lactation Safety Callout */}
      <div className="rounded-xl border border-amber-500/30 bg-amber-500/5 p-4">
        <div className="flex items-start gap-3">
          <AlertTriangle className="h-5 w-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="font-semibold text-sm text-slate-900 dark:text-slate-100">
                {isEn
                  ? "Pregnancy & Lactation Safety"
                  : "গর্ভাবস্থা ও স্তন্যদানকালীন নিরাপত্তা"}
              </span>
              <Badge variant="outline" className="text-xs border-amber-500/40 text-amber-700 dark:text-amber-400 bg-amber-500/10">
                {isEn ? `FDA Category ${pregnancyCategory}` : `FDA ক্যাটাগরি ${pregnancyCategory}`}
              </Badge>
            </div>
            <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              {pregnancySafety}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
