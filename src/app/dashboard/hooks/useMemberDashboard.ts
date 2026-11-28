"use client";

import { useState, useEffect, useRef, useCallback, useMemo } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { authStore } from "@/services/authStore";
import { Member, Partner, Transaction } from "@/services/db";
import {
  getMemberByIdAction,
  getMemberDashboardBootstrapAction,
} from "@/app/actions/memberActions";
import { updateMemberProfileAction } from "@/app/actions/memberAdminActions";
import { getTransactionsAction } from "@/app/actions/transactionActions";
import { getPartnersAction } from "@/app/actions/partnerActions";
import { useRealtimeNotifications } from "@/hooks/useRealtimeNotifications";
import type { RealtimeTransactionPayload } from "@/lib/realtimeEmitter";
import type { MemberProfileUpdateInput } from "@/lib/validations/member";
import {
  saveOfflineMemberCard,
  getOfflineMemberCard,
} from "@/lib/safeStorage";
import { trackEvent } from "@/lib/analytics";

function calculateExpiry(member: Member) {
  const isFreeTier = member.tier?.toLowerCase() !== "premium";
  if (isFreeTier) {
    return { daysRemaining: null, isExpired: false };
  }
  const expiry = new Date(member.expiryDate);
  const today = new Date();
  expiry.setHours(0, 0, 0, 0);
  today.setHours(0, 0, 0, 0);
  const diffTime = expiry.getTime() - today.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return { daysRemaining: diffDays, isExpired: diffDays < 0 };
}

export function useMemberDashboard() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const requestedTab = searchParams.get("tab") === "profile" ? "profile" : "history";
  const [activeTab, setActiveTab] = useState(requestedTab);
  const [prevRequestedTab, setPrevRequestedTab] = useState(requestedTab);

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

  const [user, setUser] = useState<Member | null>(null);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const cardRef = useRef<HTMLDivElement>(null);

  const [daysRemaining, setDaysRemaining] = useState<number | null>(null);
  const [isExpired, setIsExpired] = useState(false);

  const [allowMemberTx, setAllowMemberTx] = useState(false);
  const [partners, setPartners] = useState<Partner[]>([]);
  const [isAddTxOpen, setIsAddTxOpen] = useState(false);

  // Load member data on mount & recover from offline cache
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

      // If not in local session (e.g. offline cold start), recover from IndexedDB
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

      setUser(currentUser);
      saveOfflineMemberCard(currentUser).catch(() => {});

      const initialExpiry = calculateExpiry(currentUser);
      setDaysRemaining(initialExpiry.daysRemaining);
      setIsExpired(initialExpiry.isExpired);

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

        const freshExpiry = calculateExpiry(activeUser);
        setDaysRemaining(freshExpiry.daysRemaining);
        setIsExpired(freshExpiry.isExpired);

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

  // Preload partners when adding transactions is allowed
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

  const handleDownloadCard = useCallback(async () => {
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

      trackEvent("member_card_download", {
        format: "png",
        tier: user?.tier || "free",
      });

      toast.dismiss(loadingToast);
      toast.success("কার্ড সফলভাবে ডাউনলোড হয়েছে!");
    } catch {
      toast.dismiss(loadingToast);
      toast.error("ডাউনলোড ব্যর্থ হয়েছে। আবার চেষ্টা করুন।");
    }
  }, [user]);

  const handleUpdateProfile = useCallback(async (data: MemberProfileUpdateInput): Promise<boolean> => {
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
        const updatedUser: Member = {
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
        saveOfflineMemberCard(updatedUser).catch(() => {});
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
  }, [user]);

  const handleTransactionsUpdated = useCallback(async (savedDelta: number) => {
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
      saveOfflineMemberCard(freshUser).catch(() => {});
    }
  }, [user]);

  const profileInitialData = useMemo(() => ({
    profileName: user?.name || "",
    profilePhone: user?.phone || "",
    profileEmail: user?.email || "",
    profileAddress: user?.address || "",
    profileBirthDate: user?.birthDate || "",
    profileProfession: user?.profession || "",
    profilePictureUrl: user?.profilePictureUrl || "",
  }), [user]);

  return {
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
  };
}
