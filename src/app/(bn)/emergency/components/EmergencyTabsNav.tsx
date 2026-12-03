"use client";

import Link from "next/link";
import { Heart, Truck, PhoneForwarded, LayoutGrid, HeartPulse } from "lucide-react";

export type EmergencyTabKey = "overview" | "donors" | "ambulances" | "hotlines" | "first-aid";

interface EmergencyTabsNavProps {
  activeTab: EmergencyTabKey;
  locale?: "bn" | "en";
}

export function EmergencyTabsNav({ activeTab, locale = "bn" }: EmergencyTabsNavProps) {
  const isEn = locale === "en";
  const prefix = isEn ? "/en" : "";

  const tabs = [
    {
      id: "overview" as const,
      label: isEn ? "All Emergency" : "সব জরুরি সেবা",
      href: `${prefix}/emergency`,
      icon: LayoutGrid,
      activeColor: "text-foreground bg-background shadow-xs ring-1 ring-border/50",
      iconColor: "text-primary",
    },
    {
      id: "donors" as const,
      label: isEn ? "Blood Donors" : "রক্তদাতা ডিরেক্টরি",
      href: `${prefix}/emergency/blood-donors`,
      icon: Heart,
      activeColor: "text-rose-600 dark:text-rose-400 bg-background shadow-xs ring-1 ring-rose-500/20",
      iconColor: "text-rose-600 fill-rose-500/20",
    },
    {
      id: "ambulances" as const,
      label: isEn ? "24/7 Ambulances" : "২৪/৭ অ্যাম্বুলেন্স",
      href: `${prefix}/emergency/ambulances`,
      icon: Truck,
      activeColor: "text-primary bg-background shadow-xs ring-1 ring-primary/20",
      iconColor: "text-primary",
    },
    {
      id: "hotlines" as const,
      label: isEn ? "Hotlines" : "জরুরি হটলাইন",
      href: `${prefix}/emergency/hotlines`,
      icon: PhoneForwarded,
      activeColor: "text-amber-600 dark:text-amber-400 bg-background shadow-xs ring-1 ring-amber-500/20",
      iconColor: "text-amber-600",
    },
    {
      id: "first-aid" as const,
      label: isEn ? "First Aid" : "প্রাথমিক চিকিৎসা",
      href: `${prefix}/emergency/first-aid`,
      icon: HeartPulse,
      activeColor: "text-emerald-600 dark:text-emerald-400 bg-background shadow-xs ring-1 ring-emerald-500/20",
      iconColor: "text-emerald-600",
    },
  ];

  return (
    <nav aria-label={isEn ? "Emergency service navigation tabs" : "জরুরি সেবা নেভিগেশন ট্যাব"} className="w-full">
      <div className="grid w-full grid-cols-2 sm:grid-cols-5 gap-1.5 p-1.5 bg-muted/80 backdrop-blur-xs rounded-2xl border border-border/60">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          const Icon = tab.icon;
          return (
            <Link
              key={tab.id}
              href={tab.href}
              prefetch={false}
              aria-current={isActive ? "page" : undefined}
              className={`flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold transition-all text-center ${
                isActive
                  ? tab.activeColor
                  : "text-muted-foreground hover:text-foreground hover:bg-background/50"
              }`}
            >
              <Icon className={`h-4 w-4 shrink-0 ${isActive ? tab.iconColor : "text-muted-foreground"}`} />
              <span className="truncate">{tab.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
