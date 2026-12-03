"use client";

import { Doctor } from "@/services/db";
import { Button } from "@/components/ui/button";
import { AlertCircle, RefreshCw } from "lucide-react";
import dynamic from "next/dynamic";
import { FridayDoctorConciergeBanner } from "./doctors/FridayDoctorConciergeBanner";
import { DoctorDirectoryEmptyState } from "./doctors/DoctorDirectoryEmptyState";
import { DoctorCard } from "./doctors/DoctorCard";
import { DirectoryFilterBar } from "./doctors/DirectoryFilterBar";
import { DoctorDirectoryProvider } from "./doctors/DoctorDirectoryContext";
import { useDoctorFilters } from "./doctors/useDoctorFilters";
import { toBanglaNums } from "@/lib/utils";
import { DoctorDayFilter } from "@/lib/dateUtils";

const DepartmentSeoHero = dynamic(
  () => import("@/components/consultants/DepartmentSeoHero")
);
const DoctorSerialModal = dynamic(
  () => import("./doctors/DoctorModals").then((m) => m.DoctorSerialModal)
);

export interface DoctorDirectoryProps {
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
  locale?: "bn" | "en";
}

export default function DoctorDirectory(props: DoctorDirectoryProps) {
  const {
    limit,
    isDepartmentPage = false,
    isLocationPage = false,
    locale = "bn",
  } = props;
  const isEn = locale === "en";

  const {
    contextValue,
    displayedDoctors,
    filteredDoctors,
    deptSeo,
    selectedDay,
    todayNameBn,
    handleDeptChange,
    handleResetFilters,
    hasLoadedAll,
    isLoadingAll,
    fetchError,
    ensureAllDoctorsLoaded,
    initialTotalDoctorsCount,
    setVisibleCount,
    activeSerialDoctor,
    setActiveSerialDoctor,
  } = useDoctorFilters(props);

  return (
    <DoctorDirectoryProvider value={contextValue}>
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
            headingLevel="h2"
          />
        )}

        {/* Unified Modern Filter Bar (Decoupled, zero props drilling) */}
        <DirectoryFilterBar />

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
                  locale={locale}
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
                      ? isEn
                        ? "Loading doctors..."
                        : "ডাক্তার তালিকা লোড হচ্ছে..."
                      : isEn
                        ? `Load More Doctors (${Math.max(
                            0,
                            (hasLoadedAll
                              ? filteredDoctors.length
                              : (initialTotalDoctorsCount ?? filteredDoctors.length)) -
                              displayedDoctors.length
                          )} remaining)`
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
        ) : isLoadingAll ? (
          <div className="py-12 text-center text-sm text-muted-foreground rounded-2xl border border-border/60 bg-card/50 animate-pulse">
            {isEn ? "Searching doctors..." : "ডাক্তারদের তালিকা খোঁজা হচ্ছে..."}
          </div>
        ) : (
          <DoctorDirectoryEmptyState
            selectedDay={selectedDay}
            todayNameBn={todayNameBn}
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
    </DoctorDirectoryProvider>
  );
}
