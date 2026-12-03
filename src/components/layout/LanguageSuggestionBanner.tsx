"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Languages, ArrowRight, X } from "lucide-react";
import { resolveLocaleSwitchPaths } from "@/lib/seo/openGraphHelper";
import { trackEvent } from "@/lib/analytics";
import {
  PREFERRED_LOCALE_STORAGE_KEY,
  EN_SUGGESTION_DISMISSED_KEY,
  persistPreferredLocale,
} from "@/components/layout/LanguageSwitcher";

/**
 * Non-intrusive, consent-friendly English edition suggestion banner shown only on
 * Bengali `(bn)` routes that have an exact `/en/*` counterpart when the visitor
 * previously selected English (`hc_preferred_locale === "en"`) or uses an English
 * browser locale. Never auto-redirects, preserving search crawler behavior and user choice.
 */
export function LanguageSuggestionBanner() {
  const pathname = usePathname();
  const { enHref, hasExactCounterpart } = resolveLocaleSwitchPaths(pathname);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (!hasExactCounterpart || pathname?.startsWith("/en")) {
      return;
    }

    let timer: ReturnType<typeof setTimeout> | null = null;

    try {
      const dismissed = window.localStorage.getItem(EN_SUGGESTION_DISMISSED_KEY) === "1";
      if (dismissed) return;

      const savedLocale = window.localStorage.getItem(PREFERRED_LOCALE_STORAGE_KEY);
      if (savedLocale === "bn") return;

      const browserLang =
        (Array.isArray(window.navigator.languages) && window.navigator.languages[0]) ||
        window.navigator.language ||
        "";
      const isEnglishBrowser = /^en\b/i.test(browserLang);

      if (savedLocale === "en" || (!savedLocale && isEnglishBrowser)) {
        timer = setTimeout(() => {
          setIsVisible(true);
        }, 800);
      }
    } catch {
      // Ignore storage/navigator access errors
    }

    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [hasExactCounterpart, pathname]);

  if (!isVisible || !hasExactCounterpart) {
    return null;
  }

  const handleDismiss = () => {
    setIsVisible(false);
    try {
      window.localStorage.setItem(EN_SUGGESTION_DISMISSED_KEY, "1");
    } catch {
      // Ignore storage errors
    }
    trackEvent("cta_click", {
      cta_name: "lang_suggestion_dismiss",
      cta_location: "floating_banner",
      destination_url: pathname || "/",
    });
  };

  const handleSwitchToEnglish = () => {
    persistPreferredLocale("en");
    setIsVisible(false);
    trackEvent("cta_click", {
      cta_name: "lang_suggestion_accept",
      cta_location: "floating_banner",
      destination_url: enHref,
    });
  };

  return (
    <aside
      lang="en"
      role="region"
      aria-label="English edition suggestion"
      className="fixed bottom-20 md:bottom-5 left-4 right-4 sm:left-auto sm:right-6 sm:max-w-sm z-40 animate-in fade-in slide-in-from-bottom-4 duration-300"
    >
      <div className="relative bg-card/95 backdrop-blur-md border border-border/80 shadow-xl rounded-2xl p-3.5 pr-9 text-foreground flex items-start gap-3">
        <div className="h-8 w-8 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0 mt-0.5">
          <Languages className="h-4 w-4" />
        </div>
        <div className="space-y-2 flex-1 min-w-0">
          <p className="text-xs font-medium text-foreground leading-snug">
            Prefer English? View the English edition of this page.
          </p>
          <div className="flex items-center gap-2">
            <Link
              href={enHref}
              prefetch={false}
              hrefLang="en-BD"
              onClick={handleSwitchToEnglish}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 text-[11px] font-bold transition-colors shadow-2xs"
            >
              <span>View English Edition</span>
              <ArrowRight className="h-3 w-3" />
            </Link>
            <button
              type="button"
              onClick={handleDismiss}
              className="text-[11px] font-medium text-muted-foreground hover:text-foreground px-1.5 py-1 transition-colors"
            >
              Stay in Bangla
            </button>
          </div>
        </div>
        <button
          type="button"
          onClick={handleDismiss}
          aria-label="Dismiss English edition suggestion"
          className="absolute top-2.5 right-2.5 p-1 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    </aside>
  );
}
