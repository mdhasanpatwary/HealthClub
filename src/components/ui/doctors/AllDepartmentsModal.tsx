"use client";

import Link from "next/link";
import { Stethoscope, ChevronRight } from "lucide-react";
import { DEPARTMENTS } from "@/components/consultants/consultantData";
import { toBanglaNums } from "@/lib/utils";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { useDoctorDirectory } from "./DoctorDirectoryContext";

export interface AllDepartmentsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AllDepartmentsModal({ isOpen, onClose }: AllDepartmentsModalProps) {
  const { selectedDept, departmentCounts } = useDoctorDirectory();

  return (
    <Dialog open={isOpen} onOpenChange={(open) => { if (!open) onClose(); }}>
      <DialogContent
        showCloseButton
        className="w-full max-w-2xl bg-card border border-border rounded-3xl p-5 sm:p-7 shadow-2xl space-y-4 max-h-[85vh] flex flex-col"
      >
        <DialogHeader className="pb-3 border-b border-border/70 text-left pr-8">
          <div className="flex items-center gap-2">
            <div className="h-9 w-9 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
              <Stethoscope className="h-5 w-5" />
            </div>
            <div>
              <DialogTitle className="font-heading font-bold text-base sm:text-lg text-foreground">
                সকল বিশেষজ্ঞ ডাক্তার বিভাগ
              </DialogTitle>
              <DialogDescription className="text-xs text-muted-foreground mt-0.5">
                বিভাগ অনুযায়ী ডাক্তার তালিকা ও চেম্বার শিডিউল দেখুন
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 overflow-y-auto pr-1">
          {DEPARTMENTS.filter((d) => d.id !== "all").map((dept) => {
            const Icon = dept.icon;
            const count = departmentCounts[dept.id] || 0;
            const href =
              dept.id === "other"
                ? "/consultants"
                : `/consultants/department/${dept.id}`;
            const isSelected = selectedDept === dept.id;

            return (
              <Link
                key={dept.id}
                href={href}
                prefetch={false}
                onClick={onClose}
                className={`flex items-center justify-between p-3 rounded-2xl border transition-all ${
                  isSelected
                    ? "bg-primary text-white border-primary shadow-xs"
                    : "bg-muted/30 hover:bg-muted border-border/60 text-foreground"
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className={`h-8 w-8 rounded-xl flex items-center justify-center shrink-0 ${isSelected ? "bg-white/20 text-white" : "bg-primary/10 text-primary"}`}>
                    <Icon className="h-4 w-4" />
                  </div>
                  <span className="font-bold text-xs sm:text-sm truncate">
                    {dept.labelBn}
                  </span>
                </div>

                <div className="flex items-center gap-1 shrink-0">
                  {count > 0 && (
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${isSelected ? "bg-white/20 text-white" : "bg-primary/10 text-primary"}`}>
                      {toBanglaNums(count)} জন
                    </span>
                  )}
                  <ChevronRight className={`h-4 w-4 ${isSelected ? "text-white" : "text-muted-foreground"}`} />
                </div>
              </Link>
            );
          })}
        </div>
      </DialogContent>
    </Dialog>
  );
}
