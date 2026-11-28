"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { LogOut, LayoutDashboard, ArrowLeft } from "lucide-react";
import { Partner } from "@/services/db";
import { authStore } from "@/services/authStore";
import { stopImpersonatingPartnerAction } from "@/app/actions/partnerActions";
import { toast } from "sonner";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface PartnerDropdownProps {
  partner: Partner;
}

const subscribeAuth = (callback: () => void) => {
  if (typeof window === "undefined") return () => {};
  window.addEventListener("auth-change", callback);
  return () => window.removeEventListener("auth-change", callback);
};

export default function PartnerDropdown({ partner }: PartnerDropdownProps) {
  const router = useRouter();
  const isImpersonating = useSyncExternalStore(
    subscribeAuth,
    () => Boolean(authStore.getImpersonatorAdmin()),
    () => false
  );

  const handleReturnToAdmin = async () => {
    try {
      const res = await stopImpersonatingPartnerAction();
      const admin = authStore.getImpersonatorAdmin() || res.admin;
      authStore.clearImpersonatorAdmin();
      authStore.clearCurrentPartner();
      if (admin) {
        authStore.setCurrentUser(admin);
      }
      toast.success("অ্যাডমিন প্যানেলে সফলভাবে ফিরে এসেছেন");
      router.push("/admin/partners");
      router.refresh();
    } catch {
      toast.error("অ্যাডমিন প্যানেলে ফিরে যেতে সমস্যা হয়েছে।");
    }
  };

  const handleLogout = async () => {
    if (isImpersonating) {
      await handleReturnToAdmin();
      return;
    }
    await authStore.logoutPartner();
    router.push("/");
  };

  const avatarText = partner.name ? partner.name.charAt(0).toUpperCase() : "P";

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label="পার্টনার অ্যাকাউন্ট মেনু"
        className="flex items-center gap-2 rounded-full outline-hidden cursor-pointer focus-visible:ring-2 focus-visible:ring-primary/20 shrink-0 select-none"
      >
        {partner.imageUrl ? (
          <Image
            src={partner.imageUrl}
            alt={partner.name}
            width={36}
            height={36}
            sizes="36px"
            unoptimized={Boolean(partner.imageUrl.startsWith("data:"))}
            className="h-9 w-9 rounded-full object-cover object-left-top border border-border shrink-0 shadow-xs"
          />
        ) : (
          <div className="h-9 w-9 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-500 flex items-center justify-center font-bold text-sm uppercase shrink-0 border border-emerald-500/20">
            {avatarText}
          </div>
        )}
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56 mt-1.5 bg-background border border-border p-1 shadow-md">
        <div className="font-normal px-2.5 py-1.5 flex flex-col gap-0.5 select-none">
          <div className="text-sm font-semibold text-foreground truncate">{partner.name}</div>
          <div className="text-xs text-muted-foreground truncate">{partner.email || partner.phone}</div>
        </div>
        <DropdownMenuSeparator />

        {isImpersonating && (
          <>
            <DropdownMenuItem
              onClick={handleReturnToAdmin}
              className="flex w-full items-center gap-2 px-2 py-1.5 text-sm cursor-pointer rounded-md bg-amber-500/10 text-amber-700 dark:text-amber-400 font-semibold hover:bg-amber-500/20 transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>অ্যাডমিন প্যানেলে ফিরুন</span>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
          </>
        )}

        <DropdownMenuItem
          render={<Link prefetch={false} href="/partner/dashboard" />}
          className="flex w-full items-center gap-2 px-2 py-1.5 text-sm cursor-pointer rounded-md hover:bg-muted text-foreground transition-colors"
        >
          <LayoutDashboard className="h-4 w-4 text-primary" />
          <span>ড্যাশবোর্ড</span>
        </DropdownMenuItem>

        <DropdownMenuSeparator />

        <DropdownMenuItem
          onClick={handleLogout}
          variant={isImpersonating ? "default" : "destructive"}
          className="flex w-full items-center gap-2 px-2 py-1.5 text-sm cursor-pointer rounded-md transition-colors"
        >
          {isImpersonating ? (
            <>
              <ArrowLeft className="h-4 w-4" />
              <span>অ্যাডমিনে ফিরুন</span>
            </>
          ) : (
            <>
              <LogOut className="h-4 w-4" />
              <span>লগআউট</span>
            </>
          )}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
