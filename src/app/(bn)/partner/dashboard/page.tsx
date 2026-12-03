"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Receipt, Building2, Stethoscope, BarChart3, Users } from "lucide-react";
import { authStore, StaffSessionUser } from "@/services/authStore";
import { Partner, Transaction } from "@/services/db";
import {
  getPartnerTransactionsAction,
  getPartnerProfileAction,
  stopImpersonatingPartnerAction,
} from "@/app/actions/partnerActions";
import { getCurrentPartnerStaffSessionAction } from "@/app/actions/partnerStaffActions";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toBanglaNums } from "@/lib/utils";
import { PartnerDashboardSkeleton } from "./components/PartnerDashboardSkeleton";
import { PartnerDashboardHeader } from "./components/PartnerDashboardHeader";
import { PartnerBillingTab } from "./components/PartnerBillingTab";
import { PartnerDoctorsTab } from "./components/PartnerDoctorsTab";
import { PartnerProfileSettingsTab } from "./components/PartnerProfileSettingsTab";
import { PartnerAnalyticsTab } from "./components/PartnerAnalyticsTab";
import { PartnerStaffTab } from "./components/PartnerStaffTab";
import { toast } from "sonner";
import { useRealtimeNotifications } from "@/hooks/useRealtimeNotifications";
import type { RealtimeTransactionPayload } from "@/lib/realtimeEmitter";

