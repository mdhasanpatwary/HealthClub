"use client";

import { useState, useMemo, useRef, useCallback, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Doctor } from "@/services/db";
import { toast } from "sonner";
import { logger } from "@/lib/logger";
import { trackEvent } from "@/lib/analytics";
import { useDirectorySearchTelemetry } from "@/hooks/useDirectorySearchTelemetry";
import { useDirectoryFilters } from "@/hooks/useDirectoryFilters";
import {
  enrichDoctorForDirectory,
  computeDoctorDirectoryCounts,
  normalizeBengaliQuery,
  EnrichedDoctor,
} from "./doctorDirectoryUtils";
import { DoctorDirectoryContextValue } from "./DoctorDirectoryContext";
import { getDepartmentSeoConfig } from "@/data/doctorSeoData";
import { matchesHospitalDoctor, FENI_HOSPITALS_DIRECTORY } from "@/data/feniHospitalsData";
import { DEPARTMENTS } from "@/components/consultants/consultantData";
import { getBangladeshDayInfo, isAvailableOnDay } from "@/lib/doctorAvailability";
import {
  DoctorDayFilter,
  parseDoctorDayFilterParam,
  extractDoctorDayIntent,
} from "@/lib/dateUtils";
import { matchDoctorQuery } from "@/data/doctorSearchSynonyms";
import { scoreBilingualSearch } from "@/lib/search/bilingualSearchMatcher";

export interface UseDoctorFiltersOptions {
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

export function useDoctorFilters({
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
}: UseDoctorFiltersOptions) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const urlSearchQuery = (searchParams?.get("search") || searchParams?.get("q") || "").trim();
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

  const {
    searchQuery,
    setSearchQuery: setDirectorySearchQuery,
    clearSearch,
    deferredSearchQuery,
    visibleCount,
    setVisibleCount,
    resetPagination,
    updateUrlParams,
    getDisplayedItems,
  } = useDirectoryFilters({
    initialVisibleCount: INITIAL_VISIBLE_COUNT,
    pageSize: 9,
    limit,
    initialSearchQuery: urlSearchQuery,
  });

  const [selectedDeptOverride, setSelectedDeptOverride] = useState<string | null>(null);
  const [selectedUpazilaOverride, setSelectedUpazilaOverride] = useState<string | null>(null);
  const [selectedChamberOverride, setSelectedChamberOverride] = useState<string | null>(null);
  const [selectedDayOverride, setSelectedDayOverride] = useState<DoctorDayFilter | null>(null);

  const selectedDept = selectedDeptOverride ?? (initialDept || "all");
  const selectedUpazila = selectedUpazilaOverride ?? (initialUpazila || "all");
  const selectedChamber = selectedChamberOverride ?? chamberQueryParam;
  const selectedDay = selectedDayOverride ?? initialDayFilter;

  const setSelectedDept = useCallback((dept: string | ((prev: string) => string)) => {
    setSelectedDeptOverride((prev) => (typeof dept === "function" ? dept(prev ?? (initialDept || "all")) : dept));
  }, [initialDept]);

  const setSelectedUpazila = useCallback((upz: string | ((prev: string) => string)) => {
    setSelectedUpazilaOverride((prev) => (typeof upz === "function" ? upz(prev ?? (initialUpazila || "all")) : upz));
  }, [initialUpazila]);

  const setSelectedChamber = useCallback((chamber: string | ((prev: string) => string)) => {
    setSelectedChamberOverride((prev) => (typeof chamber === "function" ? chamber(prev ?? chamberQueryParam) : chamber));
  }, [chamberQueryParam]);

