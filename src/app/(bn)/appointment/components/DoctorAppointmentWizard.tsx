"use client";

import { useState, useMemo, useRef, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import type { AppointmentDoctorItem } from "@/dal/doctorQueries";
import { DepartmentOption } from "@/data/departments";
import { AppointmentStepIndicator } from "./AppointmentStepIndicator";
import { AppointmentStepDepartment } from "./AppointmentStepDepartment";
import { AppointmentStepDoctor } from "./AppointmentStepDoctor";
import { AppointmentStepConfirm } from "./AppointmentStepConfirm";

interface DoctorAppointmentWizardProps {
  doctors: AppointmentDoctorItem[];
  departments: readonly DepartmentOption[];
  locale?: "bn" | "en";
}

function DoctorAppointmentWizardInner({
  doctors,
  departments,
}: DoctorAppointmentWizardProps) {
  const searchParams = useSearchParams();
  const initialDoctorSlug = searchParams.get("doctor");
  const initialDept = searchParams.get("dept");

  const initialDoctor = useMemo(() => {
    if (!initialDoctorSlug) return null;
    return (
      doctors.find(
        (d) => d.slug === initialDoctorSlug || d.id === initialDoctorSlug
      ) || null
    );
  }, [initialDoctorSlug, doctors]);

  const [selectedDoctor, setSelectedDoctor] = useState<AppointmentDoctorItem | null>(initialDoctor);
  const [selectedDept, setSelectedDept] = useState<string | null>(
    initialDoctor?.department || initialDept || null
  );
  const [currentStep, setCurrentStep] = useState<1 | 2 | 3>(
    initialDoctor ? 3 : initialDept ? 2 : 1
  );
  const wizardRef = useRef<HTMLDivElement>(null);

  const scrollToWizard = () => {
    requestAnimationFrame(() => {
      wizardRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });
  };

  // Handle department selection -> Move to step 2
  const handleSelectDepartment = (deptValue: string) => {
    setSelectedDept(deptValue);
    setCurrentStep(2);
    scrollToWizard();
  };

  // Handle doctor selection -> Move to step 3
  const handleSelectDoctor = (doctor: AppointmentDoctorItem) => {
    setSelectedDoctor(doctor);
    setCurrentStep(3);
    scrollToWizard();
  };

  // Step indicator navigation
  const handleStepClick = (step: 1 | 2 | 3) => {
    if (step === 1) {
      setCurrentStep(1);
    } else if (step === 2 && selectedDept) {
      setCurrentStep(2);
    } else if (step === 3 && selectedDoctor) {
      setCurrentStep(3);
    }
  };

  return (
    <div
      ref={wizardRef}
      id="appointment-wizard"
      className="space-y-6 sm:space-y-8 scroll-mt-20 min-[992px]:scroll-mt-24"
    >
      {/* 3-Step Visual Indicator */}
      <AppointmentStepIndicator
        currentStep={currentStep}
        onStepClick={handleStepClick}
        canNavigateToStep2={Boolean(selectedDept)}
        canNavigateToStep3={Boolean(selectedDoctor)}
      />

      {/* Step Views */}
      {currentStep === 1 && (
        <AppointmentStepDepartment
          departments={departments}
          doctors={doctors}
          selectedDept={selectedDept}
          onSelectDepartment={handleSelectDepartment}
        />
      )}

      {currentStep === 2 && selectedDept && (
        <AppointmentStepDoctor
          doctors={doctors}
          selectedDept={selectedDept}
          departmentOptions={departments}
          selectedDoctor={selectedDoctor}
          onSelectDoctor={handleSelectDoctor}
          onBackToDept={() => {
            setCurrentStep(1);
            scrollToWizard();
          }}
        />
      )}

      {currentStep === 3 && selectedDoctor && (
        <AppointmentStepConfirm
          doctor={selectedDoctor}
          onBackToDoctorList={() => {
            setCurrentStep(2);
            scrollToWizard();
          }}
        />
      )}
    </div>
  );
}

export function DoctorAppointmentWizard(props: DoctorAppointmentWizardProps) {
  const isEn = props.locale === "en";
  return (
    <Suspense
      fallback={
        <div className="text-center py-16 space-y-3">
          <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-primary border-r-transparent align-[-0.125em]" />
          <p className="text-xs text-muted-foreground">
            {isEn ? "Loading booking concierge..." : "বুকিং কনসিয়ার্জ লোড হচ্ছে..."}
          </p>
        </div>
      }
    >
      <DoctorAppointmentWizardInner {...props} />
    </Suspense>
  );
}
