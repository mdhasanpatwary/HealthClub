"use client";

import { useState, useMemo } from "react";
import { Search, Stethoscope, ArrowRight, Sparkles } from "lucide-react";
import type { AppointmentDoctorItem } from "@/dal/doctorQueries";
import { DepartmentOption } from "@/data/departments";
import { DEPT_ICONS, CLINICAL_FOCUS_MAP } from "@/components/consultants/consultantData";

interface AppointmentStepDepartmentProps {
  departments: readonly DepartmentOption[];
  doctors: AppointmentDoctorItem[];
  selectedDept: string | null;
  onSelectDepartment: (deptValue: string) => void;
}

const COMMON_SYMPTOM_SHORTCUTS = [
  { label: "বুকে ব্যথা ও প্রেশার", dept: "cardiology" },
  { label: "গ্যাস্ট্রিক ও পেটের সমস্যা", dept: "medicine" },
  { label: "গর্ভকালীন ও নারী স্বাস্থ্য", dept: "gynecology" },
  { label: "হাড়-জোড় ও কোমর ব্যথা", dept: "orthopedics" },
  { label: "বাচ্চার জ্বর ও ঠান্ডা", dept: "pediatrics" },
  { label: "চর্মরোগ ও অ্যালার্জি", dept: "dermatology" },
  { label: "ডায়াবেটিস ও হরমোন", dept: "diabetes" },
  { label: "নাক, কান ও গলা", dept: "ent" },
  { label: "কিডনি ও প্রস্রাব সমস্যা", dept: "nephrology" },
  { label: "মাথাব্যথা ও স্নায়ুরোগ", dept: "neurology" },
  { label: "মানসিক অবসাদ ও অনিদ্রা", dept: "psychiatry" },
  { label: "দাঁতের ব্যথা ও চিকিৎসা", dept: "dental" },
];

export function AppointmentStepDepartment({
  departments,
  doctors,
  selectedDept,
  onSelectDepartment,
}: AppointmentStepDepartmentProps) {
  const [searchQuery, setSearchQuery] = useState("");

  // Calculate doctor counts per department
  const doctorCountsByDept = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const doc of doctors) {
      if (doc.department) {
        counts[doc.department] = (counts[doc.department] || 0) + 1;
      }
    }
    return counts;
  }, [doctors]);

  // Filtered departments based on query
  const filteredDepartments = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return departments;
    return departments.filter(
      (dept) =>
        dept.label.toLowerCase().includes(q) ||
        dept.value.toLowerCase().includes(q) ||
        (CLINICAL_FOCUS_MAP[dept.value]?.bn || "").toLowerCase().includes(q)
    );
  }, [departments, searchQuery]);

  return (
    <div className="space-y-6">
      {/* Intro Header */}
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <h2 className="font-heading text-xl sm:text-2xl font-extrabold text-foreground tracking-tight">
          ধাপ ০১: আপনি কোন বিষয়ে বিশেষজ্ঞ ডাক্তার দেখাতে চান?
        </h2>
        <p className="text-xs sm:text-sm text-muted-foreground">
          নিচের সাধারণ শারীরিক লক্ষণগুলোতে ট্যাপ করুন অথবা আপনার কাঙ্ক্ষিত বিশেষজ্ঞ বিভাগ নির্বাচন করুন।
        </p>
      </div>

      {/* Symptom Quick Shortcuts */}
      <div className="rounded-2xl border border-border/80 bg-muted/30 p-3.5 sm:p-5 space-y-3">
        <div className="flex items-center gap-2 text-xs font-bold text-foreground">
          <Sparkles className="h-4 w-4 text-primary" />
          <span>সাধারণ স্বাস্থ্য সমস্যা বা লক্ষণের দ্রুত শর্টকাট:</span>
        </div>
        <div className="flex flex-wrap gap-1.5 sm:gap-2">
          {COMMON_SYMPTOM_SHORTCUTS.map((symptom) => {
            const isSelected = selectedDept === symptom.dept;
            return (
              <button
                key={symptom.label}
                type="button"
                onClick={() => onSelectDepartment(symptom.dept)}
                className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-xl border transition-all cursor-pointer ${
                  isSelected
                    ? "bg-primary text-white border-primary shadow-xs scale-102"
                    : "bg-background hover:bg-primary/10 hover:border-primary/40 text-foreground border-border/80 shadow-2xs"
                }`}
              >
                <span>{symptom.label}</span>
                <ArrowRight className="h-3 w-3 opacity-70" />
              </button>
            );
          })}
        </div>
      </div>

      {/* Search Bar */}
      <div className="relative max-w-md mx-auto">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="বিভাগ বা রোগের নাম দিয়ে খুঁজুন (উদাঃ হৃদরোগ, মেডিসিন)..."
          className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-background border border-border text-sm placeholder:text-muted-foreground focus:outline-hidden focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => setSearchQuery("")}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground hover:text-foreground font-bold px-1.5 py-0.5"
          >
            ক্লিয়ার
          </button>
        )}
      </div>

      {/* Department Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
        {filteredDepartments.map((dept) => {
          const Icon = DEPT_ICONS[dept.value] || Stethoscope;
          const count = doctorCountsByDept[dept.value] || 0;
          const clinicalFocus = CLINICAL_FOCUS_MAP[dept.value]?.bn;
          const isSelected = selectedDept === dept.value;

          return (
            <button
              key={dept.value}
              type="button"
              onClick={() => onSelectDepartment(dept.value)}
              className={`flex flex-col text-left p-4 rounded-2xl border transition-all cursor-pointer group relative overflow-hidden ${
                isSelected
                  ? "bg-primary/10 border-primary ring-2 ring-primary/30 shadow-md"
                  : "bg-card hover:bg-muted/40 border-border/80 hover:border-primary/40 shadow-xs hover:shadow-sm"
              }`}
            >
              <div className="flex items-start justify-between gap-3 mb-2">
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-xl shrink-0 transition-transform group-hover:scale-105 ${
                    isSelected
                      ? "bg-primary text-white"
                      : "bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white"
                  }`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-muted text-muted-foreground border border-border/50 shrink-0">
                  {count} জন ডাক্তার
                </span>
              </div>

              <h3 className="font-heading font-bold text-sm sm:text-base text-foreground group-hover:text-primary transition-colors leading-snug">
                {dept.label}
              </h3>

              {clinicalFocus && (
                <p className="text-[11px] text-muted-foreground line-clamp-2 mt-1 leading-relaxed">
                  {clinicalFocus}
                </p>
              )}

              <div className="mt-3 pt-2.5 border-t border-border/40 flex items-center justify-between text-xs font-bold text-primary">
                <span>ডাক্তার তালিকা দেখুন</span>
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
