"use client";

import { useState, useMemo } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Stethoscope } from "lucide-react";
import { Doctor } from "@/services/db";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import dynamic from "next/dynamic";
import { DoctorCard } from "./doctors/DoctorCard";
import { DirectoryFilterBar } from "./doctors/DirectoryFilterBar";
import { getDepartmentSeoConfig } from "@/data/doctorSeoData";
import { detectUpazilaFromText } from "@/data/feniLocations";
import { getDoctorDiseaseKeywords } from "@/components/consultants/consultantData";
import { matchesHospitalDoctor } from "@/data/feniHospitalsData";
import { toBanglaNums } from "@/lib/utils";
import {
  isDoctorAvailableToday,
  extractTodayIntent,
  getBangladeshDayInfo,
} from "@/lib/doctorAvailability";
import {
  getChamberSearchAliases,
  getSpecialtySearchAliases,
  transliterateBengaliToEnglish,
} from "@/lib/transliteration";

const DepartmentSeoHero = dynamic(
  () => import("@/components/consultants/DepartmentSeoHero")
);
const DoctorSerialModal = dynamic(
  () => import("./doctors/DoctorModals").then((m) => m.DoctorSerialModal)
);

interface DoctorDirectoryProps {
  doctors?: Doctor[];
  limit?: number;
  initialDept?: string;
  initialUpazila?: string;
  initialChamber?: string;
  isDepartmentPage?: boolean;
  isLocationPage?: boolean;
}

const INITIAL_VISIBLE_COUNT = 9;

function isDiabetesDoctor(doc: Doctor): boolean {
  if (doc.department === "diabetes") return true;
  const spec = (doc.specialty || "").toLowerCase();
  return ["ডায়াবেটিস", "diabetes", "হরমোন", "hormone", "থাইরয়েড", "thyroid", "endocrin"].some((k) =>
    spec.includes(k)
  );
}

function normalizeBengaliQuery(str: string): string {
  return str
    .toLowerCase()
    .normalize("NFC")
    .replace(/\u09AF\u09BC/g, "য়")
    .replace(/\u09A1\u09BC/g, "ড়")
    .replace(/\u09A2\u09BC/g, "ঢ়");
}

