"use client";

import { Plus, Trash2, Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { DoctorChamberItem } from "@/lib/doctorChamberUtils";
import { toBanglaNums } from "@/lib/utils";

interface DoctorChambersEditorProps {
  additionalChambers: DoctorChamberItem[];
  onChange: (chambers: DoctorChamberItem[]) => void;
}

export function DoctorChambersEditor({
  additionalChambers,
  onChange,
}: DoctorChambersEditorProps) {
  const handleAddChamber = () => {
    onChange([
      ...additionalChambers,
      {
        chamberName: "",
        chamberAddress: "",
        visitingDays: "",
        visitingHours: "",
        serialPhone: "",
        roomNo: "",
        consultationFee: "",
      },
    ]);
  };

  const handleRemoveChamber = (index: number) => {
    onChange(additionalChambers.filter((_, i) => i !== index));
  };

  const handleUpdateChamber = (
    index: number,
    field: keyof DoctorChamberItem,
    value: string
  ) => {
    const updated = additionalChambers.map((chamber, i) => {
      if (i === index) {
        return { ...chamber, [field]: value };
      }
      return chamber;
    });
    onChange(updated);
  };

  return (
    <div className="space-y-4 pt-2 border-t border-border">
      <div className="flex items-center justify-between">
        <div>
          <h4 className="text-xs sm:text-sm font-bold text-foreground flex items-center gap-2">
            <Building2 className="h-4 w-4 text-primary" />
            <span>অতিরিক্ত চেম্বারসমূহ (একাধিক চেম্বার থাকলে)</span>
          </h4>
          <p className="text-[11px] text-muted-foreground">
            ডাক্তার যদি একাধিক হাসপাতাল বা ক্লিনিকে রোগী দেখেন, তবে এখানে যোগ করুন।
          </p>
        </div>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={handleAddChamber}
          className="text-xs h-8 gap-1.5 cursor-pointer border-primary/40 text-primary hover:bg-primary/10"
        >
          <Plus className="h-3.5 w-3.5" />
          <span>+ চেম্বার যোগ করুন</span>
        </Button>
      </div>

      {additionalChambers.length > 0 && (
        <div className="space-y-4">
          {additionalChambers.map((ch, idx) => (
            <div
              key={idx}
              className="p-4 rounded-2xl border border-primary/20 bg-muted/20 space-y-3 relative"
            >
              <div className="flex items-center justify-between pb-2 border-b border-border/50">
                <span className="text-xs font-bold text-primary bg-primary/10 px-2.5 py-0.5 rounded-md">
                  চেম্বার {toBanglaNums(idx + 2)} (অতিরিক্ত)
                </span>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => handleRemoveChamber(idx)}
                  className="h-7 px-2 text-rose-600 hover:text-rose-700 hover:bg-rose-500/10 cursor-pointer text-xs gap-1"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span>মুছে ফেলুন</span>
                </Button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-muted-foreground">
                    চেম্বারের নাম *
                  </label>
                  <Input
                    required
                    placeholder="যেমন: ভাইটাল-১ কনসালটেশন সেন্টার"
                    value={ch.chamberName}
                    onChange={(e) =>
                      handleUpdateChamber(idx, "chamberName", e.target.value)
                    }
                    className="h-9 text-xs"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-muted-foreground">
                    ঠিকানা *
                  </label>
                  <Input
                    required
                    placeholder="যেমন: সেন্ট্রাল হাই স্কুলের পশ্চিম পাশে, ট্রাংক রোড, ফেনী"
                    value={ch.chamberAddress}
                    onChange={(e) =>
                      handleUpdateChamber(idx, "chamberAddress", e.target.value)
                    }
                    className="h-9 text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-muted-foreground">
                    রোগী দেখার দিন *
                  </label>
                  <Input
                    required
                    placeholder="যেমন: প্রতিদিন (শুক্র ও রবি ছাড়া)"
                    value={ch.visitingDays}
                    onChange={(e) =>
                      handleUpdateChamber(idx, "visitingDays", e.target.value)
                    }
                    className="h-9 text-xs"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-muted-foreground">
                    রোগী দেখার সময় *
                  </label>
                  <Input
                    required
                    placeholder="যেমন: সন্ধ্যা ৬:০০ - রাত ৮:০০"
                    value={ch.visitingHours}
                    onChange={(e) =>
                      handleUpdateChamber(idx, "visitingHours", e.target.value)
                    }
                    className="h-9 text-xs"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-muted-foreground">
                    রুম নং
                  </label>
                  <Input
                    placeholder="যেমন: রুম নং: ১০৫"
                    value={ch.roomNo || ""}
                    onChange={(e) =>
                      handleUpdateChamber(idx, "roomNo", e.target.value)
                    }
                    className="h-9 text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-muted-foreground">
                    এই চেম্বারের সিরিয়াল হটলাইন *
                  </label>
                  <Input
                    required
                    placeholder="যেমন: 01844578877"
                    value={ch.serialPhone}
                    onChange={(e) =>
                      handleUpdateChamber(idx, "serialPhone", e.target.value)
                    }
                    className="h-9 text-xs font-mono"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-muted-foreground">
                    ভিজিট ফি (ঐচ্ছিক)
                  </label>
                  <Input
                    placeholder="যেমন: ৳৮০০"
                    value={ch.consultationFee || ""}
                    onChange={(e) =>
                      handleUpdateChamber(idx, "consultationFee", e.target.value)
                    }
                    className="h-9 text-xs"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

