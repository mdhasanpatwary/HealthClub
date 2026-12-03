"use client";

import dynamic from "next/dynamic";
import LazyHydrate from "@/components/common/LazyHydrate";
import {
  SavingsCalculatorSkeleton,
  TestimonialSkeleton,
} from "@/components/ui/skeleton";

const SavingsCalculator = dynamic(() => import("@/components/ui/SavingsCalculator"), {
  loading: () => <SavingsCalculatorSkeleton />,
  ssr: false,
});

const TestimonialCarousel = dynamic(() => import("@/components/ui/TestimonialCarousel"), {
  loading: () => <TestimonialSkeleton />,
  ssr: false,
});

export function LazySavingsCalculatorSection() {
  return (
    <LazyHydrate fallback={<SavingsCalculatorSkeleton />}>
      <SavingsCalculator />
    </LazyHydrate>
  );
}

export function LazyTestimonialsSection({ locale = "bn" }: { locale?: "bn" | "en" }) {
  return (
    <LazyHydrate fallback={<TestimonialSkeleton />}>
      <TestimonialCarousel locale={locale} />
    </LazyHydrate>
  );
}
