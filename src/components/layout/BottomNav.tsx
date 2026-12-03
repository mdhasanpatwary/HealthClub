"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Building2, CreditCard, User, Menu, ArrowUpRight } from "lucide-react";
import { useSession } from "@/components/auth/SessionProvider";
import dynamic from "next/dynamic";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { useMobileMenu } from "./MobileMenuContext";
import { trackEvent } from "@/lib/analytics";
import type { SiteLocale } from "@/lib/seo/rootLayoutConfig";

const MemberCard = dynamic(() => import("@/components/ui/MemberCard"), { ssr: false });

export default function BottomNav({ locale }: { locale?: SiteLocale }) {
  const pathname = usePathname();
  const isEn =
    (locale ?? (pathname === "/en" || pathname.startsWith("/en/") ? "en" : "bn")) === "en";
  const { user, partner } = useSession();
  const { openMenu } = useMobileMenu();
  const [isCardModalOpen, setIsCardModalOpen] = useState(false);

  const isActive = (path: string) => {
    if (path === "/") return isEn ? pathname === "/en" : pathname === "/";
    return pathname.startsWith(path) || pathname.startsWith(`/en${path}`);
  };

  const getCardPath = () => {
    if (user) return "/dashboard";
    if (partner) return "/partner/dashboard";
    return isEn ? "/en/membership" : "/membership";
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
    openMenu();
  };

  return (
    <>
      <nav
        data-bottom-nav
        aria-label={isEn ? "Mobile bottom navigation" : "মোবাইল বটম নেভিগেশন"}
        className="fixed bottom-0 left-0 right-0 z-40 min-[992px]:hidden bg-background border-t border-border/80 shadow-[0_-4px_20px_rgba(0,0,0,0.08)] transition-all duration-300"
      >
        <div className="mx-auto flex h-16 max-w-md items-center justify-around px-2 pb-[var(--safe-area-bottom,env(safe-area-inset-bottom,0px))]">
          {/* 1. Home Tab */}
          <Link
            href={isEn ? "/en" : "/"}
            prefetch={false}
            onClick={() =>
              trackEvent("cta_click", {
                cta_name: "bottom_nav_home",
                cta_location: "bottom_nav",
                destination_url: isEn ? "/en" : "/",
              })
            }
            aria-current={isActive("/") && !isCardActive && !isProfileActive ? "page" : undefined}
            className={`flex flex-1 flex-col items-center justify-center min-h-[48px] py-1 touch-active transition-colors ${
              isActive("/") && !isCardActive && !isProfileActive
                ? "text-primary font-bold"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <div className="relative">
              <Home className="h-5 w-5 stroke-[2.2]" aria-hidden="true" />
              {isActive("/") && !isCardActive && !isProfileActive && (
                <span className="absolute -bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-primary" />
              )}
            </div>
            <span className="mt-1 text-xs tracking-tight">
              {isEn ? "Home" : "হোম"}
            </span>
          </Link>

          {/* 2. Partner Hospitals Tab */}
          <Link
            href={isEn ? "/en/partner-hospitals" : "/partner-hospitals"}
            prefetch={false}
            onClick={() =>
              trackEvent("cta_click", {
                cta_name: "bottom_nav_hospitals",
                cta_location: "bottom_nav",
                destination_url: isEn ? "/en/partner-hospitals" : "/partner-hospitals",
              })
            }
            aria-current={isActive("/partner-hospitals") ? "page" : undefined}
            className={`flex flex-1 flex-col items-center justify-center min-h-[48px] py-1 touch-active transition-colors ${
              isActive("/partner-hospitals")
                ? "text-primary font-bold"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <div className="relative">
              <Building2 className="h-5 w-5 stroke-[2.2]" aria-hidden="true" />
              {isActive("/partner-hospitals") && (
                <span className="absolute -bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-primary" />
              )}
            </div>
            <span className="mt-1 text-xs tracking-tight">
              {isEn ? "Hospitals" : "হাসপাতাল"}
            </span>
          </Link>

          {/* 3. Central Digital Card Highlight Button */}
          <Link
            href={getCardPath()}
            prefetch={false}
            onClick={(e) => {
              handleCardClick(e);
              trackEvent("cta_click", {
                cta_name: "bottom_nav_card",
                cta_location: "bottom_nav",
                destination_url: getCardPath(),
              });
            }}
            aria-label={isEn ? "Digital Card" : "ডিজিটাল কার্ড"}
            className="flex flex-1 flex-col items-center justify-center min-h-[48px] -mt-4 touch-active group"
          >
            <div
              className={`relative flex h-12 w-12 items-center justify-center rounded-2xl shadow-lg transition-all duration-300 ${
                isCardActive || isCardModalOpen
                  ? "bg-gradient-to-br from-primary to-primary-dark text-white ring-4 ring-primary/20 scale-105 shadow-primary"
                  : "bg-primary text-white hover:bg-primary-dark shadow-emerald-500/20"
              }`}
            >
              <CreditCard className="h-6 w-6 stroke-[2.2]" aria-hidden="true" />
              <span className="absolute -top-0.5 -right-0.5 flex h-2.5 w-2.5">
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400 ring-2 ring-primary"></span>
              </span>
            </div>
            <span
              className={`mt-1 text-xs font-semibold tracking-tight ${
                isCardActive || isCardModalOpen ? "text-primary" : "text-foreground"
              }`}
            >
              {isEn ? "Member Card" : "ডিজিটাল কার্ড"}
            </span>
          </Link>

          {/* 4. Profile / Account Tab */}
          <Link
            href={getProfilePath()}
            prefetch={false}
            onClick={() =>
              trackEvent("cta_click", {
                cta_name: "bottom_nav_profile",
                cta_location: "bottom_nav",
                destination_url: getProfilePath(),
              })
            }
            aria-current={isProfileActive && !isCardActive ? "page" : undefined}
            className={`flex flex-1 flex-col items-center justify-center min-h-[48px] py-1 touch-active transition-colors ${
              isProfileActive && !isCardActive
                ? "text-primary font-bold"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <div className="relative">
              <User className="h-5 w-5 stroke-[2.2]" aria-hidden="true" />
              {isProfileActive && !isCardActive && (
                <span className="absolute -bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-primary" />
              )}
            </div>
            <span className="mt-1 text-xs tracking-tight">
              {isEn ? "Account" : "প্রোফাইল"}
            </span>
          </Link>

          {/* 5. Menu Tab */}
          <button
            onClick={handleOpenMenu}
            className="flex flex-1 flex-col items-center justify-center min-h-[48px] py-1 text-muted-foreground hover:text-foreground touch-active transition-colors cursor-pointer"
            aria-label={isEn ? "Open navigation menu" : "নেভিগেশন মেনু খুলুন"}
          >
            <Menu className="h-5 w-5 stroke-[2.2]" aria-hidden="true" />
            <span className="mt-1 text-xs tracking-tight">
              {isEn ? "Menu" : "মেনু"}
            </span>
          </button>
        </div>
      </nav>

      {/* Quick Digital Card Dialog (Radix/Base-UI Dialog with built-in focus trap and ESC support) */}
      <Dialog open={isCardModalOpen && Boolean(user)} onOpenChange={setIsCardModalOpen}>
        <DialogContent className="w-[calc(100%-2rem)] max-w-lg p-5 sm:p-6 rounded-3xl border border-border bg-background dark:bg-slate-900 shadow-2xl">
          <DialogHeader className="text-left space-y-1">
            <DialogTitle className="font-heading text-lg font-bold text-foreground">
              {isEn ? "Digital Member Card" : "ডিজিটাল কার্ড"}
            </DialogTitle>
            <DialogDescription className="text-xs text-muted-foreground">
              {isEn
                ? "Show this QR code at contracted Feni Sadar partner hospitals for 10-30% savings"
                : "হাসপাতালে ডিসকাউন্টের জন্য এই কিউআর কোডটি দেখান"}
            </DialogDescription>
          </DialogHeader>

          {/* Render Digital Member Card */}
          {user && (
            <div className="py-2">
              <MemberCard member={user} />
            </div>
          )}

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
              <span>{isEn ? "Dashboard" : "ড্যাশবোর্ড"}</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Button
              variant="outline"
              onClick={() => setIsCardModalOpen(false)}
              className="px-5 border-border cursor-pointer"
            >
              {isEn ? "Close" : "বন্ধ করুন"}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
