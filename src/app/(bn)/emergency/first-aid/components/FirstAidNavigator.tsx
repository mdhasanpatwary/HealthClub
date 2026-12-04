"use client";

import { useState, useMemo, useDeferredValue } from "react";
import {
  FirstAidProtocolItem,
  FIRST_AID_CATEGORIES,
  FirstAidCategoryType,
} from "@/data/firstAidData";
import {
  buildBilingualSearchIndex,
  scoreBilingualSearch,
} from "@/lib/search/bilingualSearchMatcher";
import { FirstAidProtocolCard } from "./FirstAidProtocolCard";
import { Search, X, ShieldAlert, HeartPulse, Flame, Skull, Bandage } from "lucide-react";

interface FirstAidNavigatorProps {
  initialProtocols: FirstAidProtocolItem[];
  locale?: "bn" | "en";
}

export function FirstAidNavigator({ initialProtocols, locale = "bn" }: FirstAidNavigatorProps) {
  const isEn = locale === "en";
  const [selectedCategory, setSelectedCategory] = useState<FirstAidCategoryType>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const deferredSearchQuery = useDeferredValue(searchQuery);

  const indexedProtocols = useMemo(
    () =>
      initialProtocols.map((p) => ({
        protocol: p,
        searchIndex: buildBilingualSearchIndex({
          primary: [p.titleBn, p.titleEn, p.voiceSearchQueryBn],
          aliases: [p.slug.replace(/-/g, " "), ...(p.searchAliases || [])],
          secondary: [p.blufAnswerBn, p.blufAnswerEn || ""],
        }),
      })),
    [initialProtocols]
  );

  const filteredProtocols = useMemo(() => {
    const q = deferredSearchQuery.trim();
    const matched: Array<{ protocol: FirstAidProtocolItem; score: number }> = [];

    for (const { protocol, searchIndex } of indexedProtocols) {
      if (selectedCategory !== "all" && protocol.category !== selectedCategory) {
        continue;
      }
      if (!q) {
        matched.push({ protocol, score: 1 });
        continue;
      }

      const score = scoreBilingualSearch(searchIndex, q);
      if (score > 0) {
        matched.push({ protocol, score });
      }
    }

    if (q) {
      matched.sort((a, b) => b.score - a.score);
    }

    return matched.map((entry) => entry.protocol);
  }, [indexedProtocols, selectedCategory, deferredSearchQuery]);

  // Map icon name to Lucide Icon
  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case "Skull":
        return <Skull className="h-4 w-4" />;
      case "Flame":
        return <Flame className="h-4 w-4" />;
      case "HeartPulse":
        return <HeartPulse className="h-4 w-4" />;
      case "Bandage":
        return <Bandage className="h-4 w-4" />;
      default:
        return <ShieldAlert className="h-4 w-4" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Search & Filter Control Bar */}
      <div className="rounded-2xl border border-border/70 bg-card p-4 sm:p-5 shadow-xs space-y-4">
        {/* Search Input */}
        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={
              isEn
                ? "Search emergencies or injuries (e.g. snakebite, burn, poisoning, CPR, dog bite)..."
                : "জরুরি দুর্ঘটনা বা আঘাত খুঁজুন (যেমন: সাপে কাটা, পোড়া, বিষক্রিয়া, সিপিআর, কুকুরে কামড়)..."
            }
            className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-border bg-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-hidden focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
            aria-label={isEn ? "Search emergency first-aid protocols" : "জরুরি ফার্স্ট এইড প্রটোকল খুঁজুন"}
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground p-0.5 rounded-md"
              aria-label={isEn ? "Clear search" : "অনুসন্ধান মুছুন"}
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap items-center gap-2">
          {FIRST_AID_CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  isSelected
                    ? "bg-primary text-primary-foreground shadow-xs ring-1 ring-primary/20 scale-[1.02]"
                    : "bg-muted/80 text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                {getCategoryIcon(cat.iconName)}
                <span>{isEn ? cat.labelEn : cat.labelBn}</span>
              </button>
            );
          })}
        </div>

        {/* Results Counter */}
        <div className="text-xs text-muted-foreground flex items-center justify-between pt-1 border-t border-border/50">
          <span>
            {filteredProtocols.length === 0 ? (
              <span className="text-rose-600 font-semibold">
                {isEn ? "No results found" : "কোনো ফলাফল পাওয়া যায়নি"}
              </span>
            ) : (
              <span>
                {isEn
                  ? `Showing ${filteredProtocols.length} emergency protocols`
                  : `মোট ${filteredProtocols.length}টি জরুরি প্রটোকল প্রদর্শিত হচ্ছে`}
              </span>
            )}
          </span>
          {searchQuery && (
            <span className="text-xs text-primary font-medium">
              {isEn ? `Results for "${searchQuery}"` : `“${searchQuery}” এর ফলাফল`}
            </span>
          )}
        </div>
      </div>

      {/* Protocol Cards List */}
      <div id="protocol-quick-answers" className="space-y-6">
        {filteredProtocols.map((protocol) => (
          <FirstAidProtocolCard key={protocol.id} protocol={protocol} locale={locale} />
        ))}

        {filteredProtocols.length === 0 && (
          <div className="text-center py-12 px-4 rounded-3xl border border-dashed border-border/80 bg-muted/20 space-y-3">
            <ShieldAlert className="h-8 w-8 mx-auto text-muted-foreground/60" />
            <h3 className="text-base font-bold text-foreground">
              {isEn
                ? "No emergency protocol matched your search"
                : "আপনার অনুসন্ধানের সাথে কোনো জরুরি প্রটোকল মিলছে না"}
            </h3>
            <p className="text-xs text-muted-foreground max-w-md mx-auto">
              {isEn
                ? "Try another keyword or call the emergency hotlines directly."
                : "সঠিক শব্দ দিয়ে অনুসন্ধান করুন অথবা নিচের সরাসরি জরুরি হটলাইনে কল দিন।"}
            </p>
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("all");
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary text-primary-foreground text-xs font-bold shadow-xs hover:bg-primary/90 transition-all"
            >
              {isEn ? "Show All Protocols" : "সব প্রটোকল দেখুন"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