export default function PartnerDashboardPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const tabParam = searchParams.get("tab");
  const initialTab =
    tabParam === "profile"
      ? "profile"
      : tabParam === "doctors"
      ? "doctors"
      : tabParam === "analytics"
      ? "analytics"
      : tabParam === "staff"
      ? "staff"
      : "billing";

  const [activeTab, setActiveTab] = useState(initialTab);
  const [partner, setPartner] = useState<Partner | null>(null);
  const [isImpersonating, setIsImpersonating] = useState(false);
  const [currentStaff, setCurrentStaff] = useState<StaffSessionUser | null>(null);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loadingTransactions, setLoadingTransactions] = useState(true);

  const canManageStaff = !currentStaff || currentStaff.role === "manager";

  const effectiveActiveTab = !canManageStaff && activeTab === "staff" ? "billing" : activeTab;

  // Lazy-load tabs on-demand to prevent mounting and executing all 5 tabs' Server Actions concurrently
  const [visitedTabs, setVisitedTabs] = useState<Set<string>>(() => new Set([effectiveActiveTab]));

  const handleTabChange = useCallback((newTab: string) => {
    setActiveTab(newTab);
    setVisitedTabs((prev) => {
      if (prev.has(newTab)) return prev;
      const next = new Set(prev);
      next.add(newTab);
      return next;
    });
  }, []);

  const loadTransactions = useCallback(async () => {
    setLoadingTransactions(true);
    try {
      const data = await getPartnerTransactionsAction(30);
      setTransactions(data);
    } catch {
      toast.error("লেনদেন তালিকা লোড করতে সমস্যা হয়েছে");
    } finally {
      setLoadingTransactions(false);
    }
  }, []);

  // Real-time transaction listener (Supabase Realtime / SSE)
  const handleRealtimeTransaction = useCallback(
    (payload: RealtimeTransactionPayload) => {
      const incomingTx = payload.transaction;
      toast.success(
        `নতুন ডিসকাউন্ট লেনদেন রেকর্ড হয়েছে! (৳${toBanglaNums(incomingTx.amount)}, সাশ্রয়: ৳${toBanglaNums(incomingTx.saved)})`
      );

      setTransactions((prev) => {
        if (prev.some((t) => t.id === incomingTx.id)) return prev;
        const formatted: Transaction = {
          id: incomingTx.id,
          memberId: payload.memberId,
          memberName: incomingTx.memberName,
          partnerId: payload.partnerId,
          partnerName: incomingTx.partnerName,
          amount: incomingTx.amount,
          saved: incomingTx.saved,
          date: incomingTx.date,
        };
        return [formatted, ...prev];
      });
    },
    []
  );

  const handleRealtimeReconnected = useCallback(async () => {
    try {
      const txs = await getPartnerTransactionsAction();
      if (txs) {
        setTransactions(txs);
      }
      const profileRes = await getPartnerProfileAction().catch(() => null);
      if (profileRes?.success && profileRes.partner) {
        setPartner(profileRes.partner);
        authStore.setCurrentPartner(profileRes.partner);
      }
    } catch {
      // Silent fallback on background reconciliation
    }
  }, []);

  useRealtimeNotifications({
    role: "partner",
    partnerId: partner?.id,
    enableSound: true,
    onTransaction: handleRealtimeTransaction,
    onReconnected: handleRealtimeReconnected,
  });

  useEffect(() => {
    let isMounted = true;

    async function initPartnerDashboard() {
      // 1. Initial cached render
      let activePartner = authStore.getCurrentPartner();
      const activeStaff = authStore.getCurrentStaff();
      if (activePartner && isMounted) {
        setPartner(activePartner);
      }
      if (activeStaff && isMounted) {
        setCurrentStaff(activeStaff);
      }

      // 2. Hydrate from server session in parallel
      try {
        const [profileRes, txs, staffSessionRes] = await Promise.all([
          getPartnerProfileAction().catch(() => null),
          getPartnerTransactionsAction().catch(() => []),
          getCurrentPartnerStaffSessionAction().catch(() => null),
        ]);

        if (!isMounted) return;

        if (profileRes?.success && profileRes.partner) {
          activePartner = profileRes.partner;
          setPartner(activePartner);
          authStore.setCurrentPartner(activePartner);
          if (profileRes.isImpersonating) {
            setIsImpersonating(true);
          }
        }

        if (staffSessionRes?.isStaff && staffSessionRes.staff) {
          const staffObj: StaffSessionUser = {
            id: staffSessionRes.staff.id,
            name: staffSessionRes.staff.name,
            deskName: staffSessionRes.staff.deskName,
            role: staffSessionRes.staff.role || "cashier",
            username: staffSessionRes.staff.username || "",
          };
          setCurrentStaff(staffObj);
          authStore.setCurrentStaff(staffObj);
        } else if (staffSessionRes && !staffSessionRes.isStaff) {
          setCurrentStaff(null);
          authStore.setCurrentStaff(null);
        }

        if (txs) {
          setTransactions(txs);
        }
      } catch {
        // Retain cached session on network glitch
      } finally {
        if (isMounted) {
          setLoadingTransactions(false);
        }
      }

      // 3. Only redirect if partner is completely missing from both cache and server
      if (!activePartner && isMounted) {
        router.push("/login/partner");
      }
    }

    initPartnerDashboard();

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
      router.push("/admin/partners");
      router.refresh();
      return;
    }
    authStore.logoutPartner();
    toast.success("সফলভাবে লগআউট হয়েছেন");
    router.push("/login/partner");
    router.refresh();
  };

  const handleProfileUpdated = (updated: Partner) => {
    setPartner(updated);
  };

  if (!partner) {
    return <PartnerDashboardSkeleton />;
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6 sm:space-y-8">
      {/* Top Header Profile Card */}
      <PartnerDashboardHeader
        partner={partner}
        currentStaff={currentStaff}
        isImpersonating={isImpersonating}
        onLogout={handleLogout}
      />

      {/* Main Tabbed Navigation */}
      <Tabs value={effectiveActiveTab} onValueChange={handleTabChange} className="w-full space-y-6">
        <TabsList className="flex flex-wrap items-center justify-start sm:justify-center w-full h-auto group-data-horizontal/tabs:h-auto p-1.5 bg-muted/70 dark:bg-slate-900/80 rounded-2xl border border-border/60 gap-1.5">
          <TabsTrigger
            value="billing"
            className="flex-1 sm:flex-initial min-w-[140px] sm:min-w-[160px] h-auto min-h-[44px] py-2.5 px-3 sm:px-4 rounded-xl text-xs sm:text-sm font-semibold transition-all data-active:bg-background data-active:text-foreground data-active:shadow-md data-active:border-border/80 data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-md cursor-pointer whitespace-nowrap justify-center"
          >
            <Receipt className="h-4 w-4 mr-2 shrink-0 text-emerald-600 dark:text-emerald-400" />
            <span>বিলিং ও ভেরিফিকেশন</span>
          </TabsTrigger>
          <TabsTrigger
            value="doctors"
            className="flex-1 sm:flex-initial min-w-[140px] sm:min-w-[160px] h-auto min-h-[44px] py-2.5 px-3 sm:px-4 rounded-xl text-xs sm:text-sm font-semibold transition-all data-active:bg-background data-active:text-foreground data-active:shadow-md data-active:border-border/80 data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-md cursor-pointer whitespace-nowrap justify-center"
          >
            <Stethoscope className="h-4 w-4 mr-2 shrink-0 text-teal-600 dark:text-teal-400" />
            <span>ডাক্তার ও চেম্বার</span>
          </TabsTrigger>
          <TabsTrigger
            value="analytics"
            className="flex-1 sm:flex-initial min-w-[140px] sm:min-w-[160px] h-auto min-h-[44px] py-2.5 px-3 sm:px-4 rounded-xl text-xs sm:text-sm font-semibold transition-all data-active:bg-background data-active:text-foreground data-active:shadow-md data-active:border-border/80 data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-md cursor-pointer whitespace-nowrap justify-center"
          >
            <BarChart3 className="h-4 w-4 mr-2 shrink-0 text-amber-500 dark:text-amber-400" />
            <span>অ্যানালিটিক্স ও রিপোর্ট</span>
          </TabsTrigger>
          {canManageStaff && (
            <TabsTrigger
              value="staff"
              className="flex-1 sm:flex-initial min-w-[140px] sm:min-w-[160px] h-auto min-h-[44px] py-2.5 px-3 sm:px-4 rounded-xl text-xs sm:text-sm font-semibold transition-all data-active:bg-background data-active:text-foreground data-active:shadow-md data-active:border-border/80 data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-md cursor-pointer whitespace-nowrap justify-center"
            >
              <Users className="h-4 w-4 mr-2 shrink-0 text-blue-500 dark:text-blue-400" />
              <span>স্টাফ ও কাউন্টার</span>
            </TabsTrigger>
          )}
          <TabsTrigger
            value="profile"
            className="flex-1 sm:flex-initial min-w-[140px] sm:min-w-[160px] h-auto min-h-[44px] py-2.5 px-3 sm:px-4 rounded-xl text-xs sm:text-sm font-semibold transition-all data-active:bg-background data-active:text-foreground data-active:shadow-md data-active:border-border/80 data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-md cursor-pointer whitespace-nowrap justify-center"
          >
            <Building2 className="h-4 w-4 mr-2 shrink-0 text-indigo-500 dark:text-indigo-400" />
            <span>হাসপাতাল প্রোফাইল</span>
          </TabsTrigger>
        </TabsList>

        {/* Tab 1: Member Verification & POS Billing */}
        <TabsContent value="billing" className="space-y-6 focus-visible:outline-none">
          {visitedTabs.has("billing") && (
            <PartnerBillingTab
              partner={partner}
              transactions={transactions}
              loadingTransactions={loadingTransactions}
              onTransactionComplete={loadTransactions}
            />
          )}
        </TabsContent>

        {/* Tab 2: Hospital Doctor Roster & Chamber Management */}
        <TabsContent value="doctors" className="space-y-6 focus-visible:outline-none">
          {visitedTabs.has("doctors") && <PartnerDoctorsTab partner={partner} />}
        </TabsContent>

        {/* Tab 3: Monthly Settlement Statements & Analytics */}
        <TabsContent value="analytics" className="space-y-6 focus-visible:outline-none">
          {visitedTabs.has("analytics") && <PartnerAnalyticsTab partner={partner} />}
        </TabsContent>

        {/* Tab 4: Hospital Multi-Cashier & Counter Staff Accounts */}
        {canManageStaff && (
          <TabsContent value="staff" className="space-y-6 focus-visible:outline-none">
            {visitedTabs.has("staff") && <PartnerStaffTab partner={partner} />}
          </TabsContent>
        )}

        {/* Tab 5: Hospital Profile, Emergency Contact & Department Discounts */}
        <TabsContent value="profile" className="space-y-6 focus-visible:outline-none">
          {visitedTabs.has("profile") && (
            <PartnerProfileSettingsTab
              partner={partner}
              isStaff={Boolean(currentStaff)}
              onProfileUpdated={handleProfileUpdated}
            />
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}

