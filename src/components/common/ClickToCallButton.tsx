"use client";

import React from "react";
import { Phone } from "lucide-react";
import { trackCallClick } from "@/lib/callTracking";
import { CallEntityType, CallPhoneType } from "@/lib/validations/callTracking";

export interface ClickToCallButtonProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  entityType: CallEntityType;
  entityId?: string | null;
  entityName: string;
  entitySlug?: string | null;
  phoneNumber: string;
  phoneType?: CallPhoneType;
  sourceComponent?: string;
  icon?: React.ReactNode;
  label?: string;
  children?: React.ReactNode;
}

/**
 * Universal Click-to-Call Link Component.
 * Wraps an `<a>` with a tel: protocol and attaches asynchronous, non-blocking
 * call tracking to /api/track/call without interrupting or stalling the native dialer.
 */
export function ClickToCallButton({
  entityType,
  entityId,
  entityName,
  entitySlug,
  phoneNumber,
  phoneType = "serial",
  sourceComponent,
  icon,
  label,
  children,
  className,
  ...rest
}: ClickToCallButtonProps) {
  const cleanPhone = phoneNumber.replace(/[^0-9]/g, "");

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    trackCallClick({
      entityType,
      entityId: entityId || null,
      entityName,
      entitySlug: entitySlug || null,
      phoneNumber,
      phoneType,
      sourceComponent: sourceComponent || "ClickToCallButton",
    });

    if (rest.onClick) {
      rest.onClick(e);
    }
  };

  return (
    <a
      href={`tel:${cleanPhone}`}
      onClick={handleClick}
      className={className}
      {...rest}
    >
      {children ? (
        children
      ) : (
        <>
          {icon ?? <Phone className="h-3.5 w-3.5" aria-hidden="true" />}
          {label && <span>{label}</span>}
        </>
      )}
    </a>
  );
}
