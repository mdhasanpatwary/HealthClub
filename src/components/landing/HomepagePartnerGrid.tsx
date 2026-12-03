import type { Partner } from "@/services/db";
import PartnerCard from "@/components/ui/PartnerCard";

interface HomepagePartnerGridProps {
  partners: Partner[];
  locale?: "bn" | "en";
}

/**
 * Server-rendered partner preview grid for the landing page.
 * Renders verified contracted partners with zero client-side JavaScript overhead.
 */
export function HomepagePartnerGrid({ partners, locale = "bn" }: HomepagePartnerGridProps) {
  if (!partners || partners.length === 0) {
    return null;
  }

  const displayedPartners = partners.slice(0, 6);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-6">
      {displayedPartners.map((partner, index) => (
        <PartnerCard
          key={partner.id}
          partner={partner}
          locale={locale}
          className={index >= 3 ? "hidden sm:flex" : undefined}
        />
      ))}
    </div>
  );
}
