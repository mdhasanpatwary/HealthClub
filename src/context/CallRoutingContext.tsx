"use client";

import React, { createContext, useContext, useMemo } from "react";
import { CallRoutingSettings } from "@/app/actions/systemSettingsActions";
import {
  resolveDialablePhone,
  resolveDisplayPhone,
  resolveCopyPhone,
  isRoutingActive,
  getCopySuccessMessage,
  DEFAULT_OFFICIAL_HOTLINE,
  DEFAULT_OFFICIAL_WHATSAPP,
} from "@/lib/callRouting";

interface CallRoutingContextValue {
  routing: CallRoutingSettings;
  isEnabled: boolean;
  hotline: string;
  whatsapp: string;
  noticeText: string;
  resolveDialable: (originalPhone?: string | null, isEmergency?: boolean) => string;
  resolveDisplay: (originalPhone?: string | null, isEmergency?: boolean) => string;
  resolveCopy: (originalPhone?: string | null, isEmergency?: boolean) => string;
  getCopyMessage: (entityName: string, isEmergency?: boolean) => string;
}

const defaultRouting: CallRoutingSettings = {
  enabled: false,
  hotline: DEFAULT_OFFICIAL_HOTLINE,
  whatsapp: DEFAULT_OFFICIAL_WHATSAPP,
  noticeText: "হেলথ ক্লাব কনসিয়ার্জের মাধ্যমে সিরিয়াল ও সেবা নিশ্চিত করা হবে",
};

const CallRoutingContext = createContext<CallRoutingContextValue>({
  routing: defaultRouting,
  isEnabled: false,
  hotline: DEFAULT_OFFICIAL_HOTLINE,
  whatsapp: DEFAULT_OFFICIAL_WHATSAPP,
  noticeText: defaultRouting.noticeText || "",
  resolveDialable: (originalPhone) => originalPhone || "",
  resolveDisplay: (originalPhone) => originalPhone || "",
  resolveCopy: (originalPhone) => originalPhone || "",
  getCopyMessage: (entityName) => `${entityName}-এর নম্বর কপি করা হয়েছে।`,
});

interface CallRoutingProviderProps {
  children: React.ReactNode;
  initialRouting?: CallRoutingSettings;
}

export function CallRoutingProvider({
  children,
  initialRouting,
}: CallRoutingProviderProps) {
  const routing = useMemo(
    () => initialRouting || defaultRouting,
    [initialRouting]
  );

  const value = useMemo<CallRoutingContextValue>(() => {
    const isEnabled = isRoutingActive(routing);
    const hotline = routing.hotline || DEFAULT_OFFICIAL_HOTLINE;
    const whatsapp = routing.whatsapp || DEFAULT_OFFICIAL_WHATSAPP;
    const noticeText =
      routing.noticeText || "হেলথ ক্লাব কনসিয়ার্জের মাধ্যমে সিরিয়াল ও সেবা নিশ্চিত করা হবে";

    return {
      routing,
      isEnabled,
      hotline,
      whatsapp,
      noticeText,
      resolveDialable: (originalPhone, isEmergency) =>
        resolveDialablePhone({ originalPhone, routing, isEmergency }),
      resolveDisplay: (originalPhone, isEmergency) =>
        resolveDisplayPhone({ originalPhone, routing, isEmergency }),
      resolveCopy: (originalPhone, isEmergency) =>
        resolveCopyPhone({ originalPhone, routing, isEmergency }),
      getCopyMessage: (entityName, isEmergency) =>
        getCopySuccessMessage(entityName, routing, isEmergency),
    };
  }, [routing]);

  return (
    <CallRoutingContext.Provider value={value}>
      {children}
    </CallRoutingContext.Provider>
  );
}

export function useCallRouting(): CallRoutingContextValue {
  return useContext(CallRoutingContext);
}
