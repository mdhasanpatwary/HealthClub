import "server-only";
import { prisma } from "@/lib/prisma";
import { logger } from "@/lib/logger";

const UPAZILA_NAME_TO_ID: Record<string, string> = {
  "ফেনী সদর": "feni-sadar",
  "ছাগলনাইয়া": "chhagalnaiya",
  "দাগনভূঞা": "daganbhuiyan",
  "সোনাগাজী": "sonagazi",
  "পরশুরাম": "parshuram",
  "ফুলগাজী": "fulgazi",
};

export interface ProbashiRequestData {
  probashiName: string;
  probashiCountry: string;
  probashiWhatsApp: string;
  patientName: string;
  patientRelation: string;
  patientArea: string;
  serviceType: string;
  preferredDoctor?: string;
  medicalDetails?: string;
}

export interface DoctorSerialLeadData {
  name: string;
  phone: string;
  doctorId?: string;
  doctorName: string;
  specialty?: string;
  chamberName?: string;
  preferredDate?: string;
  note?: string;
}

/**
 * Formats structured Probashi request into a contact message body.
 */
export function formatProbashiMessageBody(data: ProbashiRequestData): string {
  return [
    `[প্রবাসী হেলথ কেয়ার রিকোয়েস্ট]`,
    `• প্রবাসী: ${data.probashiName.trim()} (${data.probashiCountry.trim()})`,
    `• হোয়াটসঅ্যাপ: ${data.probashiWhatsApp.trim()}`,
    `• রোগী: ${data.patientName.trim()} (সম্পর্ক: ${data.patientRelation.trim()})`,
    `• এলাকা: ${data.patientArea.trim()}`,
    `• প্রয়োজনীয় সেবা: ${data.serviceType.trim()}`,
    `• পছন্দের ডাক্তার: ${data.preferredDoctor?.trim() || "নির্দিষ্ট নেই (সেরা বিশেষজ্ঞের সিরিয়াল চাই)"}`,
    data.medicalDetails?.trim() ? `• শারীরিক সমস্যা/নোট: ${data.medicalDetails.trim()}` : "",
  ]
    .filter(Boolean)
    .join("\n");
}

/**
 * Formats doctor serial appointment callback request into message lines.
 */
export function formatDoctorSerialLeadMessage(data: DoctorSerialLeadData): string {
  return [
    `[ডাক্তার সিরিয়াল কল-ব্যাক ও বুকিং অনুরোধ]`,
    `• রোগী/আবেদনকারী: ${data.name.trim()}`,
    `• মোবাইল নম্বর: ${data.phone.trim()}`,
    `• কাঙ্ক্ষিত ডাক্তার: ${data.doctorName.trim()} (${data.specialty?.trim() || "বিশেষজ্ঞ"})`,
    data.chamberName?.trim() ? `• চেম্বার/হাসপাতাল: ${data.chamberName.trim()}` : "",
    data.preferredDate?.trim() ? `• সম্ভাব্য সাক্ষাতের তারিখ: ${data.preferredDate.trim()}` : "",
    data.note?.trim() ? `• বাড়তি নোট/সমস্যা: ${data.note.trim()}` : "",
  ]
    .filter(Boolean)
    .join("\n");
}

/**
 * Converts a contact message into an emergency blood donor or ambulance record.
 */
