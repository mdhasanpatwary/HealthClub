import { HospitalComparisonItem } from "@/types/blog";
import { toBanglaNums } from "@/lib/utils";
import { ShieldCheck } from "lucide-react";

interface HospitalComparisonTableProps {
  items: HospitalComparisonItem[];
  titleBn?: string;
  benefitColumnTitle?: string;
  showBenefitColumn?: boolean;
}

export function HospitalComparisonTable({
  items,
  titleBn,
  benefitColumnTitle,
  showBenefitColumn = true,
}: HospitalComparisonTableProps) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="font-heading text-lg sm:text-xl font-bold text-foreground">
          {titleBn ||
            (benefitColumnTitle
              ? `একনজরে প্রধান ক্লিনিক্যাল উইং ও সেবাসমূহের তুলনামূলক তালিকা (${toBanglaNums(items.length)}টি বিভাগ)`
              : items.length > 10
              ? `একনজরে ফেনীর সকল হাসপাতাল ও ক্লিনিকের তুলনামূলক তালিকা (${toBanglaNums(items.length)}টি প্রতিষ্ঠান)`
              : "একনজরে ফেনীর সেরা ১০টি হাসপাতালের তুলনামূলক তালিকা")}
        </h3>
        <span className="text-xs text-muted-foreground hidden sm:inline">
          ডানে স্ক্রোল করে বিস্তারিত দেখুন →
        </span>
      </div>

      <div className="relative overflow-x-auto rounded-2xl border border-border/80 bg-card shadow-xs">
        <table className="w-full text-left text-xs sm:text-sm">
          <thead className="bg-muted/80 text-foreground font-bold border-b border-border/80">
            <tr>
              <th className="py-3.5 px-3 sm:px-4 whitespace-nowrap text-center">
                ক্রম
              </th>
              <th className="py-3.5 px-3 sm:px-4 min-w-[180px]">
                হাসপাতালের নাম
              </th>
              <th className="py-3.5 px-3 sm:px-4 whitespace-nowrap">
                ধরন
              </th>
              <th className="py-3.5 px-3 sm:px-4 whitespace-nowrap text-center">
                শয্যা সংখ্যা
              </th>
              <th className="py-3.5 px-3 sm:px-4 whitespace-nowrap text-center">
                আইসিইউ (ICU)
              </th>
              <th className="py-3.5 px-3 sm:px-4 whitespace-nowrap text-center">
                জরুরি বিভাগ
              </th>
              {showBenefitColumn && (
                <th className="py-3.5 px-3 sm:px-4 min-w-[160px]">
                  {benefitColumnTitle || "হেলথ ক্লাব সুবিধা"}
                </th>
              )}
              <th className="py-3.5 px-3 sm:px-4 min-w-[140px]">
                ঠিকানা / এলাকা
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/60">
            {items.map((item) => {
              const name = item.nameBn || item.nameEn;
              const isPartner =
                item.partnerStatus !== undefined
                  ? item.partnerStatus
                  : item.discountBn.includes("হেলথ ক্লাব");

              return (
                <tr
                  key={item.rank}
                  className={`hover:bg-muted/40 transition-colors ${
                    isPartner ? "bg-primary/5 font-medium" : ""
                  }`}
                >
                  <td className="py-3 px-3 sm:px-4 text-center font-bold text-foreground">
                    {toBanglaNums(item.rank)}
                  </td>
                  <td className="py-3 px-3 sm:px-4">
                    <a
                      href={`#hospital-${item.rank}`}
                      className="font-bold text-foreground hover:text-primary transition-colors flex items-center gap-1.5"
                    >
                      {isPartner && (
                        <ShieldCheck className="h-3.5 w-3.5 text-primary shrink-0" />
                      )}
                      <span>{name}</span>
                    </a>
                  </td>
                  <td className="py-3 px-3 sm:px-4 text-muted-foreground whitespace-nowrap">
                    {item.typeBn}
                  </td>
                  <td className="py-3 px-3 sm:px-4 text-center font-medium whitespace-nowrap">
                    {item.bedCountBn}
                  </td>
                  <td className="py-3 px-3 sm:px-4 text-center whitespace-nowrap">
                    {item.icu.toLowerCase().includes("নয়") || item.icu.toLowerCase().includes("নেই") ? (
                      <span className="text-muted-foreground text-xs">
                        — নেই
                      </span>
                    ) : (
                      <span className="text-emerald-700 dark:text-emerald-400 font-semibold text-xs bg-emerald-500/10 px-1.5 py-0.5 rounded">
                        ✓ {item.icu}
                      </span>
                    )}
                  </td>
                  <td className="py-3 px-3 sm:px-4 text-center whitespace-nowrap">
                    <span className="text-primary font-semibold text-xs bg-primary/10 px-1.5 py-0.5 rounded">
                      ✓ {item.emergency}
                    </span>
                  </td>
                  {showBenefitColumn && (
                    <td className="py-3 px-3 sm:px-4 text-xs">
                      {isPartner ? (
                        <span className="font-bold text-primary bg-primary/10 px-2 py-1 rounded-md inline-block">
                          {item.discountBn}
                        </span>
                      ) : (
                        <span className="text-muted-foreground">
                          {item.discountBn}
                        </span>
                      )}
                    </td>
                  )}
                  <td className="py-3 px-3 sm:px-4 text-xs text-muted-foreground">
                    {item.locationBn}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
