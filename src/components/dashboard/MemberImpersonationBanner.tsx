"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Crown, ArrowLeft, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { authStore } from "@/services/authStore";
import { stopImpersonatingMemberAction } from "@/app/actions/memberImpersonationActions";
import { toast } from "sonner";

interface MemberImpersonationBannerProps {
  adminName?: string;
  memberName?: string;
  memberId?: string;
}

export function MemberImpersonationBanner({
  adminName = "সুপার অ্যাডমিন",
  memberName = "মেম্বার",
  memberId,
}: MemberImpersonationBannerProps) {
  const router = useRouter();
  const [isExiting, setIsExiting] = useState(false);

  const handleExit = async () => {
    setIsExiting(true);
    try {
      const res = await stopImpersonatingMemberAction();
      if (!res.success) {
        toast.error(res.error || "অ্যাডমিন প্যানেলে ফিরে যেতে সমস্যা হয়েছে।");
        setIsExiting(false);
        return;
      }

      const admin = authStore.getImpersonatorAdmin() || res.admin;
      authStore.clearImpersonatorAdmin();
      authStore.clearCurrentUser();
      if (admin) {
        authStore.setCurrentUser(admin);
      }
      toast.success("অ্যাডমিন প্যানেলে সফলভাবে ফিরে এসেছেন");
      router.push("/admin/members");
      router.refresh();
    } catch {
      toast.error("প্রক্রিয়াটি সম্পন্ন করতে সমস্যা হয়েছে। দয়া করে আবার চেষ্টা করুন।");
      setIsExiting(false);
    }
  };

  return (
    <aside
      aria-label="সুপার অ্যাডমিন মেম্বার ড্যাশবোর্ড ইম্পার্সোনেশন নোটিফিকেশন"
      className="sticky top-0 z-50 w-full bg-slate-950 text-white shadow-lg border-b border-indigo-500/40"
    >
      <div className="mx-auto max-w-7xl px-4 py-2.5 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm">
        <div className="flex items-center gap-2.5 min-w-0 flex-wrap">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-indigo-600/30 border border-indigo-400/40 text-amber-300 shadow-inner">
            <Crown className="h-4 w-4" />
          </span>

          <div className="flex items-center gap-2 flex-wrap">
            <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-bold bg-amber-400 text-slate-950 tracking-wide uppercase shadow-xs">
              সুপার অ্যাডমিন মোড
            </span>

            <span className="text-slate-100 font-medium">
              আপনি <strong className="text-amber-300 font-bold underline decoration-amber-400/60 decoration-2 underline-offset-4">“{memberName}”</strong>{" "}
              {memberId && (
                <span className="font-mono text-xs font-semibold bg-white/15 text-white px-1.5 py-0.5 rounded border border-white/20">
                  {memberId}
                </span>
              )}{" "}
              -এর ড্যাশবোর্ড দেখছেন
            </span>

            {adminName && (
              <span className="text-slate-300 text-xs font-normal">
                ({adminName})
              </span>
            )}
          </div>
        </div>

        <Button
          onClick={handleExit}
          disabled={isExiting}
          size="sm"
          className="h-8 px-3.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs shadow-md gap-1.5 cursor-pointer ml-auto transition-colors"
        >
          {isExiting ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin" />
          ) : (
            <ArrowLeft className="h-3.5 w-3.5 stroke-[2.5]" />
          )}
          <span>{isExiting ? "অ্যাডমিনে ফিরছেন..." : "অ্যাডমিন মেম্বার তালিকায় ফিরুন"}</span>
        </Button>
      </div>
    </aside>
  );
}
