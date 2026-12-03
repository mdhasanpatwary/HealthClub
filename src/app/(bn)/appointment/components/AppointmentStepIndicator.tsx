"use client";

import { Check, Stethoscope, UserCheck, CalendarCheck } from "lucide-react";

interface AppointmentStepIndicatorProps {
  currentStep: 1 | 2 | 3;
  onStepClick: (step: 1 | 2 | 3) => void;
  canNavigateToStep2: boolean;
  canNavigateToStep3: boolean;
}

const STEPS = [
  {
    step: 1 as const,
    titleBn: "বিভাগ নির্বাচন",
    descBn: "বিশেষজ্ঞ বা রোগ",
    icon: Stethoscope,
  },
  {
    step: 2 as const,
    titleBn: "ডাক্তার ও চেম্বার",
    descBn: "তালিকা ও শিডিউল",
    icon: UserCheck,
  },
  {
    step: 3 as const,
    titleBn: "সিরিয়াল বুকিং",
    descBn: "অফিসিয়াল হোয়াটসঅ্যাপ",
    icon: CalendarCheck,
  },
];

export function AppointmentStepIndicator({
  currentStep,
  onStepClick,
  canNavigateToStep2,
  canNavigateToStep3,
}: AppointmentStepIndicatorProps) {
  return (
    <div className="w-full max-w-3xl mx-auto py-2">
      <div className="grid grid-cols-3 gap-2 sm:gap-4 relative">
        {STEPS.map(({ step, titleBn, descBn, icon: Icon }) => {
          const isCurrent = currentStep === step;
          const isDone = currentStep > step;
          const canClick =
            step === 1 ||
            (step === 2 && canNavigateToStep2) ||
            (step === 3 && canNavigateToStep3);

          return (
            <button
              key={step}
              type="button"
              disabled={!canClick}
              onClick={() => canClick && onStepClick(step)}
              className={`flex flex-col items-center text-center p-2.5 sm:p-3 rounded-2xl transition-all select-none border text-left sm:text-center relative ${
                isCurrent
                  ? "bg-primary/10 border-primary text-primary shadow-xs ring-1 ring-primary/30"
                  : isDone
                  ? "bg-muted/60 hover:bg-muted/80 border-border text-foreground cursor-pointer"
                  : "bg-muted/20 border-border/40 text-muted-foreground/60 cursor-not-allowed opacity-75"
              }`}
            >
              <div
                className={`flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-xl mb-1.5 transition-transform ${
                  isCurrent
                    ? "bg-primary text-white shadow-xs scale-105"
                    : isDone
                    ? "bg-emerald-600 text-white"
                    : "bg-muted text-muted-foreground"
                }`}
              >
                {isDone ? (
                  <Check className="h-4 w-4 stroke-[3]" />
                ) : (
                  <Icon className="h-4 w-4" />
                )}
              </div>
              <span className="text-[10px] font-bold tracking-wider uppercase opacity-70">
                ধাপ ০{step}
              </span>
              <span
                className={`text-xs sm:text-sm font-heading font-extrabold leading-tight ${
                  isCurrent ? "text-primary" : "text-foreground"
                }`}
              >
                {titleBn}
              </span>
              <span className="hidden sm:block text-[11px] text-muted-foreground mt-0.5 truncate max-w-full">
                {descBn}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
