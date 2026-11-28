"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Building2, CreditCard, User, Menu, X, ArrowUpRight } from "lucide-react";
import { useSession } from "@/components/auth/SessionProvider";
import dynamic from "next/dynamic";
import { Button, buttonVariants } from "@/components/ui/button";

const MemberCard = dynamic(() => import("@/components/ui/MemberCard"), { ssr: false });

export default function BottomNav() {
  const pathname = usePathname();
  const { user, partner } = useSession();
  const [isCardModalOpen, setIsCardModalOpen] = useState(false);
  const cardModalRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  // Handle ESC key, focus trap, and focus return for modal
  useEffect(() => {
    if (!isCardModalOpen) {
      if (previousFocusRef.current) {
        previousFocusRef.current.focus();
        previousFocusRef.current = null;
      }
      return;
    }

    previousFocusRef.current = document.activeElement as HTMLElement;

    // Focus the modal container or first interactive element
    const timer = setTimeout(() => {
      const focusableElements = cardModalRef.current?.querySelectorAll<HTMLElement>(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      if (focusableElements && focusableElements.length > 0) {
        focusableElements[0].focus();
      }
    }, 50);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsCardModalOpen(false);
        return;
      }

      if (e.key === "Tab" && cardModalRef.current) {
        const focusableElements = cardModalRef.current.querySelectorAll<HTMLElement>(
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
    };
  }, [isCardModalOpen]);

  const isActive = (path: string) => {
    if (path === "/") return pathname === "/";
    return pathname.startsWith(path);
  };

  const getCardPath = () => {
    if (user) return "/dashboard";
    if (partner) return "/partner/dashboard";
    return "/membership";
  };

  const getProfilePath = () => {
    if (user) return "/dashboard?tab=profile";
    if (partner) return "/partner/dashboard";
    return "/login";
  };

  const isCardActive = isActive("/dashboard") || isActive("/partner/dashboard") || isActive("/membership");
  const isProfileActive = isActive("/profile") || (pathname === "/login" && !user && !partner);

  const handleCardClick = (e: React.MouseEvent) => {
    if (user) {
      e.preventDefault();
      setIsCardModalOpen(true);
    }
  };

  const handleOpenMenu = (e: React.MouseEvent) => {
    e.preventDefault();
    window.dispatchEvent(new CustomEvent("open-mobile-menu"));
  };

  return (
    <>
      <nav
        data-bottom-nav
        aria-label="Mobile Bottom Navigation"
        className="fixed bottom-0 left-0 right-0 z-40 min-[992px]:hidden bg-background border-t border-border/80 shadow-[0_-4px_20px_rgba(0,0,0,0.08)] transition-all duration-300"
      >
        <div className="mx-auto flex h-16 max-w-md items-center justify-around px-2 pb-[var(--safe-area-bottom,env(safe-area-inset-bottom,0px))]">
          {/* 1. Home Tab */}
          <Link
            href="/"
            prefetch={false}
            aria-current={isActive("/") && !isCardActive && !isProfileActive ? "page" : undefined}
            className={`flex flex-1 flex-col items-center justify-center min-h-[48px] py-1 touch-active transition-colors ${
              isActive("/") && !isCardActive && !isProfileActive
                ? "text-primary font-bold"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <div className="relative">
              <Home className="h-5 w-5 stroke-[2.2]" />
              {isActive("/") && !isCardActive && !isProfileActive && (
                <span className="absolute -bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-primary" />
              )}
            </div>
            <span className="mt-1 text-xs tracking-tight">
              হোম
            </span>
          </Link>

          {/* 2. Partner Hospitals Tab */}
          <Link
            href="/partner-hospitals"
            prefetch={false}
            aria-current={isActive("/partner-hospitals") ? "page" : undefined}
            className={`flex flex-1 flex-col items-center justify-center min-h-[48px] py-1 touch-active transition-colors ${
              isActive("/partner-hospitals")
                ? "text-primary font-bold"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <div className="relative">
              <Building2 className="h-5 w-5 stroke-[2.2]" />
              {isActive("/partner-hospitals") && (
                <span className="absolute -bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-primary" />
              )}
            </div>
            <span className="mt-1 text-xs tracking-tight">
              হাসপাতাল
            </span>
          </Link>

          {/* 3. Central Digital Card Highlight Button */}
          <Link
            href={getCardPath()}
            prefetch={false}
            onClick={handleCardClick}
            aria-label="ডিজিটাল কার্ড"
            className="flex flex-1 flex-col items-center justify-center min-h-[48px] -mt-4 touch-active group"
          >
            <div
              className={`relative flex h-12 w-12 items-center justify-center rounded-2xl shadow-lg transition-all duration-300 ${
                isCardActive || isCardModalOpen
                  ? "bg-gradient-to-br from-primary to-primary-dark text-white ring-4 ring-primary/20 scale-105 shadow-primary"
                  : "bg-primary text-white hover:bg-primary-dark shadow-emerald-500/20"
              }`}
            >
              <CreditCard className="h-6 w-6 stroke-[2.2]" />
              <span className="absolute -top-0.5 -right-0.5 flex h-2.5 w-2.5">
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400 ring-2 ring-primary"></span>
              </span>
            </div>
            <span
              className={`mt-1 text-xs font-semibold tracking-tight ${
                isCardActive || isCardModalOpen ? "text-primary" : "text-foreground"
              }`}
            >
              ডিজিটাল কার্ড
            </span>
          </Link>

          {/* 4. Profile / Account Tab */}
          <Link
            href={getProfilePath()}
            prefetch={false}
            aria-current={isProfileActive && !isCardActive ? "page" : undefined}
            className={`flex flex-1 flex-col items-center justify-center min-h-[48px] py-1 touch-active transition-colors ${
              isProfileActive && !isCardActive
                ? "text-primary font-bold"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <div className="relative">
              <User className="h-5 w-5 stroke-[2.2]" />
              {isProfileActive && !isCardActive && (
                <span className="absolute -bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-primary" />
              )}
            </div>
            <span className="mt-1 text-xs tracking-tight">
              প্রোফাইল
            </span>
          </Link>

          {/* 5. Menu Tab */}
          <button
            onClick={handleOpenMenu}
            className="flex flex-1 flex-col items-center justify-center min-h-[48px] py-1 text-muted-foreground hover:text-foreground touch-active transition-colors cursor-pointer"
            aria-label="Open navigation menu"
          >
            <Menu className="h-5 w-5 stroke-[2.2]" />
            <span className="mt-1 text-xs tracking-tight">
              মেনু
            </span>
          </button>
        </div>
      </nav>

      {/* Quick Digital Card Bottom Sheet Modal */}
      {isCardModalOpen && user && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="quick-card-modal-title"
          className="fixed inset-0 z-50 flex items-end justify-center min-[992px]:hidden"
        >
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-slate-950/80 backdrop-blur-md transition-opacity animate-in fade-in duration-200"
            onClick={() => setIsCardModalOpen(false)}
          />

          {/* Bottom Sheet Drawer */}
          <div
            ref={cardModalRef}
            className="relative w-full max-w-lg bg-background dark:bg-slate-900 border-t border-border rounded-t-3xl p-4 sm:p-6 shadow-2xl z-10 animate-in slide-in-from-bottom-6 duration-300 pb-[calc(1.5rem+var(--safe-area-bottom,env(safe-area-inset-bottom,0px)))]"
          >
            {/* Handle bar */}
            <div className="w-12 h-1.5 bg-muted-foreground/30 rounded-full mx-auto mb-4" />

            {/* Sheet Header */}
            <div className="flex items-center justify-between mb-3 px-1">
              <div>
                <h3 id="quick-card-modal-title" className="font-heading text-lg font-bold text-foreground">
                  ডিজিটাল কার্ড
                </h3>
                <p className="text-xs text-muted-foreground">
                  হাসপাতালে ডিসকাউন্টের জন্য এই কিউআর কোডটি দেখান
                </p>
              </div>
              <button
                onClick={() => setIsCardModalOpen(false)}
                className="p-2 min-h-[44px] min-w-[44px] flex items-center justify-center text-muted-foreground hover:text-foreground rounded-full hover:bg-muted transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Render Digital Member Card */}
            <div className="py-2">
              <MemberCard member={user} />
            </div>

            {/* Actions */}
            <div className="mt-4 flex items-center gap-3">
              <Link
                prefetch={false}
                href="/dashboard"
                onClick={() => setIsCardModalOpen(false)}
                className={buttonVariants({
                  className: "flex-1 bg-primary hover:bg-primary-dark text-white font-semibold gap-1.5 shadow-md",
                })}
              >
                <span>ড্যাশবোর্ড</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Button
                variant="outline"
                onClick={() => setIsCardModalOpen(false)}
                className="px-5 border-border cursor-pointer"
              >
                বন্ধ করুন
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
