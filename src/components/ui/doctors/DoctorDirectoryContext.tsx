"use client";

import React, { createContext, useContext } from "react";
import { DoctorDayFilter } from "@/lib/dateUtils";

export interface DoctorDirectoryContextValue {
  // Search state & handlers
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onClearSearch: () => void;

  // Selected filters
  selectedDept: string;
  selectedUpazila: string;
  selectedChamber: string;
  selectedDay: DoctorDayFilter;

  // Filter setters / event handlers
  onDeptChange: (deptId: string) => void;
  onUpazilaChange: (upzId: string) => void;
  onSelectChamber: (chamberId: string) => void;
  onSelectDay: (day: DoctorDayFilter) => void;
  onToggleAvailableToday: () => void;
  onResetAll: () => void;

  // Counts & active items metadata
  departmentCounts: Record<string, number>;
  upazilaCounts: Record<string, number>;
  dayCounts: Record<string, number>;
  availableTodayCount: number;
  totalFilteredCount: number;
  totalDoctorsCount: number;
  todayNameBn: string;
  todayDayIndex: number;
  activeDeptLabel?: string;
  activeChamberLabel?: string;

  // Page routing mode flags
  isDepartmentPage: boolean;
  isLocationPage: boolean;
  isFridayPage: boolean;
}

const DoctorDirectoryContext = createContext<DoctorDirectoryContextValue | null>(null);

export interface DoctorDirectoryProviderProps {
  value: DoctorDirectoryContextValue;
  children: React.ReactNode;
}

export function DoctorDirectoryProvider({ value, children }: DoctorDirectoryProviderProps) {
  return (
    <DoctorDirectoryContext.Provider value={value}>
      {children}
    </DoctorDirectoryContext.Provider>
  );
}

export function useDoctorDirectory(): DoctorDirectoryContextValue {
  const context = useContext(DoctorDirectoryContext);
  if (!context) {
    throw new Error("useDoctorDirectory must be used within a DoctorDirectoryProvider");
  }
  return context;
}
