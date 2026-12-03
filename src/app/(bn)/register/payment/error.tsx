"use client";

import { CreditCard } from "lucide-react";
import { PortalErrorView } from "@/components/common/PortalErrorView";

export default function PaymentErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <PortalErrorView
      error={error}
      reset={reset}
      portalName="পেমেন্ট ভেরিফিকেশন"
      portalEnglishName="Payment Verification"
      portalHomeHref="/register/payment"
      boundaryName="register/payment/error"
      portalIcon={CreditCard}
      description="পেমেন্ট প্রক্রিয়াকরণে সাময়িক সমস্যা দেখা দিয়েছে। আপনি যদি ইতিমধ্যে বিকাশ পেমেন্ট সম্পন্ন করে থাকেন, তবে ট্রানজেকশন আইডি সহ পুনরায় চেষ্টা করুন অথবা ড্যাশবোর্ড থেকে স্ট্যাটাস চেক করুন।"
    />
  );
}
