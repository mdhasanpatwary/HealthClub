"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Image as ImageIcon } from "lucide-react";
import { Partner, parsePartnerGallery } from "@/services/db";
import { toBanglaNums } from "@/lib/utils";
import { resolvePartnerEnglishName } from "@/lib/seo/bilingualProfileHelper";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

interface HospitalGalleryModalProps {
  partner: Partner;
  isOpen: boolean;
  onClose: () => void;
  initialIndex?: number;
}

export default function HospitalGalleryModal({
  partner,
  isOpen,
  onClose,
  initialIndex = 0,
}: HospitalGalleryModalProps) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [prevInitialIndex, setPrevInitialIndex] = useState(initialIndex);

  if (initialIndex !== prevInitialIndex) {
    setPrevInitialIndex(initialIndex);
    setCurrentIndex(initialIndex);
  }

  const fallbackImage =
    partner.category === "hospital"
      ? "/images/placeholders/hospital.webp"
      : partner.category === "diagnostic"
      ? "/images/placeholders/diagnostic.webp"
      : "/images/placeholders/pharmacy.webp";

  const customPhotos = parsePartnerGallery(partner.galleryImages);

  const images =
    customPhotos.length > 0
      ? [
          ...(partner.imageUrl
            ? [
                {
                  src: partner.imageUrl,
                  caption: `${partner.name} - মূল ভবন ও রিসেপশন`,
                },
              ]
            : []),
          ...customPhotos.map((photo, i) => ({
            src: photo.url,
            caption: photo.captionBn || `${partner.name} - ফটো ${toBanglaNums(i + 1)}`,
          })),
        ]
      : [
          {
            src: partner.imageUrl || fallbackImage,
            caption: `${partner.name} - মূল ভবন ও রিসেপশন`,
          },
          {
            src: "/images/placeholders/hospital.webp",
            caption: "রোগী ভর্তি ও ইনডোর চিকিৎসা সুবিধা",
          },
          {
            src: "/images/placeholders/diagnostic.webp",
            caption: "ডিজিটাল ল্যাবরেটরি ও ডায়াগনস্টিক বিভাগ",
          },
          {
            src: "/images/placeholders/pharmacy.webp",
            caption: "ইন-হাউজ ফার্মেসি ও মেডিসিন কাউন্টার",
          },
        ];

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        setCurrentIndex((prev) => (prev > 0 ? prev - 1 : images.length - 1));
      }
      if (e.key === "ArrowRight") {
        setCurrentIndex((prev) => (prev < images.length - 1 ? prev + 1 : 0));
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, images.length]);

  const currentImg = images[currentIndex] || images[0];

  return (
    <Dialog open={isOpen} onOpenChange={(open) => { if (!open) onClose(); }}>
      <DialogContent
        showCloseButton
        className="w-full max-w-4xl bg-card border border-border/80 rounded-3xl p-4 sm:p-6 shadow-2xl space-y-4 flex flex-col max-h-[92vh]"
      >
        {/* Header */}
        <DialogHeader className="border-b border-border/60 pb-3 pr-8 text-left">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-primary/10 text-primary">
              <ImageIcon className="h-4 w-4" />
            </div>
            <div>
              <DialogTitle className="text-xs sm:text-sm font-bold text-foreground font-heading">
                {partner.name} - ছবি গ্যালারি
              </DialogTitle>
              <DialogDescription className="text-[10px] text-muted-foreground font-mono mt-0.5">
                {toBanglaNums(currentIndex + 1)} / {toBanglaNums(images.length)}
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        {/* Main Image Stage */}
        <div className="relative flex-1 min-h-[260px] sm:min-h-[420px] rounded-2xl overflow-hidden bg-black/40 border border-border/40 flex items-center justify-center">
          <Image
            src={currentImg.src}
            alt={currentImg.caption || `${partner.name} (${resolvePartnerEnglishName(partner)}) - ফটো গ্যালারি`}
            fill
            sizes="(max-width: 1024px) 100vw, 896px"
            className="object-contain"
          />

          {/* Prev / Next Buttons */}
          <button
            type="button"
            onClick={() => setCurrentIndex((prev) => (prev > 0 ? prev - 1 : images.length - 1))}
            className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/60 hover:bg-black/80 text-white shadow-lg cursor-pointer transition-all hover:scale-105 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-primary"
            aria-label="আগের ছবি"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={() => setCurrentIndex((prev) => (prev < images.length - 1 ? prev + 1 : 0))}
            className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/60 hover:bg-black/80 text-white shadow-lg cursor-pointer transition-all hover:scale-105 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-primary"
            aria-label="পরের ছবি"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          {/* Caption */}
          <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-3 sm:p-4 text-white text-xs sm:text-sm font-medium text-center">
            {currentImg.caption}
          </div>
        </div>

        {/* Thumbnails Row */}
        <div className="flex items-center justify-center gap-2 overflow-x-auto py-1" role="tablist" aria-label="ছবি গ্যালারি থাম্বনেইল তালিকা">
          {images.map((img, idx) => (
            <button
              key={idx}
              type="button"
              role="tab"
              aria-selected={currentIndex === idx}
              aria-label={`${partner.name} ছবি ${toBanglaNums(idx + 1)}`}
              onClick={() => setCurrentIndex(idx)}
              className={`relative h-14 w-20 rounded-xl overflow-hidden border-2 transition-all cursor-pointer shrink-0 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-primary ${
                currentIndex === idx
                  ? "border-primary scale-105 shadow-md ring-2 ring-primary/30"
                  : "border-border/60 opacity-60 hover:opacity-100"
              }`}
            >
              <Image
                src={img.src}
                alt={`${partner.name} থাম্বনেইল ${toBanglaNums(idx + 1)}`}
                fill
                sizes="80px"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}
