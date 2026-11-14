"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { authStore } from "@/services/authStore";
import { Partner } from "@/services/db";
import { getPartnerProfileAction, stopImpersonatingPartnerAction } from "@/app/actions/partnerActions";
import { PartnerDashboardSkeleton } from "../components/PartnerDashboardSkeleton";
import { PartnerDashboardHeader } from "../components/PartnerDashboardHeader";
import { PartnerAnalyticsTab } from "../components/PartnerAnalyticsTab";
import { buttonVariants } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";

export default function PartnerAnalyticsPage() {
  const router = useRouter();
  const [partner, setPartner] = useState<Partner | null>(null);
  const [isImpersonating, setIsImpersonating] = useState(false);

  useEffect(() => {
    let isMounted = true;

    async function initPartner() {
      let activePartner = authStore.getCurrentPartner();
      if (activePartner && isMounted) {
        setPartner(activePartner);
      }

      try {
        const res = await getPartnerProfileAction();
        if (res.success && res.partner && isMounted) {
          activePartner = res.partner;
          setPartner(activePartner);
          authStore.setCurrentPartner(activePartner);
        }
        if (res.isImpersonating && isMounted) {
          setIsImpersonating(true);
        }
      } catch {
        // Fallback
      }

      if (!activePartner && isMounted) {
        router.push("/login/partner");
      }
    }

    initPartner();

    return () => {
      isMounted = false;
    };
  }, [router]);

  const handleLogout = async () => {
    if (isImpersonating) {
      const res = await stopImpersonatingPartnerAction();
      if (!res.success) {
        toast.error(res.error || "অ্যাডমিন প্যানেলে ফিরে যেতে সমস্যা হয়েছে।");
        return;
      }
      const admin = authStore.getImpersonatorAdmin() || res.admin;
      authStore.clearImpersonatorAdmin();
      authStore.clearCurrentPartner();
      if (admin) {
        authStore.setCurrentUser(admin);
      }
      toast.success("অ্যাডমিন প্যানেলে সফলভাবে ফিরে এসেছেন");
      window.location.href = "/admin/partners";
      return;
    }
    authStore.logoutPartner();
    toast.success("সফলভাবে লগআউট হয়েছে");
    window.location.href = "/login/partner";
  };

  if (!partner) {
    return <PartnerDashboardSkeleton />;
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6 sm:space-y-8">
      {/* Top Header */}
      <PartnerDashboardHeader
        partner={partner}
        isImpersonating={isImpersonating}
        onLogout={handleLogout}
      />

      {/* Navigation Breadcrumb / Back Button */}
      <div className="flex items-center justify-between">
        <Link
          prefetch={false}
          href="/partner/dashboard"
          className={buttonVariants({
            variant: "ghost",
            size: "sm",
            className: "gap-2 text-xs font-semibold rounded-xl text-muted-foreground hover:text-foreground cursor-pointer",
          })}
        >
          <ArrowLeft className="h-4 w-4" />
          <span>ড্যাশবোর্ডে ফিরে যান</span>
        </Link>
      </div>

      {/* Dedicated Analytics & Settlement Tab Content */}
      <PartnerAnalyticsTab partner={partner} />
    </div>
  );
}
