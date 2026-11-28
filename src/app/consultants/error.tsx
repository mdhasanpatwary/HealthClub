"use client";

import { Stethoscope } from "lucide-react";
import { PortalErrorView } from "@/components/common/PortalErrorView";

export default function ConsultantsErrorBoundary({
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
      portalName="ডাক্তার ডিরেক্টরি"
      portalEnglishName="Doctor Directory"
      portalHomeHref="/consultants"
      boundaryName="consultants/error"
      portalIcon={Stethoscope}
      description="ডাক্তার ডিরেক্টরি বা চেম্বার শিডিউল লোড করতে সাময়িক সমস্যা দেখা দিয়েছে। অনুগ্রহ করে পুনরায় চেষ্টা করুন অথবা সকল ডাক্তারের তালিকায় ফিরে যান।"
    />
  );
}
