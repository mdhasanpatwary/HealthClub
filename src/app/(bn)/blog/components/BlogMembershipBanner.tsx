import { MemberSavingsCardCTA } from "@/components/blog/MemberSavingsCardCTA";
import { ProbashiFamilyBanner } from "@/components/common/ProbashiFamilyBanner";
import { PremiumUpgradeCallout } from "@/components/membership/PremiumUpgradeCallout";

interface BlogMembershipBannerProps {
  sourceSlug?: string;
  sourceTitle?: string;
}

const HIGH_INTENT_SLUG_PATTERNS = [
  "ct-scan",
  "mri",
  "usg",
  "pregnancy-usg",
  "ultrasound",
  "endoscopy",
  "colonoscopy",
  "cardiac",
  "heart",
  "stroke",
  "appendix",
  "cataract",
  "surgery",
  "biopsy",
  "fnac",
  "neurologist",
  "full-body-checkup",
  "dialysis",
  "hormone",
  "thyroid",
];

/**
 * Health Club Member Savings & Probashi Healthcare Concierge Container.
 * Intelligently serves targeted Premium Upgrade Callouts on high-value procedure guides
 * (MRI, CT Scan, Surgeries, Ultrasound) and dual-tier membership CTAs on standard guides.
 */
export function BlogMembershipBanner({ sourceSlug, sourceTitle }: BlogMembershipBannerProps) {
  const isHighIntent = sourceSlug
    ? HIGH_INTENT_SLUG_PATTERNS.some((pattern) => sourceSlug.toLowerCase().includes(pattern))
    : false;

  return (
    <div className="space-y-8">
      {/* High-Intent Procedure Callout for Advanced Diagnostics & Surgeries, or General Dual CTA */}
      {isHighIntent ? (
        <PremiumUpgradeCallout
          context="blog"
          sourceSlug={sourceSlug}
          itemName={sourceTitle}
        />
      ) : (
        <MemberSavingsCardCTA sourceContext={sourceSlug} />
      )}

      {/* Middle East Expatriate (Probashi) Family Healthcare Concierge */}
      <ProbashiFamilyBanner sourceArticle={sourceTitle} />
    </div>
  );
}
