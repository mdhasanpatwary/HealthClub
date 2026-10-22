"use client";

import dynamic from "next/dynamic";
import LazyHydrate from "@/components/common/LazyHydrate";
import {
  SavingsCalculatorSkeleton,
  TestimonialSkeleton,
  ContactFormSkeleton,
} from "@/components/ui/skeleton";
import type { PublicContactSettings } from "@/app/actions/systemSettingsActions";

const SavingsCalculator = dynamic(() => import("@/components/ui/SavingsCalculator"), {
  loading: () => <SavingsCalculatorSkeleton />,
  ssr: false,
});

const TestimonialCarousel = dynamic(() => import("@/components/ui/TestimonialCarousel"), {
  loading: () => <TestimonialSkeleton />,
  ssr: false,
});

const ContactForm = dynamic(() => import("@/components/landing/ContactForm"), {
  loading: () => <ContactFormSkeleton />,
  ssr: false,
});

export function LazySavingsCalculatorSection() {
  return (
    <LazyHydrate fallback={<SavingsCalculatorSkeleton />}>
      <SavingsCalculator />
    </LazyHydrate>
  );
}

export function LazyTestimonialsSection() {
  return (
    <LazyHydrate fallback={<TestimonialSkeleton />}>
      <TestimonialCarousel />
    </LazyHydrate>
  );
}

export function LazyContactFormSection({
  initialSettings,
}: {
  initialSettings?: PublicContactSettings;
}) {
  return (
    <LazyHydrate fallback={<ContactFormSkeleton />}>
      <ContactForm initialSettings={initialSettings} />
    </LazyHydrate>
  );
}