export async function convertMessageToEmergency(messageId: string): Promise<{
  success: boolean;
  type?: "donor" | "ambulance";
  name?: string;
  error?: string;
}> {
  try {
    const msg = await prisma.contactMessage.findUnique({
      where: { id: messageId },
      select: { id: true, name: true, phone: true, message: true, createdAt: true },
    });

    if (!msg) {
      return { success: false, error: "বার্তাটি পাওয়া যায়নি।" };
    }

    const text = msg.message;
    const isDonor = text.includes("রক্তদাতা") || text.includes("রক্তের গ্রুপ");
    const isAmbulance = text.includes("অ্যাম্বুলেন্স") || text.includes("এম্বুলেন্স");

    if (!isDonor && !isAmbulance) {
      return { success: false, error: "এই বার্তাটি রক্তদাতা বা অ্যাম্বুলেন্স সংক্রান্ত নয়।" };
    }

    if (isDonor) {
      // Parse blood donor info
      const bloodGroupMatch = text.match(/রক্তের\s*গ্রুপ\s*:\s*([A-Za-z0-9+-]+)/);
      const rawGroup = bloodGroupMatch ? bloodGroupMatch[1].trim().toUpperCase() : "A+";
      const validGroups = ["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"];
      const bloodGroup = (validGroups.includes(rawGroup) ? rawGroup : "A+") as
        | "A+"
        | "A-"
        | "B+"
        | "B-"
        | "O+"
        | "O-"
        | "AB+"
        | "AB-";

      const upazilaMatch = text.match(/উপজেলা\s*:\s*([^|]+)/);
      const rawUpazila = upazilaMatch ? upazilaMatch[1].trim() : "ফেনী সদর";
      const upazila = UPAZILA_NAME_TO_ID[rawUpazila] || "feni-sadar";

      const lastDonatedMatch = text.match(/শেষ\s*রক্তদান\s*:\s*([^|]+)/);
      const lastDonated = lastDonatedMatch ? lastDonatedMatch[1].trim() : "তথ্য নেই";

      const donorId = `donor-msg-${msg.id.slice(0, 8)}`;
      const cleanPhone = msg.phone.trim();

      await prisma.bloodDonor.upsert({
        where: { phone: cleanPhone },
        update: {
          name: msg.name.trim(),
          bloodGroup,
          upazila,
          lastDonated,
          isAvailable: true,
          status: "approved",
        },
        create: {
          id: donorId,
          name: msg.name.trim(),
          bloodGroup,
          upazila,
          phone: cleanPhone,
          lastDonated,
          isAvailable: true,
          status: "approved",
          createdAt: msg.createdAt,
        },
      });

      return {
        success: true,
        type: "donor",
        name: msg.name,
      };
    }

    if (isAmbulance) {
      // Parse ambulance info
      const typeMatch = text.match(/ধরন\s*:\s*([^|]+)/);
      const rawType = typeMatch ? typeMatch[1].trim().toUpperCase() : "AC";
      const validType = ["ICU", "AC", "NON-AC", "FREEZER"].includes(rawType)
        ? rawType === "NON-AC"
          ? "Non-AC"
          : (rawType as "ICU" | "AC" | "Freezer")
        : "AC";

      const locationMatch = text.match(/স্ট্যান্ড\/এলাকা\s*:\s*([^|]+)/);
      const rawLocation = locationMatch ? locationMatch[1].trim() : "ফেনী সদর";

      const coverageMatch = text.match(/কভারেজ\s*(?:রুট)?\s*:\s*([^|]+)/);
      const coverage = coverageMatch ? ` | কভারেজ: ${coverageMatch[1].trim()}` : "";

      const location = `${rawLocation}${coverage}`;
      const ambId = `amb-msg-${msg.id.slice(0, 8)}`;
      const cleanPhone = msg.phone.trim();

      await prisma.ambulanceService.upsert({
        where: { phone: cleanPhone },
        update: {
          name: msg.name.trim(),
          type: validType,
          location,
          availableHours: "২৪/৭ সার্বক্ষণিক",
          status: "approved",
        },
        create: {
          id: ambId,
          name: msg.name.trim(),
          type: validType,
          location,
          phone: cleanPhone,
          availableHours: "২৪/৭ সার্বক্ষণিক",
          status: "approved",
          createdAt: msg.createdAt,
        },
      });

      return {
        success: true,
        type: "ambulance",
        name: msg.name,
      };
    }

    return { success: false, error: "অজানা সমস্যা হয়েছে।" };
  } catch (error) {
    logger.error("Error in convertMessageToEmergency:", error);
    return { success: false, error: "ডাটাবেজে যুক্ত করতে ব্যর্থ হয়েছে।" };
  }
}
