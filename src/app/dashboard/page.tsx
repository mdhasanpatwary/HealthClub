"use client";

import { useState, useEffect, useRef, useCallback, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { History, LayoutDashboard } from "lucide-react";
import { toast } from "sonner";
import { authStore } from "@/services/authStore";
import { Member, Partner, Transaction } from "@/services/db";
import { getMemberByIdAction, getMemberDashboardBootstrapAction } from "@/app/actions/memberActions";
import { updateMemberProfileAction } from "@/app/actions/memberAdminActions";
import { getTransactionsAction } from "@/app/actions/transactionActions";
import { getPartnersAction } from "@/app/actions/partnerActions";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useRealtimeNotifications } from "@/hooks/useRealtimeNotifications";
import type { RealtimeTransactionPayload } from "@/lib/realtimeEmitter";

import { DashboardSkeleton } from "./components/DashboardSkeleton";
import { DashboardWelcomeHeader } from "./components/DashboardWelcomeHeader";
import { DashboardAssistanceBanner } from "./components/DashboardAssistanceBanner";
import { DashboardStatsCards } from "./components/DashboardStatsCards";
import { DashboardCardSection } from "./components/DashboardCardSection";
import { DashboardHistoryTab } from "./components/DashboardHistoryTab";
import { DashboardProfileTab } from "./components/DashboardProfileTab";
import type { MemberProfileUpdateInput } from "@/lib/validations/member";
import { AddMemberTxDialog } from "./components/AddMemberTxDialog";
import { OfflineCardBanner } from "./components/OfflineCardBanner";
import {
  saveOfflineMemberCard, getOfflineMemberCard, saveOfflineEmergencyDirectory,
} from "@/lib/safeStorage";
import { INITIAL_AMBULANCES, INITIAL_EMERGENCY_HOTLINES } from "@/data/emergencyData";

function DashboardContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const requestedTab = searchParams.get("tab") === "profile" ? "profile" : "history";
  const [activeTab, setActiveTab] = useState(requestedTab);
  const [prevRequestedTab, setPrevRequestedTab] = useState(requestedTab);

  // Adjust activeTab during render when URL query param changes
  if (requestedTab !== prevRequestedTab) {
    setPrevRequestedTab(requestedTab);
    setActiveTab(requestedTab);
  }

  // Smooth scroll to profile settings when requested via URL query param
  useEffect(() => {
    if (searchParams.get("tab") === "profile") {
      const timer = setTimeout(() => {
        document.getElementById("profile-settings")?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [searchParams]);

  // Handle immediate in-page tab switch event dispatched from UserDropdown or MobileNav
  useEffect(() => {
    const handleSwitchTab = (e: Event) => {
      const target = (e as CustomEvent<string>).detail || "profile";
      setActiveTab(target);
      if (target === "profile") {
        setTimeout(() => {
          document.getElementById("profile-settings")?.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 50);
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    };
    window.addEventListener("switch-dashboard-tab", handleSwitchTab);
    return () => window.removeEventListener("switch-dashboard-tab", handleSwitchTab);
  }, []);

  const [user, setUser] = useState<Member | null>(null);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const cardRef = useRef<HTMLDivElement>(null);

  // Profile Form States
  const [profileName, setProfileName] = useState("");
  const [profileEmail, setProfileEmail] = useState("");
  const [profilePhone, setProfilePhone] = useState("");
  const [profileAddress, setProfileAddress] = useState("");
  const [profileBirthDate, setProfileBirthDate] = useState("");
  const [profileProfession, setProfileProfession] = useState("");
  const [profilePictureUrl, setProfilePictureUrl] = useState("");

  const [daysRemaining, setDaysRemaining] = useState<number | null>(null);
  const [isExpired, setIsExpired] = useState(false);

  // Add Member Transaction States
  const [allowMemberTx, setAllowMemberTx] = useState(false);
  const [partners, setPartners] = useState<Partner[]>([]);
  const [isAddTxOpen, setIsAddTxOpen] = useState(false);

  // Load data on mount — all independent requests fire in parallel
  useEffect(() => {
    let isMounted = true;

    Promise.resolve().then(async () => {
      if (!isMounted) return;

      const queryMemberId = searchParams.get("memberId")?.trim();
      let currentUser = authStore.getCurrentUser();

      if (queryMemberId && (!currentUser || currentUser.id !== queryMemberId)) {
        const queryBootstrap = await getMemberDashboardBootstrapAction(queryMemberId).catch(() => null);
        if (queryBootstrap?.user) {
          currentUser = queryBootstrap.user;
          authStore.setCurrentUser(currentUser);
        }
      }

      // If not in local storage (e.g. offline cold start), attempt to recover from IndexedDB or active session
      if (!currentUser) {
        const offlineCard = await getOfflineMemberCard();
        if (offlineCard) {
          currentUser = offlineCard;
        } else {
          const bootstrap = await getMemberDashboardBootstrapAction().catch(() => null);
          if (bootstrap?.user) {
            currentUser = bootstrap.user;
            authStore.setCurrentUser(currentUser);
          } else {
            router.push("/login");
            return;
          }
        }
      }

      const applyProfile = (m: Member) => {
        setProfileName(m.name);
        setProfileEmail(m.email || "");
        setProfilePhone(m.phone);
        setProfileAddress(m.address || "");
        setProfileBirthDate(m.birthDate || "");
        setProfileProfession(m.profession || "");
        setProfilePictureUrl(m.profilePictureUrl || "");
      };

      // Set initial cached state immediately for fast response
      setUser(currentUser);
      applyProfile(currentUser);

      // Ensure active member card and emergency directory are safely cached in IndexedDB
      saveOfflineMemberCard(currentUser).catch(() => {});
      saveOfflineEmergencyDirectory({
        ambulances: INITIAL_AMBULANCES,
        hotlines: INITIAL_EMERGENCY_HOTLINES,
      }).catch(() => {});

      const isFreeTier = currentUser.tier?.toLowerCase() !== "premium";
      const expiry = new Date(currentUser.expiryDate);
      const today = new Date();
      expiry.setHours(0, 0, 0, 0);
      today.setHours(0, 0, 0, 0);
      const diffTime = expiry.getTime() - today.getTime();
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      setDaysRemaining(isFreeTier ? null : diffDays);
      setIsExpired(isFreeTier ? false : diffDays < 0);

      try {
        const bootstrap = await getMemberDashboardBootstrapAction(currentUser.id).catch(() => null);

        if (!isMounted) return;

        const freshUser = bootstrap?.user;
        const userTx = bootstrap?.transactions || [];
        const allowed = bootstrap?.allowMemberTx ?? false;

        if (typeof navigator !== "undefined" && navigator.onLine && bootstrap && !freshUser) {
          await authStore.logout();
          toast.error("আপনার অ্যাকাউন্টটি আর সক্রিয় নেই অথবা মুছে ফেলা হয়েছে।");
          router.replace("/login");
          return;
        }

        const activeUser = freshUser || currentUser;
        setUser(activeUser);
        saveOfflineMemberCard(activeUser).catch(() => {});

        applyProfile(activeUser);

        const isFreshFreeTier = activeUser.tier?.toLowerCase() !== "premium";
        const freshExpiry = new Date(activeUser.expiryDate);
        freshExpiry.setHours(0, 0, 0, 0);
        const freshDiffTime = freshExpiry.getTime() - today.getTime();
        const freshDiffDays = Math.ceil(freshDiffTime / (1000 * 60 * 60 * 24));
        setDaysRemaining(isFreshFreeTier ? null : freshDiffDays);
        setIsExpired(isFreshFreeTier ? false : freshDiffDays < 0);

        setTransactions(userTx);
        setAllowMemberTx(allowed);
      } catch {
        if (isMounted) {
          toast.error("ড্যাশবোর্ডের কিছু তথ্য আপডেট করতে সমস্যা হয়েছে। ক্যাশড তথ্য প্রদর্শিত হচ্ছে।");
        }
      }
    });

    return () => {
      isMounted = false;
    };
  }, [router, searchParams]);

  // Preload partners for add and edit transaction dialogs
  useEffect(() => {
    if (allowMemberTx && partners.length === 0) {
      getPartnersAction().then(setPartners).catch(() => {});
    }
  }, [allowMemberTx, partners.length]);

  const handleRealtimeTransaction = useCallback((payload: RealtimeTransactionPayload) => {
    const newTx: Transaction = {
      id: payload.transaction.id,
      memberId: payload.memberId,
      memberName: payload.transaction.memberName,
      partnerId: payload.partnerId,
      partnerName: payload.transaction.partnerName,
      amount: payload.transaction.amount,
      saved: payload.transaction.saved,
      date: payload.transaction.date,
    };

    setTransactions((prev) => {
      if (prev.some((t) => t.id === newTx.id)) return prev;
      return [newTx, ...prev];
    });

    setUser((prevUser) => {
      if (!prevUser) return prevUser;
      const updated = {
        ...prevUser,
        totalSaved: (prevUser.totalSaved || 0) + newTx.saved,
      };
      saveOfflineMemberCard(updated).catch(() => {});
      return updated;
    });

    toast.success(
      `নতুন ডিসকাউন্ট লেনদেন: "${newTx.partnerName}" এ ৳${newTx.saved} সাশ্রয় রেকর্ড হয়েছে!`
    );
  }, []);

  const handleRealtimeReconnected = useCallback(async () => {
    const current = authStore.getCurrentUser();
    if (!current?.id) return;

    try {
      const bootstrap = await getMemberDashboardBootstrapAction(current.id);
      if (bootstrap?.transactions) {
        setTransactions(bootstrap.transactions);
      }
      if (bootstrap?.user) {
        setUser(bootstrap.user);
        saveOfflineMemberCard(bootstrap.user).catch(() => {});
      }
    } catch {
      // Background reconciliation silent fallback
    }
  }, []);

  useRealtimeNotifications({
    role: "user",
    memberId: user?.id,
    enabled: Boolean(user?.id),
    enableSound: false,
    onTransaction: handleRealtimeTransaction,
    onReconnected: handleRealtimeReconnected,
  });



  const handleDownloadCard = async () => {
    if (!cardRef.current) return;

    const loadingToast = toast.loading("কার্ড ডাউনলোড হচ্ছে...");

    try {
      const { toCanvas } = await import("html-to-image");

      const cardElement = cardRef.current;
      const originalCanvas = await toCanvas(cardElement, {
        cacheBust: true,
        pixelRatio: 3,
        style: {
          transform: "scale(1)",
          transformOrigin: "top left",
        },
      });

      const computedStyle = window.getComputedStyle(cardElement);
      const borderRadiusPx = parseFloat(computedStyle.borderRadius) || 16;
      const scale = originalCanvas.width / cardElement.offsetWidth;
      const radius = borderRadiusPx * scale;

      const outputCanvas = document.createElement("canvas");
      outputCanvas.width = originalCanvas.width;
      outputCanvas.height = originalCanvas.height;

      const ctx = outputCanvas.getContext("2d");
      if (ctx) {
        ctx.beginPath();
        if (typeof ctx.roundRect === "function") {
          ctx.roundRect(0, 0, outputCanvas.width, outputCanvas.height, radius);
        } else {
          ctx.moveTo(radius, 0);
          ctx.arcTo(outputCanvas.width, 0, outputCanvas.width, radius, radius);
          ctx.arcTo(outputCanvas.width, outputCanvas.height, outputCanvas.width - radius, outputCanvas.height, radius);
          ctx.arcTo(0, outputCanvas.height, 0, outputCanvas.height - radius, radius);
          ctx.arcTo(0, 0, radius, 0, radius);
          ctx.closePath();
        }
        ctx.clip();
        ctx.fillStyle = "#020617";
        ctx.fillRect(0, 0, outputCanvas.width, outputCanvas.height);
        ctx.drawImage(originalCanvas, 0, 0);
      }

      const dataUrl = outputCanvas.toDataURL("image/png");

      const link = document.createElement("a");
      link.download = `health-club-card-${user?.id || "member"}.png`;
      link.href = dataUrl;
      link.click();

      toast.dismiss(loadingToast);
      toast.success("কার্ড সফলভাবে ডাউনলোড হয়েছে!");
    } catch {
      toast.dismiss(loadingToast);
      toast.error("ডাউনলোড ব্যর্থ হয়েছে। আবার চেষ্টা করুন।");
    }
  };

  const handleUpdateProfile = async (data: MemberProfileUpdateInput): Promise<boolean> => {
    if (!user) return false;

    try {
      const success = await updateMemberProfileAction(
        user.id,
        data.name,
        data.phone,
        data.email || "",
        data.address || "",
        data.birthDate || "",
        data.profession || "",
        data.profilePictureUrl || ""
      );

      if (success) {
        const updatedUser = {
          ...user,
          name: data.name,
          email: data.email || "",
          phone: data.phone,
          address: data.address || "",
          birthDate: data.birthDate || "",
          profession: data.profession || "",
          profilePictureUrl: data.profilePictureUrl || "",
        };
        authStore.setCurrentUser(updatedUser);
        setUser(updatedUser);
        setProfileName(data.name);
        setProfilePhone(data.phone);
        setProfileEmail(data.email || "");
        setProfileAddress(data.address || "");
        setProfileBirthDate(data.birthDate || "");
        setProfileProfession(data.profession || "");
        setProfilePictureUrl(data.profilePictureUrl || "");
        toast.success("প্রোফাইল সফলভাবে আপডেট করা হয়েছে!");
        return true;
      } else {
        toast.error("প্রোফাইল আপডেট করতে সমস্যা হয়েছে।");
        return false;
      }
    } catch {
      toast.error("সার্ভার ত্রুটি।");
      return false;
    }
  };

  const handleTransactionsUpdated = async (savedDelta: number) => {
    if (!user) return;
    const currentUser = authStore.getCurrentUser();
    if (currentUser && currentUser.id === user.id) {
      authStore.setCurrentUser({
        ...currentUser,
        totalSaved: Math.max(0, currentUser.totalSaved + savedDelta),
      });
    }
    const [updatedTx, freshUser] = await Promise.all([
      getTransactionsAction(user.id),
      getMemberByIdAction(user.id),
    ]);
    setTransactions(updatedTx);
    if (freshUser) {
      setUser(freshUser);
      authStore.setCurrentUser(freshUser);
    }
  };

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
                <TabsTrigger value="history" className="rounded-lg text-xs font-semibold py-2.5 data-[state=active]:bg-background data-[state=active]:shadow-sm">
                  <History className="h-3.5 w-3.5 mr-1.5" />
                  ব্যবহারের ইতিহাস
                </TabsTrigger>
                <TabsTrigger value="profile" className="rounded-lg text-xs font-semibold py-2.5 data-[state=active]:bg-background data-[state=active]:shadow-sm">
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
                  initialData={{
                    profileName: user?.name || profileName,
                    profilePhone: user?.phone || profilePhone,
                    profileEmail: user?.email || profileEmail,
                    profileAddress: user?.address || profileAddress,
                    profileBirthDate: user?.birthDate || profileBirthDate,
                    profileProfession: user?.profession || profileProfession,
                    profilePictureUrl: user?.profilePictureUrl || profilePictureUrl,
                  }}
                />
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>

      {/* Member Add Transaction Dialog */}
      {allowMemberTx && user && (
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
