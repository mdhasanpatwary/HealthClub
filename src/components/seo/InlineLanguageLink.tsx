import Link from "next/link";
import { Languages } from "lucide-react";
import { SITE_LOCALE_CONFIG } from "@/lib/siteConfig";

interface InlineLanguageLinkProps {
  href: string;
  targetLocale?: "bn" | "en";
  label?: string;
  className?: string;
}

/**
 * Reusable inline cross-locale pill link rendered inside bilingual-mirrored hubs
 * and article headers so visitors on either language edition can switch in one tap.
 */
export function InlineLanguageLink({
  href,
  targetLocale = "en",
  label,
  className = "",
}: InlineLanguageLinkProps) {
  const defaultLabel =
    targetLocale === "en" ? "Read in English" : "বাংলা সংস্করণ দেখুন";

  return (
    <Link
      href={href}
      prefetch={false}
      hrefLang={SITE_LOCALE_CONFIG[targetLocale].hrefLang}
      className={`inline-flex items-center gap-1.5 rounded-full border border-border/80 bg-card px-3 py-1.5 min-h-[34px] text-xs font-semibold text-foreground hover:border-primary/40 hover:text-primary transition-colors shadow-2xs shrink-0 ${className}`}
    >
      <Languages className="h-3.5 w-3.5 text-primary shrink-0" />
      <span>{label || defaultLabel}</span>
    </Link>
  );
}
