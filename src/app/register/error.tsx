"use client";

import { UserPlus } from "lucide-react";
import { PortalErrorView } from "@/components/common/PortalErrorView";

export default function RegisterErrorBoundary({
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
      portalName="মেম্বার রেজিস্ট্রেশন"
      portalEnglishName="Member Registration"
      portalHomeHref="/register"
      boundaryName="register/error"
      portalIcon={UserPlus}
      description="মেম্বার রেজিস্ট্রেশন প্রক্রিয়ায় একটি সাময়িক সমস্যা দেখা দিয়েছে। আপনার ইনপুট ডাটা নিরাপদ রাখতে অনুগ্রহ করে পুনরায় চেষ্টা করুন অথবা রেজিস্ট্রেশন শুরু করুন।"
    />
  );
}
