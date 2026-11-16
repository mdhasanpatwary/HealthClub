"use client";

import Link from "next/link";
import {
  LayoutDashboard, Users, RotateCcw, Receipt, TrendingUp, Stethoscope,
  Building2, Activity, Pill, FileCheck, Siren, BookOpen, Radio,
  Bell, Mail, Smartphone, ShieldCheck, Settings, Globe, ExternalLink,
  Newspaper, ShoppingBag, Star, UploadCloud,
  Wallet,
} from "lucide-react";
import { AdminRole } from "@/services/db";
import { toBanglaNums } from "@/lib/utils";

interface MobileNavAdminLinksProps {
  pathname: string;
  onClose: () => void;
  doctorsCount: number;
  pendingDoctorsCount?: number;
  pendingPartnerRequests: number;
  pendingRenewals: number;
  pendingReviewsCount?: number;
  contactMessagesCount: number;
  adminRole?: AdminRole;
}

export function MobileNavAdminLinks({
  pathname,
  onClose,
  doctorsCount,
  pendingDoctorsCount = 0,
  pendingPartnerRequests,
  pendingRenewals,
  pendingReviewsCount = 0,
  contactMessagesCount,
  adminRole,
}: MobileNavAdminLinksProps) {
  const isActive = (path: string) => {
    if (path === "/admin") return pathname === path;
    return pathname.startsWith(path);
  };

  if (adminRole === "shop_owner") {
    return (
      <div className="space-y-3">
        <div className="px-2 pb-1 text-[11px] font-bold text-muted-foreground uppercase tracking-wider">
          শপ ওনার প্যানেল
        </div>
        <Link
        href="/admin/products" prefetch={false}
          onClick={onClose}
          className={`flex items-center gap-3 p-2.5 rounded-xl text-sm font-semibold transition-colors ${
            isActive("/admin/products")
              ? "bg-primary text-white shadow-sm font-bold"
              : "text-foreground hover:bg-muted"
          }`}
        >
          <ShoppingBag className="h-4 w-4" />
          <span>প্রোডাক্ট শপ</span>
        </Link>
        <Link
        href="/shop" prefetch={false}
          onClick={onClose}
          className="flex items-center justify-between p-2.5 rounded-xl text-sm font-semibold text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
        >
          <div className="flex items-center gap-3">
            <Globe className="h-4 w-4" />
            <span>পাবলিক শপ দেখুন</span>
          </div>
          <ExternalLink className="h-3.5 w-3.5 opacity-60" />
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Dashboard */}
      <Link
        href="/admin" prefetch={false}
        onClick={onClose}
        className={`flex items-center gap-3 p-2.5 rounded-xl text-sm font-semibold transition-colors ${
          isActive("/admin")
            ? "bg-primary text-white shadow-sm font-bold"
            : "text-foreground hover:bg-muted/70"
        }`}
      >
        <LayoutDashboard className="h-4 w-4 shrink-0" />
        <span>ড্যাশবোর্ড</span>
      </Link>

      {/* Category 1: Members & Billing */}
      <div className="space-y-1.5">
        <div className="px-2 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
          সদস্য ও লেনদেন
        </div>
        <div className="space-y-1 pl-1">
          <Link
        href="/admin/members" prefetch={false}
            onClick={onClose}
            className={`flex items-center justify-between p-2 rounded-xl text-xs font-semibold transition-colors ${
              isActive("/admin/members")
                ? "bg-primary/10 text-primary font-bold"
                : "text-foreground hover:bg-muted"
            }`}
          >
            <div className="flex items-center gap-2.5">
              <Users className="h-4 w-4 text-indigo-500 shrink-0" />
              <span>সদস্য তালিকা</span>
            </div>
          </Link>

          <Link
        href="/admin/renewals" prefetch={false}
            onClick={onClose}
            className={`flex items-center justify-between p-2 rounded-xl text-xs font-semibold transition-colors ${
              isActive("/admin/renewals")
                ? "bg-primary/10 text-primary font-bold"
                : "text-foreground hover:bg-muted"
            }`}
          >
            <div className="flex items-center gap-2.5">
              <RotateCcw className="h-4 w-4 text-purple-500 shrink-0" />
              <span>নবায়ন আবেদন</span>
            </div>
            {pendingRenewals > 0 && (
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full font-bold bg-amber-500/20 text-amber-700 dark:text-amber-300 border border-amber-500/30">
                {toBanglaNums(pendingRenewals)} পেন্ডিং
              </span>
            )}
          </Link>

          <Link
        href="/admin/reviews" prefetch={false}
            onClick={onClose}
            className={`flex items-center justify-between p-2 rounded-xl text-xs font-semibold transition-colors ${
              isActive("/admin/reviews")
                ? "bg-primary/10 text-primary font-bold"
                : "text-foreground hover:bg-muted"
            }`}
          >
            <div className="flex items-center gap-2.5">
              <Star className="h-4 w-4 text-amber-500 shrink-0" />
              <span>সদস্য রিভিউ</span>
            </div>
            {pendingReviewsCount > 0 && (
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full font-bold bg-amber-500/20 text-amber-700 dark:text-amber-300 border border-amber-500/30">
                {toBanglaNums(pendingReviewsCount)} পেন্ডিং
              </span>
            )}
          </Link>

          <Link
        href="/admin/transactions" prefetch={false}
            onClick={onClose}
            className={`flex items-center justify-between p-2 rounded-xl text-xs font-semibold transition-colors ${
              isActive("/admin/transactions")
                ? "bg-primary/10 text-primary font-bold"
                : "text-foreground hover:bg-muted"
            }`}
          >
            <div className="flex items-center gap-2.5">
              <Receipt className="h-4 w-4 text-teal-500 shrink-0" />
              <span>লেনদেন লগ</span>
            </div>
          </Link>

          <Link
            href="/admin/hospital-bills" prefetch={false}
            onClick={onClose}
            className={`flex items-center justify-between p-2 rounded-xl text-xs font-semibold transition-colors ${
              isActive("/admin/hospital-bills")
                ? "bg-primary/10 text-primary font-bold"
                : "text-foreground hover:bg-muted"
            }`}
          >
            <div className="flex items-center gap-2.5">
              <Wallet className="h-4 w-4 text-emerald-500 shrink-0" />
              <span>হাসপাতাল বিল কালেকশন</span>
            </div>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full font-bold bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30">
              নতুন
            </span>
          </Link>

          <Link
        href="/admin/analytics" prefetch={false}
            onClick={onClose}
            className={`flex items-center justify-between p-2 rounded-xl text-xs font-semibold transition-colors ${
              isActive("/admin/analytics")
                ? "bg-primary/10 text-primary font-bold"
                : "text-foreground hover:bg-muted"
            }`}
          >
            <div className="flex items-center gap-2.5">
              <TrendingUp className="h-4 w-4 text-emerald-500 shrink-0" />
              <span>আর্থিক ও রাজস্ব অ্যানালিটিক্স</span>
            </div>
          </Link>
        </div>
      </div>

      {/* Category 2: Medical Network */}
      <div className="space-y-1.5">
        <div className="px-2 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
          মেডিকেল নেটওয়ার্ক
        </div>
        <div className="space-y-1 pl-1">
          <Link
        href="/admin/doctors" prefetch={false}
            onClick={onClose}
            className={`flex items-center justify-between p-2 rounded-xl text-xs font-semibold transition-colors ${
              isActive("/admin/doctors")
                ? "bg-primary/10 text-primary font-bold"
                : "text-foreground hover:bg-muted"
            }`}
          >
            <div className="flex items-center gap-2.5">
              <Stethoscope className="h-4 w-4 text-blue-500 shrink-0" />
              <span>ডাক্তার তালিকা</span>
            </div>
            {pendingDoctorsCount > 0 ? (
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full font-bold bg-amber-500/20 text-amber-700 dark:text-amber-300 border border-amber-500/30">
                {toBanglaNums(pendingDoctorsCount)} পেন্ডিং
              </span>
            ) : doctorsCount > 0 ? (
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full font-bold bg-muted text-muted-foreground">
                {toBanglaNums(doctorsCount)}
              </span>
            ) : null}
          </Link>

          <Link
        href="/admin/partners?category=hospital" prefetch={false}
            onClick={onClose}
            className={`flex items-center justify-between p-2 rounded-xl text-xs font-semibold transition-colors ${
              pathname === "/admin/partners" || pathname.startsWith("/admin/partners")
                ? "bg-primary/10 text-primary font-bold"
                : "text-foreground hover:bg-muted"
            }`}
          >
            <div className="flex items-center gap-2.5">
              <Building2 className="h-4 w-4 text-emerald-500 shrink-0" />
              <span>পার্টনার হাসপাতাল</span>
            </div>
          </Link>

          <Link
        href="/admin/partners?category=diagnostic" prefetch={false}
            onClick={onClose}
            className="flex items-center justify-between p-2 rounded-xl text-xs font-semibold transition-colors text-foreground hover:bg-muted"
          >
            <div className="flex items-center gap-2.5">
              <Activity className="h-4 w-4 text-sky-500 shrink-0" />
              <span>ডায়াগনস্টিক সেন্টার</span>
            </div>
          </Link>

          <Link
        href="/admin/partners?category=pharmacy" prefetch={false}
            onClick={onClose}
            className="flex items-center justify-between p-2 rounded-xl text-xs font-semibold transition-colors text-foreground hover:bg-muted"
          >
            <div className="flex items-center gap-2.5">
              <Pill className="h-4 w-4 text-purple-500 shrink-0" />
              <span>ফার্মেসি নেটওয়ার্ক</span>
            </div>
          </Link>

          <Link
        href="/admin/partner-requests" prefetch={false}
            onClick={onClose}
            className={`flex items-center justify-between p-2 rounded-xl text-xs font-semibold transition-colors ${
              isActive("/admin/partner-requests")
                ? "bg-primary/10 text-primary font-bold"
                : "text-foreground hover:bg-muted"
            }`}
          >
            <div className="flex items-center gap-2.5">
              <FileCheck className="h-4 w-4 text-amber-500 shrink-0" />
              <span>অংশীদার আবেদন</span>
            </div>
            {pendingPartnerRequests > 0 && (
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full font-bold bg-amber-500/20 text-amber-700 dark:text-amber-300 border border-amber-500/30">
                {toBanglaNums(pendingPartnerRequests)} পেন্ডিং
              </span>
            )}
          </Link>
        </div>
      </div>

      {/* Category 3: Services & Content */}
      <div className="space-y-1.5">
        <div className="px-2 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
          সেবা ও কন্টেন্ট
        </div>
        <div className="space-y-1 pl-1">
          <Link
        href="/admin/emergency" prefetch={false}
            onClick={onClose}
            className={`flex items-center justify-between p-2 rounded-xl text-xs font-semibold transition-colors ${
              isActive("/admin/emergency")
                ? "bg-primary/10 text-primary font-bold"
                : "text-foreground hover:bg-muted"
            }`}
          >
            <div className="flex items-center gap-2.5">
              <Siren className="h-4 w-4 text-rose-500 shrink-0" />
              <span>জরুরি সেবা</span>
            </div>
          </Link>

          <Link
        href="/admin/health-tips" prefetch={false}
            onClick={onClose}
            className={`flex items-center justify-between p-2 rounded-xl text-xs font-semibold transition-colors ${
              isActive("/admin/health-tips")
                ? "bg-primary/10 text-primary font-bold"
                : "text-foreground hover:bg-muted"
            }`}
          >
            <div className="flex items-center gap-2.5">
              <BookOpen className="h-4 w-4 text-primary shrink-0" />
              <span>স্বাস্থ্য টিপস</span>
            </div>
          </Link>

          <Link
        href="/admin/blogs" prefetch={false}
            onClick={onClose}
            className={`flex items-center justify-between p-2 rounded-xl text-xs font-semibold transition-colors ${
              isActive("/admin/blogs") || isActive("/admin/blog")
                ? "bg-primary/10 text-primary font-bold"
                : "text-foreground hover:bg-muted"
            }`}
          >
            <div className="flex items-center gap-2.5">
              <Newspaper className="h-4 w-4 text-indigo-500 shrink-0" />
              <span>ব্লগ পোস্ট</span>
            </div>
          </Link>

          <Link
        href="/admin/products" prefetch={false}
            onClick={onClose}
            className={`flex items-center justify-between p-2 rounded-xl text-xs font-semibold transition-colors ${
              isActive("/admin/products")
                ? "bg-primary/10 text-primary font-bold"
                : "text-foreground hover:bg-muted"
            }`}
          >
            <div className="flex items-center gap-2.5">
              <ShoppingBag className="h-4 w-4 text-emerald-500 shrink-0" />
              <span>প্রোডাক্ট শপ</span>
            </div>
          </Link>
        </div>
      </div>

      {/* Category 4: System & Support */}
      <div className="space-y-1.5">
        <div className="px-2 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
          সিস্টেম ও সাপোর্ট
        </div>
        <div className="space-y-1 pl-1">
          <Link
        href="/admin/broadcast" prefetch={false}
            onClick={onClose}
            className={`flex items-center justify-between p-2 rounded-xl text-xs font-semibold transition-colors ${
              isActive("/admin/broadcast")
                ? "bg-primary/10 text-primary font-bold"
                : "text-foreground hover:bg-muted"
            }`}
          >
            <div className="flex items-center gap-2.5">
              <Radio className="h-4 w-4 text-primary shrink-0" />
              <span>ব্রডকাস্ট ক্যাম্পেইন</span>
            </div>
          </Link>

          <Link
        href="/admin/notifications" prefetch={false}
            onClick={onClose}
            className={`flex items-center justify-between p-2 rounded-xl text-xs font-semibold transition-colors ${
              isActive("/admin/notifications")
                ? "bg-primary/10 text-primary font-bold"
                : "text-foreground hover:bg-muted"
            }`}
          >
            <div className="flex items-center gap-2.5">
              <Bell className="h-4 w-4 text-amber-500 shrink-0" />
              <span>বিজ্ঞপ্তি ও অ্যালার্ট</span>
            </div>
          </Link>

          <Link
        href="/admin/messages" prefetch={false}
            onClick={onClose}
            className={`flex items-center justify-between p-2 rounded-xl text-xs font-semibold transition-colors ${
              isActive("/admin/messages")
                ? "bg-primary/10 text-primary font-bold"
                : "text-foreground hover:bg-muted"
            }`}
          >
            <div className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 text-rose-500 shrink-0" />
              <span>যোগাযোগের বার্তা</span>
            </div>
            {contactMessagesCount > 0 && (
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full font-bold bg-primary/15 text-primary border border-primary/20">
                {toBanglaNums(contactMessagesCount)}
              </span>
            )}
          </Link>

          <Link
        href="/admin/pwa" prefetch={false}
            onClick={onClose}
            className={`flex items-center justify-between p-2 rounded-xl text-xs font-semibold transition-colors ${
              isActive("/admin/pwa")
                ? "bg-primary/10 text-primary font-bold"
                : "text-foreground hover:bg-muted"
            }`}
          >
            <div className="flex items-center gap-2.5">
              <Smartphone className="h-4 w-4 text-emerald-500 shrink-0" />
              <span>PWA অ্যানালিটিক্স</span>
            </div>
          </Link>

          <Link
            href="/admin/import" prefetch={false}
            onClick={onClose}
            className={`flex items-center justify-between p-2 rounded-xl text-xs font-semibold transition-colors ${
              isActive("/admin/import")
                ? "bg-primary/10 text-primary font-bold"
                : "text-foreground hover:bg-muted"
            }`}
          >
            <div className="flex items-center gap-2.5">
              <UploadCloud className="h-4 w-4 text-blue-500 shrink-0" />
              <span>বাল্ক ডেটা ইম্পোর্ট</span>
            </div>
          </Link>

          <Link
        href="/admin/staff" prefetch={false}
            onClick={onClose}
            className={`flex items-center justify-between p-2 rounded-xl text-xs font-semibold transition-colors ${
              isActive("/admin/staff")
                ? "bg-primary/10 text-primary font-bold"
                : "text-foreground hover:bg-muted"
            }`}
          >
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="h-4 w-4 text-purple-500 shrink-0" />
              <span>এডমিন ও স্টাফ (RBAC)</span>
            </div>
          </Link>

          <Link
        href="/admin/settings" prefetch={false}
            onClick={onClose}
            className={`flex items-center justify-between p-2 rounded-xl text-xs font-semibold transition-colors ${
              isActive("/admin/settings")
                ? "bg-primary/10 text-primary font-bold"
                : "text-foreground hover:bg-muted"
            }`}
          >
            <div className="flex items-center gap-2.5">
              <Settings className="h-4 w-4 text-slate-500 shrink-0" />
              <span>সিস্টেম সেটিংস</span>
            </div>
          </Link>
        </div>
      </div>

      {/* Exit to Public Website */}
      <div className="pt-2 border-t border-border/60">
        <Link
        href="/" prefetch={false}
          onClick={onClose}
          className="flex items-center justify-between p-2.5 rounded-xl bg-muted/60 hover:bg-muted text-foreground text-xs font-semibold transition-colors border border-border"
        >
          <div className="flex items-center gap-2">
            <Globe className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
            <span>পাবলিক ওয়েবসাইট দেখুন</span>
          </div>
          <ExternalLink className="h-3.5 w-3.5 text-muted-foreground" />
        </Link>
      </div>
    </div>
  );
}
