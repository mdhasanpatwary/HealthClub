"use client";

import { useState, useMemo, useDeferredValue, useEffect, useRef, useCallback } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Doctor } from "@/services/db";
import { Button } from "@/components/ui/button";
import { AlertCircle, RefreshCw } from "lucide-react";
import { toast } from "sonner";
import { logger } from "@/lib/logger";
import dynamic from "next/dynamic";
import { FridayDoctorConciergeBanner } from "./doctors/FridayDoctorConciergeBanner";
import { DoctorDirectoryEmptyState } from "./doctors/DoctorDirectoryEmptyState";
import {
  enrichDoctorForDirectory,
  computeDoctorDirectoryCounts,
  normalizeBengaliQuery,
  EnrichedDoctor,
} from "./doctors/doctorDirectoryUtils";
import { DoctorCard } from "./doctors/DoctorCard";
import { DirectoryFilterBar } from "./doctors/DirectoryFilterBar";
import { getDepartmentSeoConfig } from "@/data/doctorSeoData";
import { matchesHospitalDoctor } from "@/data/feniHospitalsData";
import { toBanglaNums } from "@/lib/utils";
import { getBangladeshDayInfo, isAvailableOnDay } from "@/lib/doctorAvailability";
import {
  DoctorDayFilter,
  parseDoctorDayFilterParam,
  extractDoctorDayIntent,
} from "@/lib/dateUtils";
import { matchDoctorQuery } from "@/data/doctorSearchSynonyms";

const DepartmentSeoHero = dynamic(
  () => import("@/components/consultants/DepartmentSeoHero")
);
const DoctorSerialModal = dynamic(
  () => import("./doctors/DoctorModals").then((m) => m.DoctorSerialModal)
);

interface DoctorDirectoryProps {
  doctors?: Doctor[];
  limit?: number;
  lazyFetchUrl?: string;
  initialTotalDoctorsCount?: number;
  initialDepartmentCounts?: Record<string, number>;
  initialUpazilaCounts?: Record<string, number>;
  initialDayCounts?: Record<string, number>;
  initialAvailableTodayCount?: number;
  initialDept?: string;
  initialUpazila?: string;
  initialChamber?: string;
  initialDay?: DoctorDayFilter;
  isDepartmentPage?: boolean;
  isLocationPage?: boolean;
  isFridayPage?: boolean;
}

const INITIAL_VISIBLE_COUNT = 9;

function isDiabetesDoctor(doc: Doctor): boolean {
  if (doc.department === "diabetes") return true;
  const spec = (doc.specialty || "").toLowerCase();
  return ["ডায়াবেটিস", "diabetes", "হরমোন", "hormone", "থাইরয়েড", "thyroid", "endocrin"].some((k) =>
    spec.includes(k)
  );
}