export default function DoctorDirectory({
  doctors = [],
  limit,
  initialDept = "all",
  initialUpazila = "all",
  initialChamber = "all",
  isDepartmentPage = false,
  isLocationPage = false,
}: DoctorDirectoryProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const chamberQueryParam =
    searchParams?.get("chamber") ||
    searchParams?.get("hospital") ||
    initialChamber ||
    "all";
  const todayQueryParam =
    searchParams?.get("today") === "true" ||
    searchParams?.get("available") === "today";

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDept, setSelectedDept] = useState(initialDept || "all");
  const [selectedUpazila, setSelectedUpazila] = useState(initialUpazila || "all");
  const [selectedChamber, setSelectedChamber] = useState(chamberQueryParam);
  const [isAvailableTodayOnly, setIsAvailableTodayOnly] = useState(todayQueryParam);

  const [prevInitialDept, setPrevInitialDept] = useState(initialDept);
  const [prevInitialUpazila, setPrevInitialUpazila] = useState(initialUpazila);
  const [prevChamberParam, setPrevChamberParam] = useState(chamberQueryParam);
  const [prevTodayParam, setPrevTodayParam] = useState(todayQueryParam);

  if (initialDept !== prevInitialDept) {
    setPrevInitialDept(initialDept);
    setSelectedDept(initialDept || "all");
  }
  if (initialUpazila !== prevInitialUpazila) {
    setPrevInitialUpazila(initialUpazila);
    setSelectedUpazila(initialUpazila || "all");
  }
  if (chamberQueryParam !== prevChamberParam) {
    setPrevChamberParam(chamberQueryParam);
    setSelectedChamber(chamberQueryParam);
  }
  if (todayQueryParam !== prevTodayParam) {
    setPrevTodayParam(todayQueryParam);
    setIsAvailableTodayOnly(todayQueryParam);
  }

  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE_COUNT);
  const [activeSerialDoctor, setActiveSerialDoctor] = useState<Doctor | null>(null);

  const todayInfo = useMemo(() => getBangladeshDayInfo(), []);

  const handleDeptChange = (deptId: string) => {
    if (deptId === "all" || deptId === "other") {
      router.push("/consultants");
    } else {
      router.push(`/consultants/department/${deptId}`);
    }
  };

  const handleUpazilaChange = (upzId: string) => {
    if (isDepartmentPage) {
      setSelectedUpazila(upzId);
      setVisibleCount(INITIAL_VISIBLE_COUNT);
      return;
    }
    if (upzId === "all") {
      router.push("/consultants");
    } else {
      router.push(`/consultants/location/${upzId}`);
    }
  };

  const handleResetFilters = () => {
    setIsAvailableTodayOnly(false);
    if (isDepartmentPage) {
      setSelectedUpazila("all");
      setSelectedChamber("all");
      setSearchQuery("");
      setVisibleCount(INITIAL_VISIBLE_COUNT);
      return;
    }
    if (isLocationPage) {
      router.push("/consultants");
      return;
    }
    setSelectedUpazila("all");
    setSelectedDept("all");
    setSelectedChamber("all");
    setSearchQuery("");
    setVisibleCount(INITIAL_VISIBLE_COUNT);
  };

  // Precompute upazila, search index, and real-time today availability for each doctor
  const doctorsWithUpazila = useMemo(() => {
    return doctors.map((doc) => {
      const resolvedUpazila =
        doc.upazila || (doc.chamberAddress ? detectUpazilaFromText(doc.chamberAddress) : "feni-sadar");
      const transliteratedName = transliterateBengaliToEnglish(doc.name);
      const specialtyAliases = getSpecialtySearchAliases(`${doc.specialty} ${doc.department}`);
      const chamberAliases = getChamberSearchAliases(doc);
      const diseaseKeywords = getDoctorDiseaseKeywords(doc);
      const rawSearchable = `${doc.name} ${transliteratedName} ${doc.nameEn || ""} ${doc.slug || ""} ${doc.specialty} ${specialtyAliases} ${doc.degrees || ""} ${doc.designation || ""} ${doc.chamberName} ${doc.chamberAddress} ${chamberAliases} ${diseaseKeywords}`;
      const searchIndex = normalizeBengaliQuery(rawSearchable);
      const isAvailableToday = isDoctorAvailableToday(doc);

      return {
        ...doc,
        resolvedUpazila,
        searchIndex,
        isAvailableToday,
      };
    });
  }, [doctors]);

  // Single-pass computation of department, upazila, and available-today counts
  const { departmentCounts, upazilaCounts, availableTodayCount } = useMemo(() => {
    const deptMap: Record<string, number> = { all: doctorsWithUpazila.length };
    const upzMap: Record<string, number> = { all: doctorsWithUpazila.length };
    let availableCount = 0;

    for (let i = 0; i < doctorsWithUpazila.length; i++) {
      const doc = doctorsWithUpazila[i];
      if (doc.isAvailableToday) {
        availableCount++;
      }
      const dept = doc.department || "other";
      deptMap[dept] = (deptMap[dept] || 0) + 1;
      if (isDiabetesDoctor(doc)) {
        deptMap["diabetes"] = (deptMap["diabetes"] || 0) + 1;
      }
      const upz = doc.resolvedUpazila || "feni-sadar";
      upzMap[upz] = (upzMap[upz] || 0) + 1;
    }

    return { departmentCounts: deptMap, upazilaCounts: upzMap, availableTodayCount: availableCount };
  }, [doctorsWithUpazila]);

  const filteredDoctors = useMemo(() => {
    const rawQ = searchQuery.trim();
    const { hasTodayIntent, cleanedQuery } = extractTodayIntent(rawQ);
    const q = normalizeBengaliQuery(cleanedQuery);

    return doctorsWithUpazila.filter((doc) => {
      // 1. Available Today check
      if ((isAvailableTodayOnly || hasTodayIntent) && !doc.isAvailableToday) {
        return false;
      }

      // 2. Search query check
      let matchesSearch = true;
      if (q) {
        matchesSearch = doc.searchIndex.includes(q);

        if (!matchesSearch) {
          const cleaned = q.replace(/[.,/#!$%^&*;:{}=\-_`~()]/g, " ").replace(/\s+/g, " ").trim();
          const tokens = cleaned.split(" ").filter((t) => t.length > 1 && t !== "dr" && t !== "ডাঃ" && t !== "doctor");
          if (tokens.length > 0) {
            matchesSearch = tokens.every((token) => doc.searchIndex.includes(token));
          }
        }
      }

      // 3. Department check
      const matchesDept =
        selectedDept === "all" ||
        doc.department === selectedDept ||
        (selectedDept === "diabetes" && isDiabetesDoctor(doc));

      // 4. Upazila check
      const matchesUpazila = selectedUpazila === "all" || doc.resolvedUpazila === selectedUpazila;

      // 5. Hospital / Chamber check
      const matchesChamber =
        selectedChamber === "all" || matchesHospitalDoctor(doc, selectedChamber);

      return matchesSearch && matchesDept && matchesUpazila && matchesChamber;
    });
  }, [doctorsWithUpazila, searchQuery, isAvailableTodayOnly, selectedDept, selectedUpazila, selectedChamber]);

  const displayedDoctors = limit ? filteredDoctors.slice(0, limit) : filteredDoctors.slice(0, visibleCount);
  const deptSeo = getDepartmentSeoConfig(selectedDept);

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Screen Reader Live Announcement */}
      <div aria-live="polite" role="status" aria-atomic="true" className="sr-only">
        {`${toBanglaNums(filteredDoctors.length)} জন ডাক্তার পাওয়া গেছে`}
      </div>

      {/* Contextual Department SEO Hero if a specialty is selected */}
      {!isDepartmentPage && !isLocationPage && deptSeo && (
        <DepartmentSeoHero
          seoConfig={deptSeo}
          matchingDoctorsCount={filteredDoctors.length}
          onReset={() => handleDeptChange("all")}
        />
      )}

      {/* Unified Modern Filter Bar */}
      <DirectoryFilterBar
        searchQuery={searchQuery}
        onSearchChange={(val) => {
          setSearchQuery(val);
          setVisibleCount(INITIAL_VISIBLE_COUNT);
        }}
        onClearSearch={() => {
          setSearchQuery("");
          setVisibleCount(INITIAL_VISIBLE_COUNT);
        }}
        isAvailableTodayOnly={isAvailableTodayOnly}
        onToggleAvailableToday={() => {
          setIsAvailableTodayOnly((prev) => !prev);
          setVisibleCount(INITIAL_VISIBLE_COUNT);
        }}
        availableTodayCount={availableTodayCount}
        todayNameBn={todayInfo.nameBn}
        selectedDept={selectedDept}
        onDeptChange={handleDeptChange}
        departmentCounts={departmentCounts}
        selectedUpazila={selectedUpazila}
        onUpazilaChange={handleUpazilaChange}
        upazilaCounts={upazilaCounts}
        selectedChamber={selectedChamber}
        onSelectChamber={(chamberId) => {
          setSelectedChamber(chamberId);
          setVisibleCount(INITIAL_VISIBLE_COUNT);
        }}
        totalFilteredCount={filteredDoctors.length}
        totalDoctorsCount={doctorsWithUpazila.length}
        onResetAll={handleResetFilters}
        isDepartmentPage={isDepartmentPage}
        isLocationPage={isLocationPage}
      />

      {/* Doctors Grid */}
      {displayedDoctors.length > 0 ? (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {displayedDoctors.map((doc) => (
              <DoctorCard
                key={doc.id}
                doctor={doc}
                onSerialClick={setActiveSerialDoctor}
              />
            ))}
          </div>

          {/* Load More Button */}
          {!limit && displayedDoctors.length < filteredDoctors.length && (
            <div className="text-center pt-4">
              <Button
                variant="outline"
                onClick={() => setVisibleCount((prev) => prev + 9)}
                className="px-6 py-2.5 rounded-xl text-sm font-semibold border-border hover:bg-muted cursor-pointer shadow-xs"
              >
                আরও ডাক্তার দেখুন ({toBanglaNums(filteredDoctors.length - displayedDoctors.length)} জন বাকি)
              </Button>
            </div>
          )}
        </div>
      ) : (
        <Card className="p-8 sm:p-12 text-center rounded-3xl border-dashed border-2 border-border/80 bg-muted/10">
          <Stethoscope className="h-12 w-12 mx-auto text-muted-foreground/50 mb-3" />
          <h3 className="font-heading font-bold text-base sm:text-lg text-secondary dark:text-white mb-1">
            কোনো ডাক্তার পাওয়া যায়নি
          </h3>
          <p className="text-xs sm:text-sm text-muted-foreground max-w-md mx-auto mb-4">
            {isAvailableTodayOnly
              ? `আজ (${todayInfo.nameBn}) আপনার ফিল্টারের সাথে মিলে এমন কোনো ডাক্তারের চেম্বার পাওয়া যায়নি। অন্যান্য দিন বা বিভাগে দেখতে ফিল্টার মুছুন।`
              : "অনুগ্রহ করে অন্য কোনো কি-ওয়ার্ড, বিভাগ বা চেম্বার দিয়ে পুনরায় চেষ্টা করুন।"}
          </p>
          <Button
            variant="outline"
            size="sm"
            onClick={handleResetFilters}
            className="rounded-xl cursor-pointer"
          >
            ফিল্টার রিসেট করুন
          </Button>
        </Card>
      )}

      {/* Serial Dialing Modal */}
      {activeSerialDoctor && (
        <DoctorSerialModal
          doctor={activeSerialDoctor}
          onClose={() => setActiveSerialDoctor(null)}
        />
      )}
    </div>
  );
}
