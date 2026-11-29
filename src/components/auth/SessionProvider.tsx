"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useMemo,
} from "react";
import { useRouter, usePathname } from "next/navigation";
import { Member, Partner } from "@/services/db";
import { authStore, StaffSessionUser } from "@/services/authStore";
import { safeStorage } from "@/lib/safeStorage";
import { getCurrentSessionMemberAction } from "@/app/actions/memberAuthActions";
import { getPartnerProfileAction } from "@/app/actions/partnerActions";
import { getCurrentPartnerStaffSessionAction } from "@/app/actions/partnerStaffActions";
import { subscribeToRealtimeHub } from "@/lib/realtimeHub";
import { setAnalyticsUser, clearAnalyticsUser } from "@/lib/analytics";

export interface SessionContextValue {
  user: Member | null;
  partner: Partner | null;
  staff: StaffSessionUser | null;
  isImpersonating: boolean;
  impersonatorAdmin: Member | null;
  isLoading: boolean;
  refreshSession: () => Promise<void>;
  logout: () => Promise<void>;
  logoutPartner: () => Promise<void>;
  setUser: (user: Member | null) => void;
  setPartner: (partner: Partner | null) => void;
  setStaff: (staff: StaffSessionUser | null) => void;
}

const SessionContext = createContext<SessionContextValue>({
  user: null,
  partner: null,
  staff: null,
  isImpersonating: false,
  impersonatorAdmin: null,
  isLoading: true,
  refreshSession: async () => {},
  logout: async () => {},
  logoutPartner: async () => {},
  setUser: () => {},
  setPartner: () => {},
  setStaff: () => {},
});

export interface SessionProviderProps {
  children: React.ReactNode;
  initialUser?: Member | null;
  initialPartner?: Partner | null;
  initialStaff?: StaffSessionUser | null;
}

