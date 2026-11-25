"use client";

import { useState, useMemo, useDeferredValue, useEffect, useRef, useCallback } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Stethoscope, Sparkles } from "lucide-react";
import { Doctor } from "@/services/db";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import dynamic from "next/dynamic";
import { WhatsAppIcon } from "@/components/ui/SocialBrandIcons";
import {
  generateFridayDoctorConciergeMessage,
  getWhatsAppUniversalUrl,
  openWhatsApp,
} from "@/lib/utils/whatsappHelper";
import { DoctorCard } from "./doctors/DoctorCard";
import { DirectoryFilterBar } from "./doctors/DirectoryFilterBar";
import { getDepartmentSeoConfig } from "@/data/doctorSeoData";
import { detectUpazilaFromText } from "@/data/feniLocations";
import { getDoctorDiseaseKeywords } from "@/components/consultants/consultantData";
import { matchesHospitalDoctor } from "@/data/feniHospitalsData";
import { toBanglaNums } from "@/lib/utils";
import {
  isDoctorAvailableToday,
  isAvailableOnDay,
  getBangladeshDayInfo,
} from "@/lib/doctorAvailability";
import {
  DoctorDayFilter,
  parseDoctorDayFilterParam,
  getDoctorDayFilterLabel,
  extractDoctorDayIntent,
} from "@/lib/dateUtils";
import {
  getChamberSearchAliases,
  getSpecialtySearchAliases,
  transliterateBengaliToEnglish,
} from "@/lib/transliteration";
import {
  getDoctorSearchSynonyms,
  matchDoctorQuery,
} from "@/data/doctorSearchSynonyms";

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
  const [selectedDept, setSelectedDept] = useState(initialDept || "all");
  const [selectedUpazila, setSelectedUpazila] = useState(initialUpazila || "all");
  const [selectedChamber, setSelectedChamber] = useState(chamberQueryParam);
  const [selectedDay, setSelectedDay] = useState<DoctorDayFilter>(initialDayFilter);

  const [prevInitialDept, setPrevInitialDept] = useState(initialDept);
  const [prevInitialUpazila, setPrevInitialUpazila] = useState(initialUpazila);
  const [prevChamberParam, setPrevChamberParam] = useState(chamberQueryParam);
  const [prevDayParam, setPrevDayParam] = useState(initialDayFilter);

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
  if (initialDayFilter !== prevDayParam) {
    setPrevDayParam(initialDayFilter);
    setSelectedDay(initialDayFilter);
  }

  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE_COUNT);
  const [activeSerialDoctor, setActiveSerialDoctor] = useState<Doctor | null>(null);
  const [loadedDoctors, setLoadedDoctors] = useState<Doctor[]>(doctors);
  const [hasLoadedAll, setHasLoadedAll] = useState(!lazyFetchUrl);
  const [isLoadingAll, setIsLoadingAll] = useState(false);
  const fetchPromiseRef = useRef<Promise<void> | null>(null);

  const ensureAllDoctorsLoaded = useCallback(async () => {
    if (hasLoadedAll || !lazyFetchUrl) return;
    if (fetchPromiseRef.current) return fetchPromiseRef.current;

    setIsLoadingAll(true);
    const promise = fetch(lazyFetchUrl)
      .then((res) => (res.ok ? res.json() : null))
      .then((data: Doctor[] | null) => {
        if (Array.isArray(data) && data.length > 0) {
          setLoadedDoctors(data);
          setHasLoadedAll(true);
        }
      })
      .catch(() => {})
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
      void ensureAllDoctorsLoaded();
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
  const doctorsWithUpazila = useMemo(() => {
    return effectiveDoctors.map((doc) => {
      const resolvedUpazila =
        doc.upazila || (doc.chamberAddress ? detectUpazilaFromText(doc.chamberAddress) : "feni-sadar");
      const transliteratedName = transliterateBengaliToEnglish(doc.name);
      const specialtyAliases = getSpecialtySearchAliases(`${doc.specialty} ${doc.department}`);
      const searchSynonyms = getDoctorSearchSynonyms(doc.specialty, doc.department);
      const chamberAliases = getChamberSearchAliases(doc);
      const diseaseKeywords = getDoctorDiseaseKeywords(doc);
      const multiChamberSearchText = Array.isArray(doc.chambers)
        ? doc.chambers.map((c) => `${c.chamberName || ""} ${c.chamberAddress || ""}`).join(" ")
        : "";
      const rawSearchable = `${doc.name} ${transliteratedName} ${doc.nameEn || ""} ${doc.slug || ""} ${doc.specialty} ${specialtyAliases} ${searchSynonyms} ${doc.degrees || ""} ${doc.designation || ""} ${doc.chamberName} ${doc.chamberAddress} ${multiChamberSearchText} ${chamberAliases} ${diseaseKeywords}`;
      const searchIndex = normalizeBengaliQuery(rawSearchable);
      const isAvailableToday =
        isDoctorAvailableToday(doc) ||
        Boolean(
          doc.availableToday !== false &&
            doc.chambers?.some((c) => isAvailableOnDay(c.visitingDays, todayInfo.index))
        );
      const isFridaySpecialist =
        isAvailableOnDay(doc.visitingDays, 5) ||
        Boolean(doc.chambers?.some((c) => isAvailableOnDay(c.visitingDays, 5)));

      return {
        ...doc,
        resolvedUpazila,
        searchIndex,
        isAvailableToday,
        isFridaySpecialist,
      };
    });
  }, [effectiveDoctors, todayInfo.index]);

  // Single-pass computation of department, upazila, available-today, and weekly day counts
  const { departmentCounts, upazilaCounts, availableTodayCount, dayCounts } = useMemo(() => {
    const deptMap: Record<string, number> = { all: doctorsWithUpazila.length };
    const upzMap: Record<string, number> = { all: doctorsWithUpazila.length };
    const dayMap: Record<string, number> = {
      all: doctorsWithUpazila.length,
      today: 0,
      "0": 0, "1": 0, "2": 0, "3": 0, "4": 0, "5": 0, "6": 0,
    };
    let availableCount = 0;

    for (let i = 0; i < doctorsWithUpazila.length; i++) {
      const doc = doctorsWithUpazila[i];
      if (doc.isAvailableToday) {
        availableCount++;
        dayMap.today++;
      }
      for (let d = 0; d < 7; d++) {
        if (
          isAvailableOnDay(doc.visitingDays, d) ||
          Boolean(doc.chambers?.some((c) => isAvailableOnDay(c.visitingDays, d)))
        ) {
          dayMap[String(d)]++;
        }
      }
      const dept = doc.department || "other";
      deptMap[dept] = (deptMap[dept] || 0) + 1;
      if (isDiabetesDoctor(doc)) {
        deptMap["diabetes"] = (deptMap["diabetes"] || 0) + 1;
      }
      const upz = doc.resolvedUpazila || "feni-sadar";
      upzMap[upz] = (upzMap[upz] || 0) + 1;
    }

    return {
      departmentCounts: deptMap,
      upazilaCounts: upzMap,
      availableTodayCount: availableCount,
      dayCounts: dayMap,
    };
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
      {selectedDay === 5 && (
        <div className="rounded-3xl border-2 border-emerald-500/30 bg-gradient-to-br from-emerald-500/10 via-card to-card p-4 sm:p-6 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="space-y-1.5 flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 text-xs font-bold border border-emerald-500/30">
                <Sparkles className="h-3.5 w-3.5 text-primary" />
                <span>শুক্রবার স্পেশাল রোস্টার • ফেনী সদর</span>
              </span>
              <span className="text-[11px] font-bold text-amber-700 dark:text-amber-400 bg-amber-500/15 px-2.5 py-0.5 rounded-full border border-amber-500/30">
                ১০-৩০% মেম্বার ছাড়
              </span>
            </div>
            <h3 className="font-heading font-extrabold text-base sm:text-lg text-foreground">
              শুক্রবার ও ছুটির দিনে বিশেষজ্ঞ ডাক্তার সিরিয়াল সহায়তা
            </h3>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              ঢাকা ও চট্টগ্রামের ভিজিটিং প্রফেসর এবং স্থানীয় বিশেষজ্ঞদের শুক্রবারের সিরিয়াল ও ফেনী সদরের পার্টনার ল্যাবে টেস্টে ১০-৩০% মেম্বার ডিসকাউন্টের জন্য হেলথ ক্লাব কনসিয়ার্জে মেসেজ দিন।
            </p>
          </div>
          <a
            href={getWhatsAppUniversalUrl("01886763849", generateFridayDoctorConciergeMessage())}
            onClick={(e) => {
              e.preventDefault();
              openWhatsApp({
                phone: "01886763849",
                message: generateFridayDoctorConciergeMessage(),
              });
            }}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 py-3 px-5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-heading font-bold text-xs sm:text-sm shadow-md shadow-emerald-600/20 transition-all shrink-0 w-full md:w-auto cursor-pointer"
          >
            <WhatsAppIcon className="h-4 w-4 shrink-0" />
            <span>শুক্রবারের সিরিয়ালে হোয়াটসঅ্যাপ সহায়তা</span>
          </a>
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
        <Card className="p-8 sm:p-12 text-center rounded-3xl border-dashed border-2 border-border/80 bg-muted/10">
          <Stethoscope className="h-12 w-12 mx-auto text-muted-foreground/50 mb-3" />
          <h3 className="font-heading font-bold text-base sm:text-lg text-secondary dark:text-white mb-1">
            কোনো ডাক্তার পাওয়া যায়নি
          </h3>
          <p className="text-xs sm:text-sm text-muted-foreground max-w-md mx-auto mb-4">
            {selectedDay === "today"
              ? `আজ (${todayInfo.nameBn}) আপনার ফিল্টারের সাথে মিলে এমন কোনো ডাক্তারের চেম্বার পাওয়া যায়নি। অন্যান্য দিন বা বিভাগে দেখতে ফিল্টার মুছুন।`
              : selectedDay !== "all"
              ? `${getDoctorDayFilterLabel(selectedDay, todayInfo.nameBn)} আপনার ফিল্টারের সাথে মিলে এমন কোনো ডাক্তারের চেম্বার পাওয়া যায়নি। অন্যান্য দিন বা বিভাগে দেখতে ফিল্টার মুছুন।`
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