  const setSelectedDay = useCallback((day: DoctorDayFilter | ((prev: DoctorDayFilter) => DoctorDayFilter)) => {
    setSelectedDayOverride((prev) => (typeof day === "function" ? day(prev ?? initialDayFilter) : day));
  }, [initialDayFilter]);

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
    if (!urlSearchQuery || hasLoadedAll || !lazyFetchUrl) return;
    const timer = window.setTimeout(() => {
      void ensureAllDoctorsLoaded();
    }, 0);
    return () => window.clearTimeout(timer);
  }, [urlSearchQuery, hasLoadedAll, lazyFetchUrl, ensureAllDoctorsLoaded]);

  const effectiveDoctors = lazyFetchUrl && hasLoadedAll ? loadedDoctors : doctors;
  const todayInfo = useMemo(() => getBangladeshDayInfo(), []);

  const handleClearSearch = useCallback(() => {
    clearSearch();
    if (urlSearchQuery) {
      updateUrlParams({ search: null, q: null });
    }
  }, [clearSearch, urlSearchQuery, updateUrlParams]);

  const handleDeptChange = useCallback((deptId: string) => {
    if (deptId === "all" || deptId === "other") {
      router.push("/consultants");
    } else {
      router.push(`/consultants/department/${deptId}`);
    }
  }, [router]);

  const handleUpazilaChange = useCallback((upzId: string) => {
    if (isDepartmentPage) {
      setSelectedUpazila(upzId);
      resetPagination();
      return;
    }
    if (upzId === "all") {
      router.push("/consultants");
    } else {
      router.push(`/consultants/location/${upzId}`);
    }
  }, [isDepartmentPage, router, setSelectedUpazila, resetPagination]);

  const handleSelectDay = useCallback((day: DoctorDayFilter) => {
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
    resetPagination();
  }, [isFridayPage, router, ensureAllDoctorsLoaded, setSelectedDay, resetPagination]);

  const handleToggleAvailableToday = useCallback(() => {
    if (isFridayPage) {
      router.push("/consultants");
      return;
    }
    void ensureAllDoctorsLoaded();
    setSelectedDay((prev) => (prev === "today" ? "all" : "today"));
    resetPagination();
  }, [isFridayPage, router, ensureAllDoctorsLoaded, setSelectedDay, resetPagination]);

  const handleResetFilters = useCallback(() => {
    setSelectedDay(isFridayPage ? 5 : "all");
    if (isDepartmentPage) {
      setSelectedUpazila("all");
      setSelectedChamber("all");
      handleClearSearch();
      return;
    }
    if (isLocationPage) {
      router.push("/consultants");
      return;
    }
    setSelectedUpazila("all");
    setSelectedDept("all");
    setSelectedChamber("all");
    handleClearSearch();
  }, [isFridayPage, isDepartmentPage, isLocationPage, router, setSelectedDay, setSelectedUpazila, setSelectedChamber, setSelectedDept, handleClearSearch]);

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

      // 2. Search query check (Banglish synonyms + Unicode NFC + Levenshtein-1 typo tolerance)
      let matchesSearch = true;
      if (q) {
        matchesSearch =
          matchDoctorQuery(doc.searchIndex, q) ||
          scoreBilingualSearch(doc.bilingualIndex, cleanedQuery) > 0;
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

  const displayedDoctors = getDisplayedItems(filteredDoctors);

  // Telemetry: track debounced doctor search and filter interactions
  useEffect(() => {
    const trimmed = deferredSearchQuery.trim();
    if (trimmed || selectedDept !== "all" || selectedUpazila !== "all") {
      trackEvent("doctor_search", {
        search_term: trimmed || undefined,
        query: trimmed || undefined,
        specialty: selectedDept !== "all" ? selectedDept : undefined,
        upazila: selectedUpazila !== "all" ? selectedUpazila : undefined,
        result_count: filteredDoctors.length,
      });
    }
  }, [deferredSearchQuery, selectedDept, selectedUpazila, filteredDoctors.length]);

  useDirectorySearchTelemetry({
    directory: "doctor",
    locale: "bn",
    query: deferredSearchQuery,
    resultCount: filteredDoctors.length,
    enabled: !isLoadingAll,
  });

  const deptSeo = getDepartmentSeoConfig(selectedDept);

  const activeDeptLabel = useMemo(
    () => DEPARTMENTS.find((d) => d.id === selectedDept)?.labelBn,
    [selectedDept]
  );
  const activeChamberLabel = useMemo(
    () => FENI_HOSPITALS_DIRECTORY.find((h) => h.id === selectedChamber)?.shortNameBn,
    [selectedChamber]
  );

  const contextValue: DoctorDirectoryContextValue = useMemo(
    () => ({
      searchQuery,
      onSearchChange: (val) => {
        setDirectorySearchQuery(val);
        if (val.trim()) void ensureAllDoctorsLoaded();
      },
      onClearSearch: handleClearSearch,
      selectedDept,
      selectedUpazila,
      selectedChamber,
      selectedDay,
      onDeptChange: handleDeptChange,
      onUpazilaChange: handleUpazilaChange,
      onSelectChamber: (chamberId) => {
        if (chamberId !== "all") void ensureAllDoctorsLoaded();
        setSelectedChamber(chamberId);
        resetPagination();
      },
      onSelectDay: handleSelectDay,
      onToggleAvailableToday: handleToggleAvailableToday,
      onResetAll: handleResetFilters,
      departmentCounts:
        hasLoadedAll || !initialDepartmentCounts ? departmentCounts : initialDepartmentCounts,
      upazilaCounts:
        hasLoadedAll || !initialUpazilaCounts ? upazilaCounts : initialUpazilaCounts,
      dayCounts:
        hasLoadedAll || !initialDayCounts ? dayCounts : initialDayCounts,
      availableTodayCount:
        hasLoadedAll || initialAvailableTodayCount === undefined
          ? availableTodayCount
          : initialAvailableTodayCount,
      totalFilteredCount:
        hasLoadedAll
          ? filteredDoctors.length
          : (initialTotalDoctorsCount ?? filteredDoctors.length),
      totalDoctorsCount:
        hasLoadedAll
          ? doctorsWithUpazila.length
          : (initialTotalDoctorsCount ?? doctorsWithUpazila.length),
      todayNameBn: todayInfo.nameBn,
      todayDayIndex: todayInfo.index,
      activeDeptLabel,
      activeChamberLabel,
      isDepartmentPage,
      isLocationPage,
      isFridayPage,
    }),
    [
      searchQuery,
      selectedDept,
      selectedUpazila,
      selectedChamber,
      selectedDay,
      hasLoadedAll,
      initialDepartmentCounts,
      departmentCounts,
      initialUpazilaCounts,
      upazilaCounts,
      initialDayCounts,
      dayCounts,
      initialAvailableTodayCount,
      availableTodayCount,
      filteredDoctors.length,
      initialTotalDoctorsCount,
      doctorsWithUpazila.length,
      todayInfo.nameBn,
      todayInfo.index,
      activeDeptLabel,
      activeChamberLabel,
      isDepartmentPage,
      isLocationPage,
      isFridayPage,
      setSelectedChamber,
      setDirectorySearchQuery,
      handleClearSearch,
      resetPagination,
      ensureAllDoctorsLoaded,
      handleDeptChange,
      handleUpazilaChange,
      handleSelectDay,
      handleToggleAvailableToday,
      handleResetFilters,
    ]
  );

  return {
    contextValue,
    displayedDoctors,
    filteredDoctors,
    deptSeo,
    selectedDay,
    todayNameBn: todayInfo.nameBn,
    handleDeptChange,
    handleResetFilters,
    hasLoadedAll,
    isLoadingAll,
    fetchError,
    ensureAllDoctorsLoaded,
    initialTotalDoctorsCount,
    visibleCount,
    setVisibleCount,
    activeSerialDoctor,
    setActiveSerialDoctor,
  };
}
