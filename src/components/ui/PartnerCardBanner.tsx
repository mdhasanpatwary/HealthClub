"use client";

import { useState } from "react";
import Image from "next/image";
import type { Partner } from "@/services/db";

interface PartnerCardBannerProps {
  partner: Partner;
  fallbackImage: string;
}

export default function PartnerCardBanner({
  partner,
  fallbackImage,
}: PartnerCardBannerProps) {
  const targetSrc = partner.imageUrl || fallbackImage;
  const [imgSrc, setImgSrc] = useState(targetSrc);
  const [prevTargetSrc, setPrevTargetSrc] = useState(targetSrc);

  if (targetSrc !== prevTargetSrc) {
    setPrevTargetSrc(targetSrc);
    setImgSrc(targetSrc);
  }

  const categoryLabel =
    partner.category === "hospital"
      ? "হাসপাতাল"
      : partner.category === "diagnostic"
      ? "ডায়াগনস্টিক সেন্টার"
      : "ফার্মেসি";
  const categoryLabelEn =
    partner.category === "hospital"
      ? "Hospital"
      : partner.category === "diagnostic"
      ? "Diagnostic Center"
      : "Pharmacy";
  const semanticAlt = `${partner.name} (${partner.logoText || `${categoryLabelEn} in Feni`}) - ${categoryLabel} ফেনী`;

  return (
    <Image
      src={imgSrc}
      alt={semanticAlt}
      fill
      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
      onError={() => setImgSrc(fallbackImage)}
      className="object-cover group-hover:scale-105 transition-transform duration-500"
    />
  );
}
