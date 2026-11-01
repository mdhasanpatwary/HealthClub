/**
 * Doctor Serial & Membership Concierge WhatsApp Utilities (TODO-392)
 * Health Club Feni - Automated Pre-filled Concierge & Serial Assistance
 */

import {
  cleanWhatsAppNumber,
  getWhatsAppUniversalUrl,
  openWhatsApp,
  handleWhatsAppClick,
} from "@/lib/whatsapp";

export { cleanWhatsAppNumber, getWhatsAppUniversalUrl, openWhatsApp, handleWhatsAppClick };

export const DEFAULT_CONCIERGE_HOTLINE = "01886763849";
export const DEFAULT_CONCIERGE_WHATSAPP = "01886763849";

export interface DoctorConciergeOptions {
  doctorName: string;
  doctorNameEn?: string | null;
  specialty: string;
  chamberName: string;
  chamberAddress?: string | null;
  visitingDays?: string | null;
  visitingHours?: string | null;
  consultationFee?: string | null;
  isPartnerChamber?: boolean;
  includeMemberDiscount?: boolean;
  customNote?: string;
}

/**
 * Builds a natural, pre-filled Bengali concierge WhatsApp message for doctor serial bookings.
 * Contextualizes whether the chamber is a contracted partner in Feni Sadar or a non-partner chamber
 * with partner diagnostic test savings.
 */
export function generateDoctorSerialWhatsAppMessage(options: DoctorConciergeOptions): string {
  const parts: string[] = [
    "আসসালামু আলাইকুম, আমি হেলথ ক্লাব ওয়েবসাইট থেকে বিশেষজ্ঞ ডাক্তারের চেম্বার সিরিয়াল বুকিং সহায়তার জন্য যোগাযোগ করছি।",
    "",
    `👨‍⚕️ ডাক্তার: ${options.doctorName}${options.doctorNameEn ? ` (${options.doctorNameEn})` : ""}`,
    `🩺 বিশেষজ্ঞ বিভাগ: ${options.specialty}`,
    `🏥 চেম্বার: ${options.chamberName}`,
  ];

  if (options.chamberAddress) {
    parts.push(`📍 চেম্বার ঠিকানা: ${options.chamberAddress}`);
  }

  if (options.visitingDays) {
    parts.push(`📅 রোগী দেখার দিন: ${options.visitingDays}`);
  }

  if (options.visitingHours) {
    parts.push(`⏰ সময়সূচী: ${options.visitingHours}`);
  }

  if (options.consultationFee) {
    parts.push(`💵 ভিজিট ফি: ${options.consultationFee}`);
  }

  if (options.isPartnerChamber) {
    parts.push("✨ (হেলথ ক্লাব ভেরিফায়েড পার্টনার চেম্বার - ফেনী সদর)");
  }

  parts.push("");

  if (options.includeMemberDiscount !== false) {
    if (options.isPartnerChamber) {
      parts.push(
        "আমি এই ডাক্তারের চেম্বার সিরিয়াল নিশ্চিত করতে চাই এবং প্রেসক্রিপশনের প্যাথলজি ও ডায়াগনস্টিক টেস্টে ১০-৩০% মেম্বার ছাড় সুবিধা সম্পর্কে জানতে চাই।"
      );
    } else {
      parts.push(
        "আমি এই ডাক্তারের চেম্বার সিরিয়াল নিশ্চিত করতে চাই এবং প্রেসক্রিপশনের টেস্টে ফেনী সদরের পার্টনার হাসপাতালে ১০-৩০% মেম্বার ছাড় সুবিধা সম্পর্কে জানতে চাই।"
      );
    }
  } else {
    parts.push("আমি এই ডাক্তারের চেম্বার সিরিয়াল বুকিং ও সহায়তা পেতে চাই।");
  }

  if (options.customNote) {
    parts.push(`\n📝 অতিরিক্ত তথ্য: ${options.customNote}`);
  }

  return parts.join("\n");
}

/**
 * Generates Friday visiting specialist concierge WhatsApp message.
 */
export function generateFridayDoctorConciergeMessage(doctorName?: string): string {
  if (doctorName) {
    return [
      "আসসালামু আলাইকুম, আমি হেলথ ক্লাব ওয়েবসাইট থেকে শুক্রবারের ভিজিটিং বিশেষজ্ঞ ডাক্তারের সিরিয়াল বুকিং সহায়তার জন্য যোগাযোগ করছি।",
      "",
      `👨‍⚕️ ডাক্তার: ${doctorName}`,
      "📅 শিডিউল: শুক্রবার (ছুটির দিন / ভিজিটিং বিশেষজ্ঞ)",
      "",
      "আমি কি এই ডাক্তারের শুক্রবারের চেম্বার সিরিয়াল এবং প্রেসক্রিপশনের টেস্টে ফেনী সদরে ১০-৩০% মেম্বার ছাড় সংক্রান্ত কনসিয়ার্জ সহায়তা পেতে পারি?",
    ].join("\n");
  }

  return [
    "আসসালামু আলাইকুম, আমি হেলথ ক্লাব ওয়েবসাইট থেকে শুক্রবারের ভিজিটিং প্রফেসর ও বিশেষজ্ঞ ডাক্তারদের চেম্বার সিরিয়াল এবং ১০-৩০% ডায়াগনস্টিক মেম্বার ছাড় সংক্রান্ত তথ্য জানতে চাই।",
  ].join("\n");
}

/**
 * Returns a universal wa.me link with pre-filled message for static href / SSR rendering.
 */
export function getDoctorSerialWhatsAppUrl(
  options: DoctorConciergeOptions,
  customPhone?: string
): string {
  const phone = customPhone || DEFAULT_CONCIERGE_WHATSAPP;
  const message = generateDoctorSerialWhatsAppMessage(options);
  return getWhatsAppUniversalUrl(phone, message);
}

/**
 * Triggers native WhatsApp open on mobile (whatsapp://) or web WhatsApp on desktop.
 */
export function openDoctorSerialWhatsApp(
  options: DoctorConciergeOptions,
  customPhone?: string
): void {
  const phone = customPhone || DEFAULT_CONCIERGE_WHATSAPP;
  const message = generateDoctorSerialWhatsAppMessage(options);
  openWhatsApp({ phone, message });
}

