"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Globe, Sun, Moon } from "lucide-react";
import Image from "next/image";
import { authStore } from "@/services/authStore";
import { Member, Partner } from "@/services/db";
import dynamic from "next/dynamic";
import { Button, buttonVariants } from "@/components/ui/button";
import { useTheme } from "@/components/layout/ThemeProvider";
import { isAdminUser } from "@/lib/permissions";
import { getCurrentSessionMemberAction } from "@/app/actions/memberAuthActions";

import PublicHeaderNav from "./PublicHeaderNav";
const UserDropdown = dynamic(() => import("./UserDropdown"), { ssr: false });
const PartnerDropdown = dynamic(() => import("./PartnerDropdown"), { ssr: false });
const AdminHeaderNav = dynamic(() => import("./AdminHeaderNav"), { ssr: false });
const MobileNavDrawer = dynamic(() => import("./MobileNavDrawer"), { ssr: false });
const AdminNotificationBell = dynamic(
  () => import("./AdminNotificationBell").then((mod) => mod.AdminNotificationBell),
  { ssr: false }
);
const MemberNotificationBell = dynamic(
  () =>
    import("@/app/dashboard/components/MemberNotificationBell").then(
      (mod) => mod.MemberNotificationBell
    ),
  { ssr: false }
);

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [user, setUser] = useState<Member | null>(null);
  const [partner, setPartner] = useState<Partner | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const [prevPathname, setPrevPathname] = useState(pathname);
  const { theme, toggleTheme } = useTheme();

  // Close mobile drawer on navigation during render to avoid cascading effect
  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    if (isOpen) {
      setIsOpen(false);
    }
  }

  const isAdminMode = pathname.startsWith("/admin");
  const isAdmin = isAdminUser(user);

  // 1. Auth sync on mount and route change, plus recovery from server session if missing in local storage
  useEffect(() => {
    let isMounted = true;
    const syncUser = () => {
      const currentUser = authStore.getCurrentUser();
      const currentPartner = authStore.getCurrentPartner();
      if (isMounted) {
        setUser(currentUser);
        setPartner(currentPartner);
      }

      // If user is not yet in client safe storage, attempt session recovery only if a session cookie exists
      if (!currentUser && !currentPartner && typeof document !== "undefined" && document.cookie.includes("session=")) {
        getCurrentSessionMemberAction()
          .then((sessionMember) => {
            if (isMounted && sessionMember) {
              authStore.setCurrentUser(sessionMember);
              setUser(sessionMember);
            }
          })
          .catch(() => {});
      }
    };

    syncUser();

    window.addEventListener("auth-change", syncUser);

    return () => {
      isMounted = false;
      window.removeEventListener("auth-change", syncUser);
    };
  }, [pathname]);

  // 2. Global UI event listeners (scroll detection, mobile menu, account termination)
  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const isScrolled = window.scrollY > 10;
          setScrolled((prev) => (prev !== isScrolled ? isScrolled : prev));
          ticking = false;
        });
        ticking = true;
      }
    };

    const handleOpenMenu = () => setIsOpen(true);

    const handleAccountTerminated = async (e: Event) => {
      const customEvent = e as CustomEvent<{ memberId: string; status: string }>;
      const current = authStore.getCurrentUser();
      if (customEvent.detail?.memberId && current && customEvent.detail.memberId === current.id) {
        await authStore.logout();
        const { toast } = await import("sonner");
        toast.error("আপনার অ্যাকাউন্টটি আর সক্রিয় নেই অথবা মুছে ফেলা হয়েছে।");
        window.location.href = "/login";
      }
    };

    window.addEventListener("hc-account-terminated", handleAccountTerminated);
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("open-mobile-menu", handleOpenMenu);

    return () => {
      window.removeEventListener("hc-account-terminated", handleAccountTerminated);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("open-mobile-menu", handleOpenMenu);
    };
  }, []);

  // 3. Body scroll lock effect when mobile drawer is open
  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <>
      <header
        data-header
        className={`sticky top-0 z-50 w-full pt-[var(--safe-area-top,env(safe-area-inset-top,0px))] transition-all duration-300 ${
          scrolled
            ? "border-b border-border/60 bg-background/95 sm:bg-background/80 backdrop-blur-xs sm:backdrop-blur-xl shadow-xs"
            : "border-b border-transparent bg-background/95 sm:bg-background/60 backdrop-blur-xs sm:backdrop-blur-md"
        }`}
      >
        <div className="mx-auto flex h-14 min-[992px]:h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Logo */}
          <Link
            href={isAdminMode ? "/admin" : "/"}
            prefetch={false}
            className="flex items-center space-x-2 group shrink-0"
            onClick={() => setIsOpen(false)}
          >
            <div className="relative shrink-0">
              <Image
                src="/images/member-card-logo.webp"
                alt="Health Club Logo"
                width={36}
                height={36}
                sizes="36px"
                priority
                loading="eager"
                className="h-8 w-8 sm:h-9 sm:w-9 object-contain drop-shadow-[0_2px_8px_rgba(34,197,94,0.3)] transition-transform duration-300 group-hover:scale-110"
              />
            </div>
            <span className="font-heading text-lg sm:text-xl font-bold tracking-tight text-secondary dark:text-white">
              হেলথ{" "}
              <span className="gradient-text">ক্লাব</span>
            </span>
          </Link>

          {/* Desktop Navigation — Context-Aware (Admin vs Public) */}
          {isAdminMode ? <AdminHeaderNav adminRole={user?.adminRole} /> : <PublicHeaderNav />}

          {/* Desktop Actions */}
          <div className="hidden min-[992px]:flex items-center space-x-2 shrink-0">
            {/* Utility Control Group (View Site, Notifications, Language, Theme) */}
            <div className="flex items-center p-1 rounded-xl bg-muted/50 dark:bg-muted/30 border border-border/60 shadow-2xs gap-0.5">
              {/* View Public Website (Shown when in Admin Mode) */}
              {isAdminMode && (
                <Link
                  prefetch={false}
                  href="/"
                  className="inline-flex items-center justify-center size-8 rounded-lg text-muted-foreground hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-background/80 transition-all"
                  title="পাবলিক ওয়েবসাইট দেখুন"
                  aria-label="পাবলিক ওয়েবসাইট দেখুন"
                >
                  <Globe className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                </Link>
              )}

              {/* Admin Notification Bell (Shown when in Admin Mode) */}
              {isAdminMode && <AdminNotificationBell />}

              {/* Member Notification Bell (Shown when logged in as member in public/dashboard mode) */}
              {!isAdminMode && user && !isAdmin && <MemberNotificationBell />}

              {/* Theme Toggle Button */}
              <Button
                variant="ghost"
                size="icon-xs"
                onClick={toggleTheme}
                className="size-8 rounded-lg text-muted-foreground hover:text-foreground hover:bg-background/80 transition-all"
                aria-label="Toggle Theme"
                title={theme === "light" ? "Dark Mode" : "Light Mode"}
              >
                {theme === "light" ? (
                  <Moon className="h-4 w-4" />
                ) : (
                  <Sun className="h-4 w-4 text-amber-400" />
                )}
              </Button>
            </div>

            {user ? (
              <UserDropdown user={user} />
            ) : partner ? (
              <PartnerDropdown partner={partner} />
            ) : (
              <>
                <Link
                  prefetch={false}
                  href="/login"
                  className={buttonVariants({
                    variant: "ghost",
                    size: "sm",
                    className: "text-muted-foreground hover:text-foreground rounded-xl font-semibold",
                  })}
                >
                  লগইন
                </Link>
                <Link
                  prefetch={false}
                  href="/register?plan=free"
                  className={buttonVariants({
                    size: "sm",
                    className: "rounded-xl font-bold shadow-xs",
                  })}
                >
                  ফ্রি কার্ড নিন
                </Link>
              </>
            )}
          </div>

          {/* Mobile Actions & Hamburger Toggle */}
          <div className="flex min-[992px]:hidden items-center space-x-1">
            {isAdminMode && (
              <div className="mr-0.5">
                <AdminNotificationBell />
              </div>
            )}
            {!isAdminMode && user && !isAdmin && (
              <div className="mr-0.5">
                <MemberNotificationBell />
              </div>
            )}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center rounded-lg p-2 text-muted-foreground hover:bg-muted hover:text-foreground focus:outline-hidden focus:ring-2 focus:ring-primary/30 transition-colors"
              aria-label="Toggle navigation menu"
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
            >
              <span className="sr-only">{isOpen ? "Close menu" : "Open menu"}</span>
              <div className="relative h-6 w-6">
                <X
                  className={`absolute inset-0 h-6 w-6 transition-all duration-200 ${
                    isOpen ? "opacity-100 rotate-0 scale-100" : "opacity-0 rotate-90 scale-75"
                  }`}
                />
                <Menu
                  className={`absolute inset-0 h-6 w-6 transition-all duration-200 ${
                    isOpen ? "opacity-0 -rotate-90 scale-75" : "opacity-100 rotate-0 scale-100"
                  }`}
                />
              </div>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      {isOpen && (
        <MobileNavDrawer
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          user={user}
          partner={partner}
        />
      )}
    </>
  );
}
