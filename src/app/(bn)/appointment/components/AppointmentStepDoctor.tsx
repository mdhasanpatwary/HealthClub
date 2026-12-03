"use client";

import { useState, useMemo } from "react";
import {
  Search,
  Building2,
  Calendar,
  Clock,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  ArrowLeft,
  ArrowRight,
  UserCheck,
} from "lucide-react";
import type { AppointmentDoctorItem } from "@/dal/doctorQueries";
import { DepartmentOption } from "@/data/departments";
import { isDoctorFridaySpecialist } from "@/lib/doctorChamberUtils";
import { Badge } from "@/components/ui/badge";

interface AppointmentStepDoctorProps {
  doctors: AppointmentDoctorItem[];
  selectedDept: string;
  departmentOptions: readonly DepartmentOption[];
  selectedDoctor: AppointmentDoctorItem | null;
  onSelectDoctor: (doctor: AppointmentDoctorItem) => void;
  onBackToDept: () => void;
}

export function AppointmentStepDoctor({
  doctors,
  selectedDept,
  departmentOptions,
  selectedDoctor,
  onSelectDoctor,
  onBackToDept,
}: AppointmentStepDoctorProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterFridayOnly, setFilterFridayOnly] = useState(false);

  // Department Label
  const deptLabel = useMemo(() => {
    const found = departmentOptions.find((d) => d.value === selectedDept);
    return found ? found.label : "নির্বাচিত বিভাগ";
  }, [departmentOptions, selectedDept]);

  // Filter doctors by selected department, query, and friday filter
  const filteredDoctors = useMemo(() => {
    return doctors.filter((doc) => {
      // Dept match
      const deptMatch =
        doc.department?.toLowerCase() === selectedDept.toLowerCase() ||
        (selectedDept === "diabetes" &&
          (doc.specialty?.toLowerCase().includes("diabet") ||
            doc.specialty?.includes("ডায়াবেটিস") ||
            doc.specialty?.includes("ডায়াবেটিস")));

      if (!deptMatch) return false;

      // Friday filter
      if (filterFridayOnly && !isDoctorFridaySpecialist(doc)) {
        return false;
      }

      // Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const text = `${doc.name} ${doc.nameEn || ""} ${doc.specialty} ${doc.chamberName || ""} ${doc.degrees || ""}`.toLowerCase();
        if (!text.includes(q)) return false;
      }

      return true;
    });
  }, [doctors, selectedDept, filterFridayOnly, searchQuery]);

  return (
    <div className="space-y-6">
      {/* Top Header & Back Button */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 p-4 rounded-2xl bg-primary/10 border border-primary/20">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBackToDept}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-background hover:bg-muted text-foreground border border-border text-xs font-bold transition-all cursor-pointer shadow-2xs shrink-0"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>বিভাগ পরিবর্তন</span>
          </button>
          <div>
            <span className="text-[11px] font-bold text-primary block leading-none">
              ধাপ ০২: ডাক্তার নির্বাচন
            </span>
            <h2 className="font-heading font-extrabold text-base sm:text-lg text-foreground">
              {deptLabel}
            </h2>
          </div>
        </div>

        <span className="text-xs font-bold px-3 py-1 rounded-full bg-background border border-border/80 text-foreground self-start sm:self-auto">
          মোট {filteredDoctors.length} জন বিশেষজ্ঞ
        </span>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row gap-2.5 items-stretch sm:items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="ডাক্তারের নাম বা চেম্বার দিয়ে খুঁজুন..."
            className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-background border border-border text-sm placeholder:text-muted-foreground focus:outline-hidden focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
          />
        </div>

        {/* Friday Specialist Filter Pill */}
        <button
          type="button"
          onClick={() => setFilterFridayOnly(!filterFridayOnly)}
          className={`inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-2xl border text-xs font-bold transition-all cursor-pointer select-none ${
            filterFridayOnly
              ? "bg-emerald-600 text-white border-emerald-600 shadow-xs"
              : "bg-background hover:bg-muted text-foreground border-border"
          }`}
        >
          <Sparkles className="h-3.5 w-3.5" />
          <span>শুধুমাত্র শুক্রবার বিশেষজ্ঞ</span>
        </button>
      </div>

      {/* Doctor Cards Grid */}
      {filteredDoctors.length === 0 ? (
        <div className="text-center py-12 px-4 rounded-3xl border border-dashed border-border bg-muted/20 space-y-3">
          <div className="h-12 w-12 rounded-2xl bg-muted text-muted-foreground flex items-center justify-center mx-auto">
            <UserCheck className="h-6 w-6" />
          </div>
          <h3 className="font-heading font-bold text-base text-foreground">
            কোনো ডাক্তার পাওয়া যায়নি
          </h3>
          <p className="text-xs text-muted-foreground max-w-md mx-auto">
            আপনার ফিল্টার বা সার্চ কোয়েরির সাথে কোনো বিশেষজ্ঞ মেলেনি। অনুগ্রহ করে সার্চ পরিবর্তন করুন বা অন্য কোনো বিভাগ নির্বাচন করুন।
          </p>
          <button
            type="button"
            onClick={onBackToDept}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary text-white text-xs font-bold hover:bg-primary/90 transition-all cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>অন্যান্য বিভাগ ব্রাউজ করুন</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredDoctors.map((doc) => {
            const isSelected = selectedDoctor?.id === doc.id;
            const isFridaySpecialist = isDoctorFridaySpecialist(doc);
            const isPartnerChamber = Boolean(
              doc.partnerId &&
                (!doc.upazila || doc.upazila === "feni-sadar")
            );

            return (
              <div
                key={doc.id}
                className={`flex flex-col justify-between p-4 sm:p-5 rounded-3xl border transition-all relative ${
                  isSelected
                    ? "bg-primary/10 border-primary ring-2 ring-primary/40 shadow-md"
                    : "bg-card hover:bg-muted/20 border-border/80 shadow-xs hover:shadow-sm"
                }`}
              >
                {/* Header: Name, Specialty, Badges */}
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {isPartnerChamber && (
                      <Badge className="bg-emerald-600/15 text-emerald-800 dark:text-emerald-300 border-emerald-500/30 text-[10px] font-bold py-0.5 px-2 rounded-full">
                        <ShieldCheck className="h-3 w-3 mr-1 text-emerald-600 dark:text-emerald-400" />
                        <span>পার্টনার চেম্বার</span>
                      </Badge>
                    )}
                    {isFridaySpecialist && (
                      <Badge variant="outline" className="text-[10px] font-semibold text-emerald-800 dark:text-emerald-300 border-emerald-500/30 bg-emerald-500/10 py-0.5 px-2 rounded-full">
                        <Sparkles className="h-3 w-3 mr-1 text-primary" />
                        <span>শুক্রবার চেম্বার</span>
                      </Badge>
                    )}
                    <Badge variant="outline" className="text-[10px] text-muted-foreground border-border/60 py-0.5 px-2 rounded-full">
                      ভেরিফাইড শিডিউল
                    </Badge>
                  </div>

                  <div>
                    <h3 className="font-heading font-extrabold text-base sm:text-lg text-foreground leading-tight">
                      {doc.name}
                    </h3>
                    {doc.nameEn && (
                      <p className="text-xs text-muted-foreground font-sans">
                        {doc.nameEn}
                      </p>
                    )}
                    <p className="text-xs font-bold text-primary mt-0.5">
                      {doc.specialty}
                    </p>
                  </div>

                  {doc.degrees && (
                    <p className="text-[11px] text-muted-foreground line-clamp-2 leading-relaxed bg-muted/40 p-2 rounded-xl">
                      {doc.degrees}
                    </p>
                  )}

                  {/* Chamber, Schedule & Fee Info */}
                  <div className="space-y-1.5 pt-1 text-xs">
                    <div className="flex items-center gap-2 text-foreground font-medium">
                      <Building2 className="h-3.5 w-3.5 text-primary shrink-0" />
                      <span className="truncate">
                        {doc.chamberName}
                        {doc.roomNo ? ` (${doc.roomNo})` : ""}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Calendar className="h-3.5 w-3.5 text-primary shrink-0" />
                      <span className="truncate">{doc.visitingDays || "নিয়মিত চেম্বার"}</span>
                    </div>

                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Clock className="h-3.5 w-3.5 text-primary shrink-0" />
                      <span className="truncate">{doc.visitingHours || "চেম্বার সময়সূচী"}</span>
                    </div>

                    {doc.consultationFee && (
                      <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-800 dark:text-amber-300 bg-amber-500/10 border border-amber-500/20 px-2.5 py-1 rounded-xl mt-1">
                        <span>ভিজিট ফি:</span>
                        <span>{doc.consultationFee}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Selection Action Button */}
                <div className="pt-4 mt-3 border-t border-border/60">
                  <button
                    type="button"
                    onClick={() => onSelectDoctor(doc)}
                    className={`w-full py-2.5 px-4 rounded-xl font-heading font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all cursor-pointer ${
                      isSelected
                        ? "bg-primary text-white shadow-xs"
                        : "bg-primary/10 hover:bg-primary hover:text-white text-primary border border-primary/20"
                    }`}
                  >
                    {isSelected ? (
                      <>
                        <CheckCircle2 className="h-4 w-4" />
                        <span>নির্বাচিত হয়েছে — পরবর্তী ধাপে যান</span>
                      </>
                    ) : (
                      <>
                        <span>এই ডাক্তারকে নির্বাচন করুন</span>
                        <ArrowRight className="h-4 w-4" />
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
