import { MemberSavingsCardCTA } from "@/components/blog/MemberSavingsCardCTA";
import { ProbashiFamilyBanner } from "@/components/common/ProbashiFamilyBanner";

interface BlogMembershipBannerProps {
  sourceSlug?: string;
  sourceTitle?: string;
}

/**
 * Health Club Member Savings & Probashi Healthcare Concierge Container (TODO-370).
 * Combines high-converting 10-30% member discount CTA with expatriate family healthcare assistance.
 */
export function BlogMembershipBanner({ sourceSlug, sourceTitle }: BlogMembershipBannerProps) {
  return (
    <div className="space-y-8">
      {/* 10-30% Member Savings High-Converting Card */}
      <MemberSavingsCardCTA sourceContext={sourceSlug} />

      {/* Middle East Expatriate (Probashi) Family Healthcare Concierge */}
      <ProbashiFamilyBanner sourceArticle={sourceTitle} />
    </div>
  );
}
