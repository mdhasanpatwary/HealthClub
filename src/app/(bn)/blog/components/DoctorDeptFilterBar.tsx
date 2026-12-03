"use client";

import { useState } from "react";
import { Users } from "lucide-react";

export interface DoctorDeptTab {
  key: string;
  label: string;
}

interface DoctorDeptFilterBarProps {
  containerId: string;
  tabs: DoctorDeptTab[];
}

export function DoctorDeptFilterBar({
  containerId,
  tabs,
}: DoctorDeptFilterBarProps) {
  const [selectedDept, setSelectedDept] = useState<string>("all");

  if (tabs.length <= 1) return null;

  const handleSelect = (deptKey: string) => {
    setSelectedDept(deptKey);
    const container = document.getElementById(containerId);
    if (!container) return;

    const panels = container.querySelectorAll<HTMLElement>("[data-dept-group]");
    panels.forEach((panel) => {
      const panelGroup = panel.getAttribute("data-dept-group");
      panel.hidden = deptKey !== "all" && panelGroup !== deptKey;
    });
  };

  return (
    <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
      <button
        type="button"
        onClick={() => handleSelect("all")}
        className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
          selectedDept === "all"
            ? "bg-primary text-primary-foreground shadow-xs"
            : "bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground"
        }`}
      >
        <Users className="h-3.5 w-3.5" />
        <span>সকল বিশেষজ্ঞ</span>
      </button>

      {tabs.map((tab) => {
        const isSelected = selectedDept === tab.key;
        return (
          <button
            key={tab.key}
            type="button"
            onClick={() => handleSelect(tab.key)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
              isSelected
                ? "bg-primary text-primary-foreground shadow-xs"
                : "bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground"
            }`}
          >
            <span>{tab.label}</span>
          </button>
        );
      })}
    </div>
  );
}
