"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import {
  X,
  Sun,
  Moon,
  LayoutDashboard,
  Settings,
  LogOut,
} from "lucide-react";
import { Member, Partner } from "@/services/db";
import { authStore } from "@/services/authStore";
import { useSession } from "@/components/auth/SessionProvider";
import { Button, buttonVariants } from "@/components/ui/button";
import { useTheme } from "@/components/layout/ThemeProvider";
import { useAdminCounts } from "@/app/(bn)/admin/hooks/useAdminCounts";
import { isAdminUser } from "@/lib/permissions";
import { MobileNavAdminLinks } from "./MobileNavAdminLinks";
import { MobileNavPublicLinks } from "./MobileNavPublicLinks";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { ClearCacheButton } from "@/components/pwa/ClearCacheButton";
import type { SiteLocale } from "@/lib/seo/rootLayoutConfig";

interface MobileNavDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  user: Member | null;
  partner: Partner | null;
  locale?: SiteLocale;
}

export default function MobileNavDrawer({
  isOpen,
  onClose,
  user,
  partner,
  locale,
}: MobileNavDrawerProps) {
  const pathname = usePathname();
  const activeLocale: SiteLocale =
    locale ?? (pathname === "/en" || pathname.startsWith("/en/") ? "en" : "bn");
  const isEn = activeLocale === "en";
  const router = useRouter();
  const { theme, toggleTheme } = useTheme();
  const {
    doctorsCount,
    pendingDoctorsCount,
    pendingPartnerRequests,
    pendingRenewals,
    pendingReviewsCount,
    contactMessagesCount,
  } = useAdminCounts();

  const isAdminMode = pathname.startsWith("/admin");
  const { logout, logoutPartner } = useSession();
  const drawerRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const handleLogout = async () => {
    await logout();
    onClose();
    router.push("/");
  };

  const handlePartnerLogout = async () => {
    const isImpersonating = Boolean(authStore.getImpersonatorAdmin());
    if (isImpersonating) {
      try {
        const { stopImpersonatingPartnerAction } = await import("@/app/actions/partnerActions");
        const res = await stopImpersonatingPartnerAction();
        const admin = authStore.getImpersonatorAdmin() || res.admin;
        authStore.clearImpersonatorAdmin();
        authStore.clearCurrentPartner();
        if (admin) {
          authStore.setCurrentUser(admin);
        }
        onClose();
        router.push("/admin/partners");
        router.refresh();
        return;
      } catch {
        // Fallback to normal logout
      }
    }
    await logoutPartner();
    onClose();
    router.push("/");
  };

  useEffect(() => {
    if (!isOpen) {
      if (previousFocusRef.current) {
        previousFocusRef.current.focus();
        previousFocusRef.current = null;
      }
      return;
    }

    // Capture the trigger element that opened the drawer
    if (!previousFocusRef.current && typeof document !== "undefined") {
      previousFocusRef.current = document.activeElement as HTMLElement;
    }

    // Focus close button or first interactive element inside drawer
    const timer = setTimeout(() => {
      const focusableElements = drawerRef.current?.querySelectorAll<HTMLElement>(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      if (focusableElements && focusableElements.length > 0) {
        focusableElements[0].focus();
      }
    }, 50);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }

      if (e.key === "Tab" && drawerRef.current) {
        const focusableElements = drawerRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (!focusableElements || focusableElements.length === 0) return;

        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (e.shiftKey && document.activeElement === firstElement) {
          e.preventDefault();
          lastElement.focus();
        } else if (!e.shiftKey && document.activeElement === lastElement) {
          e.preventDefault();
          firstElement.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("keydown", handleKeyDown);
      // Restore focus on unmount if not already restored
      if (previousFocusRef.current) {
        previousFocusRef.current.focus();
        previousFocusRef.current = null;
      }
    };
  }, [isOpen, onClose]);

  return (
    <>
      {/* Mobile Drawer */}
      <div
        ref={drawerRef}
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label={isEn ? "Mobile navigation menu" : "মোবাইল নেভিগেশন মেনু"}
        className={`fixed inset-0 z-50 min-[992px]:hidden flex flex-col bg-background/98 backdrop-blur-xl pt-[var(--safe-area-top,env(safe-area-inset-top,0px))] transition-all duration-300 ease-in-out ${
          isOpen
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 -translate-y-4 pointer-events-none"
        }`}
        aria-hidden={!isOpen}
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between px-4 h-14 border-b border-border/60 shrink-0">
          <Link
            prefetch={false}
            href={isAdminMode ? "/admin" : "/"}
            className="flex items-center space-x-2.5"
            onClick={onClose}
          >
            <Image
              src="/images/member-card-logo.webp"
              alt={isEn ? "Health Club Feni Logo" : "হেলথ ক্লাব ফেনী লোগো"}
              width={32}
              height={32}
              sizes="32px"
              loading="lazy"
              className="h-8 w-8 object-contain drop-shadow-[0_2px_8px_rgba(34,197,94,0.3)] shrink-0"
            />
            <span className="font-heading text-lg font-bold tracking-tight text-secondary dark:text-white">
              {isEn ? (
                <>
                  Health <span className="gradient-text">Club</span>
                </>
              ) : (
                <>
                  হেলথ <span className="gradient-text">ক্লাব</span>
                </>
              )}
            </span>
          </Link>
          <button
            onClick={onClose}
            className="inline-flex items-center justify-center rounded-lg p-2 text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            aria-label={isEn ? "Close menu" : "মেনু বন্ধ করুন"}
          >
            <X className="h-6 w-6" />
            <span className="sr-only">{isEn ? "Close menu" : "মেনু বন্ধ করুন"}</span>
          </button>
        </div>

        {/* Scrollable Navigation Body */}
        <div className="flex-1 overflow-y-auto p-4 space-y-5 pb-[calc(4.5rem+var(--safe-area-bottom,env(safe-area-inset-bottom,0px)))]">
          {isAdminMode ? (
            <MobileNavAdminLinks
              pathname={pathname}
              onClose={onClose}
              doctorsCount={doctorsCount}
              pendingDoctorsCount={pendingDoctorsCount}
              pendingPartnerRequests={pendingPartnerRequests}
              pendingRenewals={pendingRenewals}
              pendingReviewsCount={pendingReviewsCount}
              contactMessagesCount={contactMessagesCount}
              adminRole={user?.adminRole}
            />
          ) : (
            <MobileNavPublicLinks
              pathname={pathname}
              onClose={onClose}
              locale={activeLocale}
            />
          )}

          {/* Footer controls: Language, Theme & Auth */}
          <div className="border-t border-border/60 pt-4 space-y-3">
            {!isAdminMode && (
              <LanguageSwitcher
                locale={activeLocale}
                variant="drawer"
                onNavigate={onClose}
              />
            )}
            {/* Theme Switcher */}
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-muted-foreground flex items-center gap-1.5">
                {theme === "light" ? (
                  <Moon className="h-4 w-4" />
                ) : (
                  <Sun className="h-4 w-4 text-amber-400" />
                )}
                {isEn ? "Dark Mode" : "ডার্ক মোড"}
              </span>
              <Button
                variant="outline"
                size="sm"
                onClick={toggleTheme}
                className="text-xs h-8 border-border px-3 rounded-lg font-bold"
              >
                <span>
                  {theme === "light"
                    ? isEn
                      ? "Enable"
                      : "চালু করুন"
                    : isEn
                      ? "Disable"
                      : "বন্ধ করুন"}
                </span>
              </Button>
            </div>

            {/* User / Partner Auth in Mobile Drawer */}
            {user ? (
              <div className="pt-2 border-t border-border/60 space-y-2">
                <div className="flex items-center gap-2.5 text-sm font-semibold text-foreground pb-1">
                  <div className="h-8 w-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-xs uppercase shrink-0 border border-primary/20">
                    {user.name ? user.name.charAt(0).toUpperCase() : "U"}
                  </div>
                  <span className="truncate">{user.name}</span>
                </div>
                {isAdminUser(user) ? (
                  <a
                    href="/admin"
                    onClick={onClose}
                    className={buttonVariants({
                      variant: "outline",
                      className: "w-full justify-start text-xs border-primary/30 text-primary",
                    })}
                  >
                    <LayoutDashboard className="h-4 w-4 mr-2" />
                    <span>{isEn ? "Admin Panel" : "এডমিন প্যানেল"}</span>
                  </a>
                ) : (
                  <>
                    <Link
                      prefetch={false}
                      href="/dashboard"
                      onClick={() => {
                        onClose();
                        if (pathname === "/dashboard") {
                          router.replace("/dashboard");
                          window.scrollTo({ top: 0, behavior: "smooth" });
                        }
                      }}
                      className={buttonVariants({
                        variant: "outline",
                        className: "w-full justify-start text-xs border-primary/30 text-primary",
                      })}
                    >
                      <LayoutDashboard className="h-4 w-4 mr-2" />
                      <span>{isEn ? "Dashboard" : "ড্যাশবোর্ড"}</span>
                    </Link>
                    <Link
                      prefetch={false}
                      href="/dashboard?tab=profile"
                      onClick={() => {
                        onClose();
                        if (pathname === "/dashboard") {
                          router.replace("/dashboard?tab=profile");
                        }
                      }}
                      className={buttonVariants({
                        variant: "outline",
                        className: "w-full justify-start text-xs border-border text-foreground hover:bg-muted",
                      })}
                    >
                      <Settings className="h-4 w-4 mr-2 text-primary" />
                      <span>{isEn ? "Profile Settings" : "প্রোফাইল সেটিংস"}</span>
                    </Link>
                  </>
                )}
                <Button
                  variant="ghost"
                  onClick={handleLogout}
                  className="w-full justify-start text-xs text-destructive hover:bg-destructive/10"
                >
                  <LogOut className="h-4 w-4 mr-2" />
                  {isEn ? "Logout" : "লগআউট"}
                </Button>
              </div>
            ) : partner ? (
              <div className="pt-2 border-t border-border/60 space-y-2">
                <Link
                  prefetch={false}
                  href="/partner/dashboard"
                  onClick={onClose}
                  className={buttonVariants({
                    variant: "outline",
                    className: "w-full justify-start text-xs border-emerald-500/30 text-emerald-600",
                  })}
                >
                  <LayoutDashboard className="h-4 w-4 mr-2" />
                  <span>{isEn ? "Dashboard" : "ড্যাশবোর্ড"}</span>
                </Link>
                <Button
                  variant="ghost"
                  onClick={handlePartnerLogout}
                  className="w-full justify-start text-xs text-destructive hover:bg-destructive/10"
                >
                  <LogOut className="h-4 w-4 mr-2" />
                  {isEn ? "Logout" : "লগআউট"}
                </Button>
              </div>
            ) : isAdminMode ? (
              <div className="pt-2 border-t border-border/60">
                <Button
                  variant="outline"
                  onClick={handleLogout}
                  className="w-full justify-start text-xs text-destructive hover:bg-destructive/10"
                >
                  <LogOut className="h-4 w-4 mr-2" />
                  এডমিন লগআউট
                </Button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2 pt-2 border-t border-border/60">
                <Link
                  prefetch={false}
                  href="/login"
                  onClick={onClose}
                  className={buttonVariants({
                    variant: "outline",
                    className: "w-full text-xs font-semibold",
                  })}
                >
                  {isEn ? "Login" : "লগইন"}
                </Link>
                <Link
                  prefetch={false}
                  href="/register?plan=free"
                  onClick={onClose}
                  className={buttonVariants({
                    className: "w-full text-xs font-bold",
                  })}
                >
                  {isEn ? "Get Free Card" : "ফ্রি কার্ড নিন"}
                </Link>
              </div>
            )}

            {/* PWA Utility & App Version Footer */}
            <div className="pt-3 border-t border-border/50">
              <div className="rounded-xl border border-border/70 bg-muted/40 p-3 flex items-center justify-between gap-3">
                <div className="flex flex-col gap-0.5">
                  <span className="text-xs font-semibold text-foreground flex items-center gap-1.5">
                    Health Club PWA
                  </span>
                  <span className="text-[11px] text-muted-foreground">
                    {isEn
                      ? "Clear cache to load fresh updates"
                      : "নতুন আপডেট পেতে ক্যাশ মুছুন"}
                  </span>
                </div>
                <ClearCacheButton
                  variant="outline"
                  size="sm"
                  onCleared={onClose}
                  className="bg-background text-foreground hover:bg-muted font-medium border-border shadow-xs shrink-0"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Backdrop overlay */}
      <div
        className={`fixed inset-0 z-40 bg-black/40 min-[992px]:hidden backdrop-blur-sm transition-opacity duration-300 ${
          isOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
        onClick={onClose}
        aria-hidden="true"
      />
    </>
  );
}
