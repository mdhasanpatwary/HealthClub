"use client";

import Link from "next/link";
import Image from "next/image";
import { useRouter, usePathname } from "next/navigation";
import { LogOut, LayoutDashboard, Settings, ShoppingBag } from "lucide-react";
import { Member } from "@/services/db";
import { authStore } from "@/services/authStore";
import { isAdminUser, canAccessAdminRoute } from "@/lib/permissions";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface UserDropdownProps {
  user: Member;
}

export default function UserDropdown({ user }: UserDropdownProps) {
  const router = useRouter();
  const pathname = usePathname();

  const handleLogout = () => {
    authStore.logout();
    router.push("/");
  };

  const handleDashboardClick = () => {
    if (pathname === "/dashboard" && typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("switch-dashboard-tab", { detail: "history" }));
      router.replace("/dashboard");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleProfileClick = () => {
    if (pathname === "/dashboard" && typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("switch-dashboard-tab", { detail: "profile" }));
      router.replace("/dashboard?tab=profile");
    }
  };

  const isAdmin = isAdminUser(user);
  const avatarText = user.name ? user.name.charAt(0).toUpperCase() : "U";

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label="User account menu"
        className="flex items-center gap-2 rounded-full outline-hidden cursor-pointer focus-visible:ring-2 focus-visible:ring-primary/20 shrink-0 select-none"
      >
        {user.profilePictureUrl ? (
          <Image
            src={user.profilePictureUrl}
            alt={user.name}
            width={36}
            height={36}
            sizes="36px"
            unoptimized={Boolean(user.profilePictureUrl.startsWith("data:"))}
            className="h-9 w-9 rounded-full object-cover object-left-top border border-border shrink-0 shadow-xs"
          />
        ) : (
          <div className="h-9 w-9 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-sm uppercase shrink-0 border border-primary/20">
            {avatarText}
          </div>
        )}
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56 mt-1.5 bg-background border border-border p-1 shadow-md">
        <div className="font-normal px-2.5 py-1.5 flex flex-col gap-0.5 select-none">
          <div className="text-sm font-semibold text-foreground truncate">{user.name}</div>
          <div className="text-xs text-muted-foreground truncate">{user.email || user.phone}</div>
        </div>
        <DropdownMenuSeparator />

        {isAdmin ? (
          <>
            {user.adminRole === "shop_owner" ? (
              <DropdownMenuItem
                render={<Link prefetch={false} href="/admin/products" />}
                className="flex w-full items-center gap-2 px-2 py-1.5 text-sm cursor-pointer rounded-md hover:bg-muted text-foreground transition-colors"
              >
                <ShoppingBag className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                <span>প্রোডাক্ট শপ</span>
              </DropdownMenuItem>
            ) : (
              <DropdownMenuItem
                render={<Link prefetch={false} href="/admin" />}
                className="flex w-full items-center gap-2 px-2 py-1.5 text-sm cursor-pointer rounded-md hover:bg-muted text-foreground transition-colors"
              >
                <LayoutDashboard className="h-4 w-4 text-primary" />
                <span>অ্যাডমিন প্যানেল</span>
              </DropdownMenuItem>
            )}
            {canAccessAdminRoute(user.adminRole || "super_admin", "/admin/settings") && (
              <DropdownMenuItem
                render={<Link prefetch={false} href="/admin/settings" />}
                className="flex w-full items-center gap-2 px-2 py-1.5 text-sm cursor-pointer rounded-md hover:bg-muted text-foreground transition-colors"
              >
                <Settings className="h-4 w-4 text-primary" />
                <span>সেটিংস</span>
              </DropdownMenuItem>
            )}
          </>
        ) : (
          <>
            <DropdownMenuItem
              render={<Link prefetch={false} href="/dashboard" />}
              onClick={handleDashboardClick}
              className="flex w-full items-center gap-2 px-2 py-1.5 text-sm cursor-pointer rounded-md hover:bg-muted text-foreground transition-colors"
            >
              <LayoutDashboard className="h-4 w-4 text-primary" />
              <span>ড্যাশবোর্ড</span>
            </DropdownMenuItem>
            <DropdownMenuItem
              render={<Link prefetch={false} href="/dashboard?tab=profile" />}
              onClick={handleProfileClick}
              className="flex w-full items-center gap-2 px-2 py-1.5 text-sm cursor-pointer rounded-md hover:bg-muted text-foreground transition-colors"
            >
              <Settings className="h-4 w-4 text-primary" />
              <span>প্রোফাইল সেটিংস</span>
            </DropdownMenuItem>
          </>
        )}

        <DropdownMenuSeparator />

        <DropdownMenuItem
          onClick={handleLogout}
          variant="destructive"
          className="flex w-full items-center gap-2 px-2 py-1.5 text-sm cursor-pointer rounded-md transition-colors"
        >
          <LogOut className="h-4 w-4" />
          <span>লগআউট</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
