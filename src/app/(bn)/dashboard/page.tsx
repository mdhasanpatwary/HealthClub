"use client";

import { Suspense } from "react";
import { useRouter } from "next/navigation";
import { History, LayoutDashboard } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DashboardSkeleton } from "./components/DashboardSkeleton";
import { DashboardWelcomeHeader } from "./components/DashboardWelcomeHeader";
import { DashboardAssistanceBanner } from "./components/DashboardAssistanceBanner";
import { DashboardStatsCards } from "./components/DashboardStatsCards";
import { DashboardCardSection } from "./components/DashboardCardSection";
import { DashboardHistoryTab } from "./components/DashboardHistoryTab";
import { DashboardProfileTab } from "./components/DashboardProfileTab";
import { DashboardOnboardingGuide } from "./components/DashboardOnboardingGuide";
import { AddMemberTxDialog } from "./components/AddMemberTxDialog";
import { OfflineCardBanner } from "./components/OfflineCardBanner";
import { useMemberDashboard } from "./hooks/useMemberDashboard";

function DashboardContent() {
  const router = useRouter();
  const {
    user,
    transactions,
    cardRef,
    daysRemaining,
    isExpired,
    allowMemberTx,
    partners,
    isAddTxOpen,
    setIsAddTxOpen,
    activeTab,
    setActiveTab,
    handleDownloadCard,
    handleUpdateProfile,
    handleTransactionsUpdated,
    profileInitialData,
  } = useMemberDashboard();

  if (!user) {
    return <DashboardSkeleton />;
  }

  const totalSaved = user.totalSaved || 0;
  const totalSpent = transactions.reduce((acc, tx) => acc + tx.amount, 0);

  return (
    <div className="bg-muted/30 dark:bg-slate-950/50 min-h-screen py-6 sm:py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-8">
        {/* Offline Status & Emergency Call Banner */}
        <OfflineCardBanner />

        {/* Welcome Banner */}
        <DashboardWelcomeHeader
          user={user}
          daysRemaining={daysRemaining}
          isExpired={isExpired}
        />

        {/* 3-Step Guided Onboarding Checklist for Active Members */}
        <DashboardOnboardingGuide
          userName={user.name}
          onDownloadCard={handleDownloadCard}
        />

        {/* Member Assistance & Guidance Banner */}
        <DashboardAssistanceBanner />

        {/* Overview Stats Cards */}
        <DashboardStatsCards
          totalSaved={totalSaved}
          totalSpent={totalSpent}
          transactions={transactions}
        />

        {/* Main Dashboard Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Digital Card Section */}
          <DashboardCardSection
            user={user}
            cardRef={cardRef}
            handleDownloadCard={handleDownloadCard}
          />

          {/* Right Column: Dynamic Tabs */}
          <div id="profile-settings" className="lg:col-span-7 scroll-mt-24">
            <Tabs
              value={activeTab}
              onValueChange={(val) => {
                setActiveTab(val);
                router.replace(val === "profile" ? "/dashboard?tab=profile" : "/dashboard", { scroll: false });
              }}
              className="w-full"
            >
              <TabsList className="grid w-full grid-cols-2 bg-muted/60 dark:bg-slate-900/60 p-1.5 rounded-xl border border-border/60">
                <TabsTrigger
                  value="history"
                  className="rounded-lg text-xs font-semibold py-2.5 data-[state=active]:bg-background data-[state=active]:shadow-sm cursor-pointer"
                >
                  <History className="h-3.5 w-3.5 mr-1.5" />
                  ব্যবহারের ইতিহাস
                </TabsTrigger>
                <TabsTrigger
                  value="profile"
                  className="rounded-lg text-xs font-semibold py-2.5 data-[state=active]:bg-background data-[state=active]:shadow-sm cursor-pointer"
                >
                  <LayoutDashboard className="h-3.5 w-3.5 mr-1.5" />
                  প্রোফাইল সেটিংস
                </TabsTrigger>
              </TabsList>

              {/* Transactions History Tab */}
              <TabsContent value="history" className="mt-4">
                <DashboardHistoryTab
                  transactions={transactions}
                  allowMemberTx={allowMemberTx}
                  user={user}
                  partners={partners}
                  setIsAddTxOpen={setIsAddTxOpen}
                  onTransactionUpdated={handleTransactionsUpdated}
                />
              </TabsContent>

              {/* Profile Settings Tab */}
              <TabsContent value="profile" className="mt-4">
                <DashboardProfileTab
                  onSaveProfile={handleUpdateProfile}
                  initialData={profileInitialData}
                />
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>

      {/* Member Add Transaction Dialog */}
      {allowMemberTx && (
        <AddMemberTxDialog
          isOpen={isAddTxOpen}
          onClose={() => setIsAddTxOpen(false)}
          partners={partners}
          user={user}
          onSuccess={handleTransactionsUpdated}
        />
      )}
    </div>
  );
}

export default function DashboardPage() {
  return (
    <Suspense fallback={<DashboardSkeleton />}>
      <DashboardContent />
    </Suspense>
  );
}
