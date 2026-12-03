"use client";

import { useEffect, useRef } from "react";
import { trackEvent } from "@/lib/analytics";

export type DirectoryTelemetryType =
  | "doctor"
  | "test"
  | "medicine"
  | "symptom"
  | "blog"
  | "partner"
  | "first_aid";

export type QueryLanguageSegment = "Bangla" | "English" | "Banglish" | "Mixed";

const BANGLISH_TOKENS = new Set([
  "jor",
  "jwor",
  "betha",
  "byatha",
  "buke",
  "pet",
  "pete",
  "matha",
  "mathay",
  "prosrab",
  "jwala",
  "chul",
  "pora",
  "koto",
  "hole",
  "kivabe",
  "kibhabe",
  "kothay",
  "daktar",
  "chikitsha",
  "osudh",
  "oushodh",
  "porikkha",
  "khoroch",
  "shash",
  "shashkoshto",
  "kashi",
  "thanda",
  "chokh",
  "komor",
  "khichuni",
  "bomi",
  "paykhana",
  "koshtho",
  "rog",
  "taka",
  "probashi",
  "gorbhoboti",
  "shishu",
  "amasha",
  "gashtrik",
]);

/**
 * Classifies a search query into Bangla, English, Banglish (Romanized Bangla), or Mixed.
 */
export function classifySearchQueryLanguage(rawQuery: string): QueryLanguageSegment {
  const q = rawQuery.trim();
  const hasBengali = /[\u0980-\u09FF]/.test(q);
  const hasLatin = /[A-Za-z]/.test(q);

  if (hasBengali && hasLatin) return "Mixed";
  if (hasBengali) return "Bangla";

  const tokens = q.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
  if (tokens.some((t) => BANGLISH_TOKENS.has(t))) {
    return "Banglish";
  }
  return "English";
}

interface UseDirectorySearchTelemetryOptions {
  directory: DirectoryTelemetryType;
  locale: "bn" | "en";
  query: string;
  resultCount: number;
  enabled?: boolean;
  debounceMs?: number;
}

/**
 * Non-blocking, debounced client-side search telemetry hook.
 * Dispatches `directory_search` and (when resultCount === 0) `search_zero_results`
 * without incurring any server function or Active CPU overhead.
 */
export function useDirectorySearchTelemetry({
  directory,
  locale,
  query,
  resultCount,
  enabled = true,
  debounceMs = 700,
}: UseDirectorySearchTelemetryOptions) {
  const lastTrackedRef = useRef<string>("");

  useEffect(() => {
    if (!enabled) return;
    const trimmed = query.trim();
    if (trimmed.length < 2) return;

    const timer = setTimeout(() => {
      const signature = `${directory}:${locale}:${trimmed.toLowerCase()}:${resultCount}`;
      if (lastTrackedRef.current === signature) return;
      lastTrackedRef.current = signature;

      const queryLanguage = classifySearchQueryLanguage(trimmed);
      trackEvent("directory_search", {
        directory,
        locale,
        query: trimmed,
        query_language: queryLanguage,
        result_count: resultCount,
      });

      if (resultCount === 0) {
        trackEvent("search_zero_results", {
          directory,
          locale,
          query: trimmed,
          query_language: queryLanguage,
        });
      }
    }, debounceMs);

    return () => clearTimeout(timer);
  }, [directory, locale, query, resultCount, enabled, debounceMs]);
}
