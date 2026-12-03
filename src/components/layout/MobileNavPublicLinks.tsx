"use client";

import Link from "next/link";
import {
  Home,
  UserCheck,
  CreditCard,
  Building2,
  FlaskConical,
  Activity,
  BookOpen,
  Pill,
  Calculator,
  HeartPulse,
  Sparkles,
  ShoppingBag,
  Handshake,
  Info,
  PhoneCall,
  Siren,
  Globe2,
  CalendarCheck,
} from "lucide-react";

import type { SiteLocale } from "@/lib/seo/rootLayoutConfig";

interface MobileNavPublicLinksProps {
  pathname: string;
  onClose: () => void;
  locale?: SiteLocale;
}

export function MobileNavPublicLinks({
  pathname,
  onClose,
  locale,
}: MobileNavPublicLinksProps) {
  const isEn =
    (locale ?? (pathname === "/en" || pathname.startsWith("/en/") ? "en" : "bn")) === "en";
  const isActive = (path: string) => {
    if (path === "/") return isEn ? pathname === "/en" : pathname === "/";
    if (path === "/tests") return pathname.startsWith("/tests") || pathname.startsWith("/en/tests");
    if (path === "/symptoms") {
      return pathname.startsWith("/symptoms") || pathname.startsWith("/en/symptoms");
    }
    if (path === "/medicines") {
      return pathname.startsWith("/medicines") || pathname.startsWith("/en/medicines");
    }
    if (path === "/health-tools") {
      return pathname.startsWith("/health-tools") || pathname.startsWith("/en/health-tools");
    }
    if (path === "/blog") return pathname.startsWith("/blog") || pathname.startsWith("/en/blog");
    if (path === "/emergency") {
      return (
        pathname === "/emergency" ||
        pathname === "/en/emergency" ||
        (pathname.startsWith("/emergency") && !pathname.startsWith("/emergency/first-aid")) ||
        (pathname.startsWith("/en/emergency") && !pathname.startsWith("/en/emergency/first-aid"))
      );
    }
    return pathname.startsWith(path) || pathname.startsWith(`/en${path}`);
  };

  return (
    <div className="space-y-5 pb-6">
      {/* 1. Primary Direct Links */}
      <div className="space-y-1">
        <Link
          href={isEn ? "/en" : "/"}
          prefetch={false}
          onClick={onClose}
          className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors ${
            isActive("/")
              ? "bg-primary/10 text-primary font-bold"
              : "text-muted-foreground hover:bg-muted hover:text-foreground"
          }`}
        >
          <Home className="h-4 w-4" />
          <span>{isEn ? "Home" : "হোম"}</span>
        </Link>

        <Link
          href={isEn ? "/en/consultants" : "/consultants"}
          prefetch={false}
          onClick={onClose}
          className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors ${
            isActive("/consultants")
              ? "bg-primary/10 text-primary font-bold"
              : "text-muted-foreground hover:bg-muted hover:text-foreground"
          }`}
        >
          <UserCheck className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
          <span>{isEn ? "Specialist Doctors" : "ডাক্তার ও কনসালট্যান্টস"}</span>
        </Link>

        {/* Doctor Appointment & Serial Booking Desk */}
        <Link
          href={isEn ? "/en/appointment" : "/appointment"}
          prefetch={false}
          onClick={onClose}
          className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors ${
            isActive("/appointment")
              ? "bg-primary/10 text-primary font-bold"
              : "text-muted-foreground hover:bg-muted hover:text-foreground"
          }`}
        >
          <div className="flex items-center gap-3">
            <CalendarCheck className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
            <span>{isEn ? "Book Serial & Appointment" : "সিরিয়াল ও বুকিং"}</span>
          </div>
          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-primary/15 text-primary">
            {isEn ? "3-Step" : "৩-স্টেপ"}
          </span>
        </Link>

        {/* Partner Hospitals (Direct High-Intent Link) */}
        <Link
          href={isEn ? "/en/partner-hospitals" : "/partner-hospitals"}
          prefetch={false}
          onClick={onClose}
          className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors ${
            isActive("/partner-hospitals")
              ? "bg-primary/10 text-primary font-bold"
              : "text-muted-foreground hover:bg-muted hover:text-foreground"
          }`}
        >
          <div className="flex items-center gap-3">
            <Building2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
            <span>{isEn ? "Partner Hospitals" : "হাসপাতাল"}</span>
          </div>
          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
            {isEn ? "10-30% Off" : "১০-৩০% ছাড়"}
          </span>
        </Link>

        {/* Membership Plans (Core Product Offering) */}
        <Link
          href={isEn ? "/en/membership" : "/membership"}
          prefetch={false}
          onClick={onClose}
          className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors ${
            isActive("/membership")
              ? "bg-primary/10 text-primary font-bold"
              : "text-muted-foreground hover:bg-muted hover:text-foreground"
          }`}
        >
          <div className="flex items-center gap-3">
            <CreditCard className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
            <span>{isEn ? "Membership Plans" : "মেম্বারশিপ প্ল্যান"}</span>
          </div>
          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
            {isEn ? "Benefits" : "কার্ড সুবিধা"}
          </span>
        </Link>

        {/* Emergency with attention grabber */}
        <Link
          href={isEn ? "/en/emergency" : "/emergency"}
          prefetch={false}
          onClick={onClose}
          className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-bold transition-colors ${
            isActive("/emergency")
              ? "bg-rose-500/15 text-rose-600 dark:text-rose-400 border border-rose-500/30"
              : "bg-rose-500/5 hover:bg-rose-500/10 text-rose-700 dark:text-rose-300 border border-rose-500/20"
          }`}
        >
          <div className="flex items-center gap-3">
            <div className="relative flex h-7 w-7 rounded-lg bg-rose-500/15 text-rose-600 items-center justify-center shrink-0">
              <Siren className="h-4 w-4" />
            </div>
            <span>{isEn ? "24/7 Emergency (Blood & Ambulance)" : "জরুরি সেবা (রক্ত ও অ্যাম্বুলেন্স)"}</span>
          </div>
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-500" />
          </span>
        </Link>

        <Link
          href={isEn ? "/en/blog" : "/blog"}
          prefetch={false}
          onClick={onClose}
          className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors ${
            isActive("/blog")
              ? "bg-primary/10 text-primary font-bold"
              : "text-muted-foreground hover:bg-muted hover:text-foreground"
          }`}
        >
          <BookOpen className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
          <span>{isEn ? "Healthcare Blog" : "স্বাস্থ্য ব্লগ"}</span>
        </Link>

        <Link
          href={isEn ? "/en/shop" : "/shop"}
          prefetch={false}
          onClick={onClose}
          className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors ${
            isActive("/shop")
              ? "bg-primary/10 text-primary font-bold"
              : "text-muted-foreground hover:bg-muted hover:text-foreground"
          }`}
        >
          <ShoppingBag className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
          <span>{isEn ? "Medical Shop" : "প্রোডাক্ট শপ"}</span>
        </Link>

        {/* Probashi Special Care Desk */}
        <Link
          href={isEn ? "/en/probashi" : "/probashi"}
          prefetch={false}
          onClick={onClose}
          className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors ${
            isActive("/probashi")
              ? "bg-sky-500/15 text-sky-600 dark:text-sky-400 font-bold border border-sky-500/30"
              : "text-muted-foreground hover:bg-sky-500/10 hover:text-sky-600"
          }`}
        >
          <div className="flex items-center gap-3">
            <Globe2 className="h-4 w-4 text-sky-600 dark:text-sky-400" />
            <span>{isEn ? "Probashi Family Care Desk" : "প্রবাসী হেলথ কেয়ার ডেস্ক"}</span>
          </div>
          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-sky-500/15 text-sky-600 dark:text-sky-400">
            {isEn ? "Expat Care" : "স্পেশাল কেয়ার"}
          </span>
        </Link>
      </div>

      {/* 2. Diagnostic & Health Tools */}
      <div className="space-y-1.5">
        <div className="px-3.5 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
          {isEn ? "Diagnostic Tests & Health Tools" : "টেস্ট হাব ও স্বাস্থ্য টুলস"}
        </div>
        <div className="grid grid-cols-1 gap-1">
          <Link
            href={isEn ? "/en/tests" : "/tests"}
            prefetch={false}
            onClick={onClose}
            className={`flex items-center gap-2.5 p-2.5 rounded-xl text-xs font-semibold transition-colors ${
              isActive("/tests")
                ? "bg-primary/10 text-primary font-bold"
                : "hover:bg-muted text-muted-foreground hover:text-foreground"
            }`}
          >
            <div className="h-7 w-7 rounded-lg bg-teal-500/10 text-teal-600 flex items-center justify-center shrink-0">
              <FlaskConical className="h-4 w-4" />
            </div>
            <span>{isEn ? "Diagnostic Test Hub (Prices & Prep)" : "ডায়াগনস্টিক টেস্ট হাব (প্রস্তুতি ও ফি)"}</span>
          </Link>

          <Link
            href={isEn ? "/en/symptoms" : "/symptoms"}
            prefetch={false}
            onClick={onClose}
            className={`flex items-center gap-2.5 p-2.5 rounded-xl text-xs font-semibold transition-colors ${
              isActive("/symptoms")
                ? "bg-primary/10 text-primary font-bold"
                : "hover:bg-muted text-muted-foreground hover:text-foreground"
            }`}
          >
            <div className="h-7 w-7 rounded-lg bg-cyan-500/10 text-cyan-600 flex items-center justify-center shrink-0">
              <Activity className="h-4 w-4" />
            </div>
            <span>{isEn ? "Symptom Checker (Find Specialist)" : "লক্ষণ নির্দেশিকা (লক্ষণ দেখে ডাক্তার)"}</span>
          </Link>

          <Link
            href={isEn ? "/en/medicines" : "/medicines"}
            prefetch={false}
            onClick={onClose}
            className={`flex items-center gap-2.5 p-2.5 rounded-xl text-xs font-semibold transition-colors ${
              isActive("/medicines")
                ? "bg-primary/10 text-primary font-bold"
                : "hover:bg-muted text-muted-foreground hover:text-foreground"
            }`}
          >
            <div className="h-7 w-7 rounded-lg bg-emerald-500/10 text-emerald-600 flex items-center justify-center shrink-0">
              <Pill className="h-4 w-4" />
            </div>
            <span>{isEn ? "Medicine Guide (Dosage & Uses)" : "ওষুধ নির্দেশিকা (ডোজ ও ব্যবহার)"}</span>
          </Link>

          <Link
            href={isEn ? "/en/health-tools" : "/health-tools"}
            prefetch={false}
            onClick={onClose}
            className={`flex items-center gap-2.5 p-2.5 rounded-xl text-xs font-semibold transition-colors ${
              isActive("/health-tools")
                ? "bg-primary/10 text-primary font-bold"
                : "hover:bg-muted text-muted-foreground hover:text-foreground"
            }`}
          >
            <div className="h-7 w-7 rounded-lg bg-blue-500/10 text-blue-600 flex items-center justify-center shrink-0">
              <Calculator className="h-4 w-4" />
            </div>
            <span>{isEn ? "Health Calculators (BMI & Calorie)" : "হেলথ টুলস (বিএমআই ও ক্যালোরি)"}</span>
          </Link>

          <Link
            href={isEn ? "/en/emergency/first-aid" : "/emergency/first-aid"}
            prefetch={false}
            onClick={onClose}
            className={`flex items-center gap-2.5 p-2.5 rounded-xl text-xs font-semibold transition-colors ${
              isActive("/emergency/first-aid")
                ? "bg-rose-500/10 text-rose-600 font-bold"
                : "hover:bg-muted text-muted-foreground hover:text-foreground"
            }`}
          >
            <div className="h-7 w-7 rounded-lg bg-rose-500/10 text-rose-600 flex items-center justify-center shrink-0">
              <HeartPulse className="h-4 w-4" />
            </div>
            <span>{isEn ? "First-Aid Emergency Protocols" : "প্রাথমিক চিকিৎসা ও প্রটোকল"}</span>
          </Link>

          <Link
            href={isEn ? "/en/health-tips" : "/health-tips"}
            prefetch={false}
            onClick={onClose}
            className={`flex items-center gap-2.5 p-2.5 rounded-xl text-xs font-semibold transition-colors ${
              isActive("/health-tips")
                ? "bg-primary/10 text-primary font-bold"
                : "hover:bg-muted text-muted-foreground hover:text-foreground"
            }`}
          >
            <div className="h-7 w-7 rounded-lg bg-amber-500/10 text-amber-600 flex items-center justify-center shrink-0">
              <Sparkles className="h-4 w-4" />
            </div>
            <span>{isEn ? "Doctor Health Tips" : "স্বাস্থ্য টিপস (ডাক্তারের পরামর্শ)"}</span>
          </Link>
        </div>
      </div>

      {/* 4. Partner & Company Links */}
      <div className="space-y-1 pt-2 border-t border-border/60">
        <Link
          href={isEn ? "/en/become-partner" : "/become-partner"}
          prefetch={false}
          onClick={onClose}
          className={`flex items-center gap-2.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors ${
            isActive("/become-partner")
              ? "bg-primary/10 text-primary font-bold"
              : "text-muted-foreground hover:bg-muted hover:text-foreground"
          }`}
        >
          <Handshake className="h-4 w-4 text-blue-600 dark:text-blue-400" />
          <span>{isEn ? "Become a Partner" : "পার্টনার হিসেবে যুক্ত হোন"}</span>
        </Link>

        <Link
          href={isEn ? "/en/about-us" : "/about-us"}
          prefetch={false}
          onClick={onClose}
          className={`flex items-center gap-2.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors ${
            isActive("/about-us")
              ? "bg-primary/10 text-primary font-bold"
              : "text-muted-foreground hover:bg-muted hover:text-foreground"
          }`}
        >
          <Info className="h-4 w-4" />
          <span>{isEn ? "About Health Club" : "আমাদের সম্পর্কে"}</span>
        </Link>

        <Link
          href={isEn ? "/en/contact" : "/contact"}
          prefetch={false}
          onClick={onClose}
          className={`flex items-center gap-2.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors ${
            isActive("/contact")
              ? "bg-primary/10 text-primary font-bold"
              : "text-muted-foreground hover:bg-muted hover:text-foreground"
          }`}
        >
          <PhoneCall className="h-4 w-4" />
          <span>{isEn ? "Contact Support" : "যোগাযোগ"}</span>
        </Link>
      </div>
    </div>
  );
}
