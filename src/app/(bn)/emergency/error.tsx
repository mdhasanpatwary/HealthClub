"use client";

import { PhoneCall } from "lucide-react";
import { PortalErrorView } from "@/components/common/PortalErrorView";

export default function EmergencyErrorBoundary({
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
      portalName="জরুরি স্বাস্থ্য সেবা"
      portalEnglishName="Emergency Services"
      portalHomeHref="/emergency"
      boundaryName="emergency/error"
      portalIcon={PhoneCall}
      description="জরুরি সেবা পেজটি লোড করতে সাময়িক সমস্যা দেখা দিয়েছে। তাৎক্ষণিক অ্যাম্বুলেন্স, রক্তদাতা বা জরুরি সহায়তার জন্য অনুগ্রহ করে পুনরায় চেষ্টা করুন অথবা আমাদের জরুরি ডিরেক্টরিতে যান।"
    />
  );
}
