import type { Metadata } from "next";
import { getSessionUser } from "@/lib/session";
import { MemberImpersonationBanner } from "@/components/dashboard/MemberImpersonationBanner";
import { MemberActivityTracker } from "@/components/dashboard/MemberActivityTracker";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = {
  title: "User Dashboard",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getSessionUser();
  const isImpersonating = Boolean(session?.impersonatorAdminId);

  let memberName = "";
  if (isImpersonating && session?.userId) {
    const m = await prisma.member.findUnique({
      where: { id: session.userId },
      select: { name: true },
    });
    memberName = m?.name || "";
  }

  return (
    <>
      <MemberActivityTracker />
      {isImpersonating && (
        <MemberImpersonationBanner
          adminName={session?.impersonatorAdminName || "সুপার অ্যাডমিন"}
          memberName={memberName}
          memberId={session?.userId}
        />
      )}
      {children}
    </>
  );
}
