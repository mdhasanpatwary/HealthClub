"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Languages } from "lucide-react";
import { resolveLocaleSwitchPaths } from "@/lib/seo/openGraphHelper";
import { trackEvent } from "@/lib/analytics";
import type { SiteLocale } from "@/lib/seo/rootLayoutConfig";
import { SITE_LOCALE_CONFIG } from "@/lib/siteConfig";

export const PREFERRED_LOCALE_STORAGE_KEY = "hc_preferred_locale";
export const EN_SUGGESTION_DISMISSED_KEY = "hc_en_suggestion_dismissed";

export function persistPreferredLocale(targetLocale: SiteLocale) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(PREFERRED_LOCALE_STORAGE_KEY, targetLocale);
    if (targetLocale === "en") {
      window.localStorage.removeItem(EN_SUGGESTION_DISMISSED_KEY);
    }
  } catch {
    // Ignore storage errors in private browsing or restricted environments
  }
}

interface LanguageSwitcherProps {
  locale: SiteLocale;
  variant?: "compact" | "drawer";
  onNavigate?: () => void;
}

export function LanguageSwitcher({
  locale,
  variant = "compact",
  onNavigate,
}: LanguageSwitcherProps) {
  const pathname = usePathname();
  const { bnHref, enHref } = resolveLocaleSwitchPaths(pathname);
  const isEn = locale === "en";

  const handleTrack = (targetLocale: SiteLocale, href: string) => {
    persistPreferredLocale(targetLocale);
    trackEvent("cta_click", {
      cta_name: `lang_switch_${targetLocale}`,
      cta_location: variant === "drawer" ? "mobile_drawer" : "header",
      destination_url: href,
    });
    onNavigate?.();
  };

  if (variant === "drawer") {
    return (
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-semibold text-muted-foreground flex items-center gap-1.5">
          <Languages className="h-4 w-4 text-primary" />
          <span>{isEn ? "Language (ভাষা)" : "ভাষা (Language)"}</span>
        </span>
        <div
          role="group"
          aria-label={isEn ? "Select language" : "ভাষা নির্বাচন করুন"}
          className="inline-flex items-center p-0.5 rounded-lg bg-muted border border-border/70"
        >
          <Link
            href={bnHref}
            prefetch={false}
            hrefLang={SITE_LOCALE_CONFIG.bn.hrefLang}
            onClick={() => handleTrack("bn", bnHref)}
            aria-current={!isEn ? "page" : undefined}
            className={`px-2.5 py-1 rounded-md text-xs font-bold transition-colors ${
              !isEn
                ? "bg-primary text-primary-foreground shadow-2xs"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            BN
          </Link>
          <Link
            href={enHref}
            prefetch={false}
            hrefLang={SITE_LOCALE_CONFIG.en.hrefLang}
            onClick={() => handleTrack("en", enHref)}
            aria-current={isEn ? "page" : undefined}
            className={`px-2.5 py-1 rounded-md text-xs font-bold transition-colors ${
              isEn
                ? "bg-primary text-primary-foreground shadow-2xs"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            EN
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div
      role="group"
      aria-label={isEn ? "Switch language between Bangla and English" : "বাংলা ও ইংরেজি ভাষা পরিবর্তন"}
      className="inline-flex items-center p-0.5 rounded-lg bg-background/70 dark:bg-background/50 border border-border/70 text-[11px] font-bold"
    >
      <Link
        href={bnHref}
        prefetch={false}
        hrefLang={SITE_LOCALE_CONFIG.bn.hrefLang}
        onClick={() => handleTrack("bn", bnHref)}
        title="বাংলা সংস্করণ (Bangla)"
        aria-current={!isEn ? "page" : undefined}
        className={`inline-flex items-center justify-center min-h-[32px] min-w-[34px] min-[992px]:min-h-[26px] min-[992px]:min-w-[28px] px-2.5 min-[992px]:px-2 py-1 rounded-md transition-colors leading-none ${
          !isEn
            ? "bg-primary text-primary-foreground shadow-2xs"
            : "text-muted-foreground hover:text-foreground"
        }`}
      >
        BN
      </Link>
      <Link
        href={enHref}
        prefetch={false}
        hrefLang={SITE_LOCALE_CONFIG.en.hrefLang}
        onClick={() => handleTrack("en", enHref)}
        title="English Edition"
        aria-current={isEn ? "page" : undefined}
        className={`inline-flex items-center justify-center min-h-[32px] min-w-[34px] min-[992px]:min-h-[26px] min-[992px]:min-w-[28px] px-2.5 min-[992px]:px-2 py-1 rounded-md transition-colors leading-none ${
          isEn
            ? "bg-primary text-primary-foreground shadow-2xs"
            : "text-muted-foreground hover:text-foreground"
        }`}
      >
        EN
      </Link>
    </div>
  );
}