export function SessionProvider({
  children,
  initialUser = null,
  initialPartner = null,
  initialStaff = null,
}: SessionProviderProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [user, setUserState] = useState<Member | null>(() => initialUser || authStore.getCurrentUser());
  const [partner, setPartnerState] = useState<Partner | null>(() => initialPartner || authStore.getCurrentPartner());
  const [staff, setStaffState] = useState<StaffSessionUser | null>(() => initialStaff || authStore.getCurrentStaff());
  const [impersonatorAdmin, setImpersonatorAdmin] = useState<Member | null>(() => authStore.getImpersonatorAdmin());
  const [isImpersonating, setIsImpersonating] = useState<boolean>(() => Boolean(authStore.getImpersonatorAdmin()));
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const setUser = useCallback((newUser: Member | null) => {
    if (newUser) {
      authStore.setCurrentUser(newUser);
    } else {
      authStore.clearCurrentUser();
    }
    setUserState(newUser);
  }, []);

  const setPartner = useCallback((newPartner: Partner | null) => {
    if (newPartner) {
      authStore.setCurrentPartner(newPartner);
    } else {
      authStore.clearCurrentPartner();
    }
    setPartnerState(newPartner);
  }, []);

  const setStaff = useCallback((newStaff: StaffSessionUser | null) => {
    authStore.setCurrentStaff(newStaff);
    setStaffState(newStaff);
  }, []);

  const refreshSession = useCallback(async () => {
    setIsLoading(true);
    try {
      const [memberRes, partnerRes, staffRes] = await Promise.all([
        getCurrentSessionMemberAction().catch(() => null),
        getPartnerProfileAction().catch(() => null),
        getCurrentPartnerStaffSessionAction().catch(() => null),
      ]);

      // Batch and apply state updates synchronously
      React.startTransition(() => {
        if (memberRes) {
          setUserState(memberRes);
          authStore.setCurrentUser(memberRes);
        } else {
          setUserState(null);
        }

        if (partnerRes?.success && partnerRes.partner) {
          setPartnerState(partnerRes.partner);
          authStore.setCurrentPartner(partnerRes.partner);
          if (partnerRes.isImpersonating) {
            setIsImpersonating(true);
          }
        } else {
          setPartnerState(null);
        }

        if (staffRes?.isStaff && staffRes.staff) {
          const staffObj: StaffSessionUser = {
            id: staffRes.staff.id,
            name: staffRes.staff.name,
            deskName: staffRes.staff.deskName,
            role: staffRes.staff.role || "cashier",
            username: staffRes.staff.username || "",
          };
          setStaffState(staffObj);
          authStore.setCurrentStaff(staffObj);
        } else {
          setStaffState(null);
        }

        const admin = authStore.getImpersonatorAdmin();
        setImpersonatorAdmin(admin);
        setIsImpersonating(Boolean(admin) || Boolean(partnerRes?.isImpersonating));
      });

      // Synchronize client-readable session indicator
      if (!memberRes && !partnerRes?.partner && !staffRes?.staff) {
        if (typeof document !== "undefined") {
          try {
            document.cookie = "hc_session_hint=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax";
            safeStorage.removeItem("hc_has_session");
          } catch {}
        }
      } else {
        if (typeof document !== "undefined") {
          try {
            document.cookie = "hc_session_hint=1; path=/; max-age=604800; SameSite=Lax";
            safeStorage.setItem("hc_has_session", "1");
          } catch {}
        }
      }
    } catch {
      // Ignore background hydration failures
    } finally {
      setIsLoading(false);
    }
  }, []);

  const logout = useCallback(async () => {
    setUserState(null);
    setPartnerState(null);
    setStaffState(null);
    setIsImpersonating(false);
    setImpersonatorAdmin(null);
    clearAnalyticsUser();
    await authStore.logout();
  }, []);

  const logoutPartner = useCallback(async () => {
    setPartnerState(null);
    setStaffState(null);
    setIsImpersonating(false);
    clearAnalyticsUser();
    await authStore.logoutPartner();
  }, []);

  // Synchronize authenticated user_id and custom user properties in GA4 & dataLayer
  useEffect(() => {
    if (user?.id) {
      setAnalyticsUser({
        user_id: user.id,
        member_tier: user.tier || "free",
        upazila: user.address || "feni_sadar",
        user_role: "member",
        is_logged_in: true,
      });
    } else if (partner?.id) {
      setAnalyticsUser({
        user_id: partner.id,
        member_tier: "partner",
        upazila: partner.upazila || "feni_sadar",
        user_role: "partner",
        is_logged_in: true,
      });
    } else if (staff?.id) {
      setAnalyticsUser({
        user_id: staff.id,
        member_tier: "staff",
        user_role: "staff",
        is_logged_in: true,
      });
    } else {
      clearAnalyticsUser();
    }
  }, [user?.id, user?.tier, user?.address, partner?.id, partner?.upazila, staff?.id]);

  // Listen to external auth-change events
  useEffect(() => {
    let isMounted = true;
    const handleAuthChange = () => {
      if (!isMounted) return;
      setUserState(authStore.getCurrentUser());
      setPartnerState(authStore.getCurrentPartner());
      setStaffState(authStore.getCurrentStaff());
      const admin = authStore.getImpersonatorAdmin();
      setImpersonatorAdmin(admin);
      setIsImpersonating(Boolean(admin));
    };

    window.addEventListener("auth-change", handleAuthChange);

    // Initial hydration if session indicator cookie, storage hint, or protected route is present
    const isProtectedPath =
      typeof window !== "undefined" &&
      (window.location.pathname.startsWith("/admin") ||
       window.location.pathname.startsWith("/dashboard") ||
       window.location.pathname.startsWith("/partner"));

    const hasSessionHint =
      typeof document !== "undefined" &&
      (document.cookie.includes("hc_session_hint=1") ||
       Boolean(safeStorage.getItem("hc_has_session", null)) ||
       isProtectedPath);

    if (hasSessionHint || initialUser || initialPartner || initialStaff) {
      void Promise.resolve().then(() => {
        if (isMounted) {
          void refreshSession();
        }
      });
    }

    return () => {
      isMounted = false;
      window.removeEventListener("auth-change", handleAuthChange);
    };
  }, [refreshSession, initialUser, initialPartner, initialStaff]);

  // Route-change hydration: always ensure session is hydrated on protected pages
  useEffect(() => {
    let isMounted = true;
    const isProtected =
      pathname.startsWith("/admin") ||
      pathname.startsWith("/dashboard") ||
      pathname.startsWith("/partner");

    if (isProtected && !user && !partner && !staff) {
      void Promise.resolve().then(() => {
        if (isMounted) {
          void refreshSession();
        }
      });
    }

    return () => {
      isMounted = false;
    };
  }, [pathname, user, partner, staff, refreshSession]);

  // Clean realtime subscription for active account termination (eliminates DOM window event bus)
  useEffect(() => {
    if (!user?.id) return;
    const unsubscribe = subscribeToRealtimeHub(
      {
        id: "session-termination-listener",
        enableSound: false,
        onAccountTerminated: async (payload: { memberId: string; status: string }) => {
          if (payload?.memberId === user.id) {
            await logout();
            const { toast } = await import("sonner");
            toast.error("আপনার অ্যাকাউন্টটি আর সক্রিয় নেই অথবা মুছে ফেলা হয়েছে।");
            router.push("/login");
            router.refresh();
          }
        },
      },
      {
        role: "user",
        memberId: user.id,
      }
    );
    return unsubscribe;
  }, [user?.id, logout, router]);

  const value = useMemo<SessionContextValue>(
    () => ({
      user,
      partner,
      staff,
      isImpersonating,
      impersonatorAdmin,
      isLoading,
      refreshSession,
      logout,
      logoutPartner,
      setUser,
      setPartner,
      setStaff,
    }),
    [
      user,
      partner,
      staff,
      isImpersonating,
      impersonatorAdmin,
      isLoading,
      refreshSession,
      logout,
      logoutPartner,
      setUser,
      setPartner,
      setStaff,
    ]
  );

  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
}

export function useSession(): SessionContextValue {
  return useContext(SessionContext);
}
