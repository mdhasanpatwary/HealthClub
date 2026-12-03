"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Menu, X, Globe, Sun, Moon } from "lucide-react";
import Image from "next/image";
import { useSession } from "@/components/auth/SessionProvider";
import dynamic from "next/dynamic";
import { Button, buttonVariants } from "@/components/ui/button";
import { useTheme } from "@/components/layout/ThemeProvider";
import { isAdminUser } from "@/lib/permissions";
import { trackEvent } from "@/lib/analytics";

import PublicHeaderNav from "./PublicHeaderNav";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { useMobileMenu } from "./MobileMenuContext";
import type { SiteLocale } from "@/lib/seo/rootLayoutConfig";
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
    import("@/app/(bn)/dashboard/components/MemberNotificationBell").then(
      (mod) => mod.MemberNotificationBell
    ),
  { ssr: false }
);

export default function Header({ locale }: { locale?: SiteLocale }) {
  const router = useRouter();
  const { isOpen, closeMenu, toggleMenu } = useMobileMenu();
  const { user, partner } = useSession();
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const activeLocale: SiteLocale =
    locale ?? (pathname === "/en" || pathname.startsWith("/en/") ? "en" : "bn");
  const isEn = activeLocale === "en";
  const { theme, toggleTheme } = useTheme();
  const hamburgerButtonRef = useRef<HTMLButtonElement | null>(null);

  const isAdminMode = pathname.startsWith("/admin");
  const isAdmin = isAdminUser(user);

  // Global UI event listeners (scroll detection)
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

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Body scroll lock effect when mobile drawer is open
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
            href={isAdminMode ? "/admin" : isEn ? "/en" : "/"}
            prefetch={false}
            className="flex items-center space-x-2 group shrink-0"
            onClick={closeMenu}
          >
            <div className="relative shrink-0">
              <Image
                src="/images/member-card-logo.webp"
                alt={isEn ? "Health Club Feni Logo" : "হেলথ ক্লাব ফেনী লোগো"}
                width={36}
                height={36}
                sizes="36px"
                priority
                loading="eager"
                className="h-8 w-8 sm:h-9 sm:w-9 object-contain drop-shadow-[0_2px_8px_rgba(34,197,94,0.3)] transition-transform duration-300 group-hover:scale-110"
              />
            </div>
            <span className="font-heading text-lg sm:text-xl font-bold tracking-tight text-secondary dark:text-white">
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

          {/* Desktop Navigation — Context-Aware (Admin vs Public) */}
          {isAdminMode ? (
            <AdminHeaderNav adminRole={user?.adminRole} />
          ) : (
            <PublicHeaderNav locale={activeLocale} />
          )}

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

              {/* Bilingual BN | EN Switcher (Desktop Public Pages) */}
              {!isAdminMode && <LanguageSwitcher locale={activeLocale} variant="compact" />}

              {/* Theme Toggle Button */}
              <Button
                variant="ghost"
                size="icon-xs"
                onClick={toggleTheme}
                className="size-8 rounded-lg text-muted-foreground hover:text-foreground hover:bg-background/80 transition-all"
                aria-label={
                  theme === "light"
                    ? isEn
                      ? "Enable dark mode"
                      : "ডার্ক মোড চালু করুন"
                    : isEn
                      ? "Enable light mode"
                      : "লাইট মোড চালু করুন"
                }
                title={
                  theme === "light"
                    ? isEn
                      ? "Dark Mode"
                      : "ডার্ক মোড"
                    : isEn
                      ? "Light Mode"
                      : "লাইট মোড"
                }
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
            ) : isAdminMode ? (
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={async () => {
                    const { logoutMemberAction } = await import("@/app/actions/memberAuthActions");
                    await logoutMemberAction();
                    router.push("/login/admin");
                  }}
                  className="rounded-xl text-xs font-semibold text-muted-foreground hover:text-destructive hover:bg-destructive/10 border-border/80"
                >
                  লগআউট
                </Button>
              </div>
            ) : (
              <>
                <Link
                  prefetch={false}
                  href="/login"
                  onClick={() =>
                    trackEvent("cta_click", {
                      cta_name: "header_login",
                      cta_location: "header",
                      destination_url: "/login",
                    })
                  }
                  className={buttonVariants({
                    variant: "ghost",
                    size: "sm",
                    className: "text-muted-foreground hover:text-foreground rounded-xl font-semibold",
                  })}
                >
                  {isEn ? "Login" : "লগইন"}
                </Link>
                <Link
                  prefetch={false}
                  href="/register?plan=free"
                  onClick={() =>
                    trackEvent("cta_click", {
                      cta_name: "header_get_card",
                      cta_location: "header",
                      destination_url: "/register?plan=free",
                    })
                  }
                  className={buttonVariants({
                    size: "sm",
                    className: "rounded-xl font-bold shadow-xs",
                  })}
                >
                  {isEn ? "Get Free Card" : "ফ্রি কার্ড নিন"}
                </Link>
              </>
            )}
          </div>

          {/* Mobile Actions & Hamburger Toggle */}
          <div className="flex min-[992px]:hidden items-center space-x-1.5">
            {!isAdminMode && (
              <>
                <LanguageSwitcher locale={activeLocale} variant="compact" />
                <button
                  type="button"
                  onClick={toggleTheme}
                  className="inline-flex items-center justify-center min-h-[36px] min-w-[36px] rounded-lg border border-border/60 bg-muted/40 text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                  aria-label={
                    theme === "light"
                      ? isEn
                        ? "Enable dark mode"
                        : "ডার্ক মোড চালু করুন"
                      : isEn
                        ? "Enable light mode"
                        : "লাইট মোড চালু করুন"
                  }
                  title={
                    theme === "light"
                      ? isEn
                        ? "Dark Mode"
                        : "ডার্ক মোড"
                      : isEn
                        ? "Light Mode"
                        : "লাইট মোড"
                  }
                >
                  {theme === "light" ? (
                    <Moon className="h-4 w-4" />
                  ) : (
                    <Sun className="h-4 w-4 text-amber-400" />
                  )}
                </button>
              </>
            )}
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
              ref={hamburgerButtonRef}
              onClick={toggleMenu}
              className="inline-flex items-center justify-center rounded-lg p-2 text-muted-foreground hover:bg-muted hover:text-foreground focus:outline-hidden focus:ring-2 focus:ring-primary/30 transition-colors"
              aria-label={
                isOpen
                  ? isEn
                    ? "Close menu"
                    : "মেনু বন্ধ করুন"
                  : isEn
                    ? "Open menu"
                    : "মেনু খুলুন"
              }
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
            >
              <span className="sr-only">
                {isOpen
                  ? isEn
                    ? "Close menu"
                    : "মেনু বন্ধ করুন"
                  : isEn
                    ? "Open menu"
                    : "মেনু খুলুন"}
              </span>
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
          onClose={() => {
            closeMenu();
            // Restore focus to hamburger button when closed
            requestAnimationFrame(() => {
              hamburgerButtonRef.current?.focus();
            });
          }}
          user={user}
          partner={partner}
          locale={activeLocale}
        />
      )}
    </>
  );
}
