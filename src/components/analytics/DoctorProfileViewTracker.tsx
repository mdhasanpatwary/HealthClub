"use client";

import { useEffect, useRef } from "react";
import { trackEvent } from "@/lib/analytics";

interface DoctorProfileViewTrackerProps {
  doctorId: string;
  doctorName: string;
  specialty?: string;
  hospital?: string;
  upazila?: string;
  isPartnerChamber?: boolean;
}

export function DoctorProfileViewTracker({
  doctorId,
  doctorName,
  specialty,
  hospital,
  upazila,
  isPartnerChamber,
}: DoctorProfileViewTrackerProps) {
  const trackedRef = useRef(false);

  useEffect(() => {
    if (trackedRef.current) return;
    trackedRef.current = true;

    trackEvent("view_doctor_profile", {
      doctor_id: doctorId,
      doctor_name: doctorName,
      specialty,
      hospital,
      upazila,
      is_partner_chamber: isPartnerChamber,
    });
  }, [doctorId, doctorName, specialty, hospital, upazila, isPartnerChamber]);

  return null;
}