export default function DoctorDirectory({
  doctors = [],
  limit,
  lazyFetchUrl,
  initialTotalDoctorsCount,
  initialDepartmentCounts,
  initialUpazilaCounts,
  initialDayCounts,
  initialAvailableTodayCount,
  initialDept = "all",
  initialUpazila = "all",
  initialChamber = "all",
  initialDay,
  isDepartmentPage = false,
  isLocationPage = false,
  isFridayPage = false,
}: DoctorDirectoryProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const chamberQueryParam =
    searchParams?.get("chamber") || searchParams?.get("hospital") || initialChamber || "all";
  const dayQueryParam = parseDoctorDayFilterParam(searchParams?.get("day"));
  const todayQueryParam =
    searchParams?.get("today") === "true" || searchParams?.get("available") === "today";
  const fridayQueryParam =
    searchParams?.get("friday") === "true" ||
    searchParams?.get("specialist") === "friday" ||
    searchParams?.get("filter") === "friday" ||
    isFridayPage;
  const initialDayFilter: DoctorDayFilter = todayQueryParam
    ? "today"
    : fridayQueryParam
    ? 5
    : initialDay !== undefined
    ? initialDay
    : dayQueryParam !== "all"
    ? dayQueryParam
    : "all";

  const [searchQuery, setSearchQuery] = useState("");
  const deferredSearchQuery = useDeferredValue(searchQuery);
  const [selectedDeptOverride, setSelectedDeptOverride] = useState<string | null>(null);
  const [selectedUpazilaOverride, setSelectedUpazilaOverride] = useState<string | null>(null);
  const [selectedChamberOverride, setSelectedChamberOverride] = useState<string | null>(null);
  const [selectedDayOverride, setSelectedDayOverride] = useState<DoctorDayFilter | null>(null);

  const selectedDept = selectedDeptOverride ?? (initialDept || "all");
  const selectedUpazila = selectedUpazilaOverride ?? (initialUpazila || "all");
  const selectedChamber = selectedChamberOverride ?? chamberQueryParam;
  const selectedDay = selectedDayOverride ?? initialDayFilter;

  const setSelectedDept = (dept: string | ((prev: string) => string)) =>
    setSelectedDeptOverride((prev) => (typeof dept === "function" ? dept(prev ?? (initialDept || "all")) : dept));

  const setSelectedUpazila = (upz: string | ((prev: string) => string)) =>
    setSelectedUpazilaOverride((prev) => (typeof upz === "function" ? upz(prev ?? (initialUpazila || "all")) : upz));

  const setSelectedChamber = (chamber: string | ((prev: string) => string)) =>
    setSelectedChamberOverride((prev) => (typeof chamber === "function" ? chamber(prev ?? chamberQueryParam) : chamber));

  const setSelectedDay = (day: DoctorDayFilter | ((prev: DoctorDayFilter) => DoctorDayFilter)) =>
    setSelectedDayOverride((prev) => (typeof day === "function" ? day(prev ?? initialDayFilter) : day));

  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE_COUNT);
  const [activeSerialDoctor, setActiveSerialDoctor] = useState<Doctor | null>(null);
  const [loadedDoctors, setLoadedDoctors] = useState<Doctor[]>(doctors);
  const [hasLoadedAll, setHasLoadedAll] = useState(!lazyFetchUrl);
  const [isLoadingAll, setIsLoadingAll] = useState(false);
  const [fetchError, setFetchError] = useState<string | null>(null);
  const fetchPromiseRef = useRef<Promise<void> | null>(null);

  const ensureAllDoctorsLoaded = useCallback(async () => {
    if (hasLoadedAll || !lazyFetchUrl) return;
    if (fetchPromiseRef.current) return fetchPromiseRef.current;

    // Check client sessionStorage to eliminate repeat Fast Origin Transfer across views
    try {
      const cached = sessionStorage.getItem("hc_doctors_cards_v1");
      if (cached) {
        const parsed = JSON.parse(cached);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setLoadedDoctors(parsed);
          setHasLoadedAll(true);
          setFetchError(null);
          return;
        }
      }
    } catch {
      // sessionStorage unavailable
    }

    setIsLoadingAll(true);
    setFetchError(null);
    const promise = fetch(lazyFetchUrl)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data: Doctor[] | null) => {
        if (Array.isArray(data) && data.length > 0) {
          setLoadedDoctors(data);
          setHasLoadedAll(true);
          setFetchError(null);
          try {
            sessionStorage.setItem("hc_doctors_cards_v1", JSON.stringify(data));
          } catch {
            // storage quota
          }
        } else {
          throw new Error("ডাক্তারদের তথ্য সঠিকভাবে পাওয়া যায়নি।");
        }
      })
      .catch((err: unknown) => {
        logger.warn("[DoctorDirectory] Failed to load complete doctor cards:", err);
        setFetchError("ডাক্তারদের সম্পূর্ণ তালিকা লোড করতে সমস্যা হয়েছে। ইন্টারনেট সংযোগ পরীক্ষা করে পুনরায় চেষ্টা করুন।");
        toast.error("ডাক্তারদের তালিকা লোড করা যায়নি। পুনরায় চেষ্টা করুন।");
      })
      .finally(() => {
        setIsLoadingAll(false);
        fetchPromiseRef.current = null;
      });

    fetchPromiseRef.current = promise;
    return promise;
  }, [hasLoadedAll, lazyFetchUrl]);

  useEffect(() => {
    if (
      lazyFetchUrl &&
      !hasLoadedAll &&
      (chamberQueryParam !== "all" || initialDayFilter !== "all" || searchQuery.trim() !== "")
    ) {
      queueMicrotask(() => {
        void ensureAllDoctorsLoaded();
      });
    }
  }, [lazyFetchUrl, hasLoadedAll, chamberQueryParam, initialDayFilter, searchQuery, ensureAllDoctorsLoaded]);

  const effectiveDoctors = lazyFetchUrl && hasLoadedAll ? loadedDoctors : doctors;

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
    setSelectedDay(isFridayPage ? 5 : "all");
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
  const doctorsWithUpazila: EnrichedDoctor[] = useMemo(() => {
    return effectiveDoctors.map((doc) => enrichDoctorForDirectory(doc, todayInfo.index));
  }, [effectiveDoctors, todayInfo.index]);

  // Single-pass computation of department, upazila, available-today, and weekly day counts
  const { departmentCounts, upazilaCounts, availableTodayCount, dayCounts } = useMemo(() => {
    return computeDoctorDirectoryCounts(doctorsWithUpazila);
  }, [doctorsWithUpazila]);

  const filteredDoctors = useMemo(() => {
    const rawQ = deferredSearchQuery.trim();
    const { detectedDay, cleanedQuery } = extractDoctorDayIntent(rawQ);
    const q = normalizeBengaliQuery(cleanedQuery);

    // Active day filter: prioritize explicit button selection, but fallback to detected search intent
    const activeDayFilter: DoctorDayFilter =
      selectedDay !== "all" ? selectedDay : (detectedDay || "all");

    return doctorsWithUpazila.filter((doc) => {
      // 1. Day of Week / Today Schedule check
      if (activeDayFilter === "today") {
        if (!doc.isAvailableToday) return false;
      } else if (typeof activeDayFilter === "number") {
        const matchesDay =
          activeDayFilter === 5
            ? doc.isFridaySpecialist
            : isAvailableOnDay(doc.visitingDays, activeDayFilter) ||
              Boolean(doc.chambers?.some((c) => isAvailableOnDay(c.visitingDays, activeDayFilter)));
        if (!matchesDay) return false;
      }

      // 2. Search query check
      let matchesSearch = true;
      if (q) {
        matchesSearch = matchDoctorQuery(doc.searchIndex, q);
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
  }, [doctorsWithUpazila, deferredSearchQuery, selectedDay, selectedDept, selectedUpazila, selectedChamber]);

  const displayedDoctors = limit ? filteredDoctors.slice(0, limit) : filteredDoctors.slice(0, visibleCount);
  const deptSeo = getDepartmentSeoConfig(selectedDept);

  return (
    <div className="space-y-4 sm:space-y-8">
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
          if (val.trim()) void ensureAllDoctorsLoaded();
        }}
        onClearSearch={() => {
          setSearchQuery("");
          setVisibleCount(INITIAL_VISIBLE_COUNT);
        }}
        isAvailableTodayOnly={selectedDay === "today"}
        onToggleAvailableToday={() => {
          if (isFridayPage) {
            router.push("/consultants");
            return;
          }
          void ensureAllDoctorsLoaded();
          setSelectedDay((prev) => (prev === "today" ? "all" : "today"));
          setVisibleCount(INITIAL_VISIBLE_COUNT);
        }}
        availableTodayCount={
          hasLoadedAll || initialAvailableTodayCount === undefined
            ? availableTodayCount
            : initialAvailableTodayCount
        }
        todayNameBn={todayInfo.nameBn}
        selectedDay={selectedDay}
        onSelectDay={(day) => {
          if (day === 5) {
            router.push(isFridayPage ? "/consultants" : "/consultants/friday");
            return;
          }
          if (isFridayPage) {
            router.push("/consultants");
            return;
          }
          if (day !== "all") void ensureAllDoctorsLoaded();
          setSelectedDay(day);
          setVisibleCount(INITIAL_VISIBLE_COUNT);
        }}
        dayCounts={hasLoadedAll || !initialDayCounts ? dayCounts : initialDayCounts}
        todayDayIndex={todayInfo.index}
        selectedDept={selectedDept}
        onDeptChange={handleDeptChange}
        departmentCounts={
          hasLoadedAll || !initialDepartmentCounts ? departmentCounts : initialDepartmentCounts
        }
        selectedUpazila={selectedUpazila}
        onUpazilaChange={handleUpazilaChange}
        upazilaCounts={hasLoadedAll || !initialUpazilaCounts ? upazilaCounts : initialUpazilaCounts}
        selectedChamber={selectedChamber}
        onSelectChamber={(chamberId) => {
          if (chamberId !== "all") void ensureAllDoctorsLoaded();
          setSelectedChamber(chamberId);
          setVisibleCount(INITIAL_VISIBLE_COUNT);
        }}
        totalFilteredCount={
          hasLoadedAll
            ? filteredDoctors.length
            : (initialTotalDoctorsCount ?? filteredDoctors.length)
        }
        totalDoctorsCount={
          hasLoadedAll
            ? doctorsWithUpazila.length
            : (initialTotalDoctorsCount ?? doctorsWithUpazila.length)
        }
        onResetAll={handleResetFilters}
        isDepartmentPage={isDepartmentPage}
        isLocationPage={isLocationPage}
        isFridayPage={isFridayPage}
      />

      {/* Friday Doctor Roster Concierge & Member Benefit Banner (TODO-392) */}
      {selectedDay === 5 && <FridayDoctorConciergeBanner />}

      {/* Resilient Error & Retry Banner */}
      {fetchError && (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 p-4 rounded-2xl bg-destructive/10 border border-destructive/20 text-destructive dark:text-rose-400 text-sm">
          <div className="flex items-center gap-2">
            <AlertCircle className="h-5 w-5 shrink-0" />
            <span>{fetchError}</span>
          </div>
          <Button
            size="sm"
            variant="outline"
            disabled={isLoadingAll}
            onClick={() => void ensureAllDoctorsLoaded()}
            className="shrink-0 border-destructive/30 hover:bg-destructive/15 text-xs font-semibold cursor-pointer"
          >
            <RefreshCw className={`h-3.5 w-3.5 mr-1.5 ${isLoadingAll ? "animate-spin" : ""}`} />
            পুনরায় চেষ্টা করুন (Retry)
          </Button>
        </div>
      )}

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
          {!limit &&
            (displayedDoctors.length < filteredDoctors.length ||
              (!hasLoadedAll && (initialTotalDoctorsCount ?? 0) > displayedDoctors.length)) && (
              <div className="text-center pt-4">
                <Button
                  variant="outline"
                  disabled={isLoadingAll}
                  onClick={async () => {
                    if (!hasLoadedAll) {
                      await ensureAllDoctorsLoaded();
                    }
                    setVisibleCount((prev) => prev + 9);
                  }}
                  className="px-6 py-2.5 rounded-xl text-sm font-semibold border-border hover:bg-muted cursor-pointer shadow-xs"
                >
                  {isLoadingAll
                    ? "ডাক্তার তালিকা লোড হচ্ছে..."
                    : `আরও ডাক্তার দেখুন (${toBanglaNums(
                        Math.max(
                          0,
                          (hasLoadedAll
                            ? filteredDoctors.length
                            : (initialTotalDoctorsCount ?? filteredDoctors.length)) -
                            displayedDoctors.length
                        )
                      )} জন বাকি)`}
                </Button>
              </div>
            )}
        </div>
      ) : (
        <DoctorDirectoryEmptyState
          selectedDay={selectedDay}
          todayNameBn={todayInfo.nameBn}
          onReset={handleResetFilters}
        />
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
