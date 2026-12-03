"use client";

import { BookOpen } from "lucide-react";
import { PortalErrorView } from "@/components/common/PortalErrorView";

export default function BlogErrorBoundary({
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
      portalName="হেলথ ব্লগ ও গাইড"
      portalEnglishName="Health Blog & Guides"
      portalHomeHref="/blog"
      boundaryName="blog/error"
      portalIcon={BookOpen}
      description="স্বাস্থ্য নির্দেশিকা বা আর্টিকেল লোড করতে সাময়িক সমস্যা দেখা দিয়েছে। অনুগ্রহ করে পুনরায় চেষ্টা করুন অথবা হেলথ ব্লগ হোমে ফিরে যান।"
    />
  );
}
