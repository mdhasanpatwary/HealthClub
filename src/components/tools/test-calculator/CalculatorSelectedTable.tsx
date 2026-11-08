"use client";

import { X, Trash2, Clock, CheckCircle2, FlaskConical } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CalculatorTestItem } from "@/data/diagnosticTestData";

interface CalculatorSelectedTableProps {
  selectedTests: CalculatorTestItem[];
  onRemoveTest: (id: string) => void;
  onClearAll: () => void;
  onSelectDefaultPreset: () => void;
}

export function CalculatorSelectedTable({
  selectedTests,
  onRemoveTest,
  onClearAll,
  onSelectDefaultPreset,
}: CalculatorSelectedTableProps) {
  if (selectedTests.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-border/80 bg-muted/30 p-5 sm:p-8 text-center space-y-3 w-full min-w-0">
        <div className="h-12 w-12 rounded-full bg-primary/10 text-primary mx-auto flex items-center justify-center">
          <FlaskConical className="h-6 w-6" />
        </div>
        <div className="space-y-1">
          <h3 className="font-heading font-bold text-base text-foreground">
            কোনো টেস্ট নির্বাচন করা হয়নি
          </h3>
          <p className="text-xs text-muted-foreground max-w-sm mx-auto leading-relaxed">
            বামপাশের তালিকা থেকে টেস্ট সিলেক্ট করুন অথবা জনপ্রিয় প্যাকেজ বেছে নিয়ে এক ক্লিকে খরচ ও সাশ্রয় হিসাব করুন।
          </p>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={onSelectDefaultPreset}
          className="text-xs font-bold border-primary/30 text-primary hover:bg-primary/10"
        >
          সাধারণ স্বাস্থ্য স্ক্রিনিং যোগ করুন
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-3 w-full min-w-0 max-w-full">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <h3 className="font-heading font-bold text-sm sm:text-base text-foreground truncate">
            নির্বাচিত টেস্ট তালিকা ({selectedTests.length.toLocaleString("bn-BD")})
          </h3>
          <span className="text-xs text-muted-foreground hidden sm:inline truncate">
            (ফেনী সদরের নিয়মিত বাজারদর বনাম মেম্বার সুবিধা)
          </span>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={onClearAll}
          className="text-xs text-rose-600 hover:text-rose-700 hover:bg-rose-50 dark:hover:bg-rose-950/40 h-8 px-2 shrink-0"
        >
          <Trash2 className="h-3.5 w-3.5 mr-1" />
          <span>সব মুছুন</span>
        </Button>
      </div>

      {/* Mobile Card/List View (Zero Horizontal Overflow) */}
      <div className="sm:hidden rounded-xl border border-border/70 bg-card divide-y divide-border/60 overflow-hidden w-full">
        {selectedTests.map((test) => (
          <div key={test.id} className="p-3 space-y-2">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0 flex-1">
                <div className="font-medium text-xs text-foreground line-clamp-1">{test.nameBn}</div>
                <div className="text-[10px] text-muted-foreground font-mono truncate">{test.nameEn}</div>
                {test.fastingRequired && (
                  <div className="inline-flex items-center gap-1 mt-1 text-[10px] text-amber-600 dark:text-amber-400 font-medium">
                    <Clock className="h-3 w-3 shrink-0" />
                    <span>ফাস্টিং আবশ্যক</span>
                  </div>
                )}
              </div>
              <button
                type="button"
                onClick={() => onRemoveTest(test.id)}
                aria-label={`${test.nameBn} বাদ দিন`}
                className="p-1 rounded-md text-muted-foreground hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors shrink-0"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex items-center justify-between gap-2 pt-1 border-t border-border/40 text-xs">
              <div className="flex items-center gap-1">
                <span className="text-[11px] text-muted-foreground">বাজারদর:</span>
                <span className="font-mono font-bold text-foreground text-xs">
                  {test.regularPriceRangeBn}
                </span>
              </div>
              <Badge
                variant="secondary"
                className="bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20 text-[10px] font-bold shrink-0"
              >
                <CheckCircle2 className="h-3 w-3 mr-1" />
                ১০-৩০% মেম্বার ছাড়
              </Badge>
            </div>
          </div>
        ))}
      </div>

      {/* Desktop / Tablet Table View */}
      <div className="hidden sm:block overflow-x-auto rounded-xl border border-border/70 bg-card w-full min-w-0 max-w-full">
        <table className="w-full text-left border-collapse text-xs sm:text-sm">
          <thead>
            <tr className="border-b border-border/70 bg-muted/60 text-muted-foreground">
              <th className="py-2.5 px-3 font-semibold">টেস্টের নাম</th>
              <th className="py-2.5 px-3 font-semibold hidden md:table-cell">বিভাগ</th>
              <th className="py-2.5 px-3 font-semibold text-right sm:text-left">নিয়মিত বাজারদর</th>
              <th className="py-2.5 px-3 font-semibold">মেম্বার সুবিধা</th>
              <th className="py-2.5 px-2 text-center w-10">
                <span className="sr-only">মুছুন</span>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/60">
            {selectedTests.map((test) => (
              <tr key={test.id} className="hover:bg-muted/30 transition-colors">
                <td className="py-3 px-3">
                  <div className="font-medium text-foreground">{test.nameBn}</div>
                  <div className="text-[11px] text-muted-foreground font-mono">{test.nameEn}</div>
                  {test.fastingRequired && (
                    <div className="inline-flex items-center gap-1 mt-1 text-[10px] text-amber-600 dark:text-amber-400 font-medium">
                      <Clock className="h-3 w-3" />
                      <span>ফাস্টিং আবশ্যক</span>
                    </div>
                  )}
                </td>
                <td className="py-3 px-3 text-muted-foreground text-xs hidden md:table-cell">
                  {test.categoryNameBn}
                </td>
                <td className="py-3 px-3 font-mono font-bold text-foreground text-right sm:text-left whitespace-nowrap">
                  {test.regularPriceRangeBn}
                </td>
                <td className="py-3 px-3 whitespace-nowrap">
                  <Badge
                    variant="secondary"
                    className="bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20 text-[11px] font-bold"
                  >
                    <CheckCircle2 className="h-3 w-3 mr-1" />
                    ১০-৩০% মেম্বার ছাড়
                  </Badge>
                </td>
                <td className="py-3 px-2 text-center">
                  <button
                    type="button"
                    onClick={() => onRemoveTest(test.id)}
                    aria-label={`${test.nameBn} বাদ দিন`}
                    className="p-1 rounded-md text-muted-foreground hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
