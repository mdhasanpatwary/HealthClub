"use server";

import { prisma } from "@/lib/prisma";
import { Prisma } from "@prisma/client";
import { assertAdminPermission } from "@/lib/session";
import { logger } from "@/lib/logger";
import { PaginatedResult } from "@/types/pagination";
import { updateTag } from "next/cache";
import {
  checkRateLimit,
  getClientIp,
  RATE_LIMIT_RULES,
} from "@/lib/rateLimit";
import { contactMessageSchema } from "@/lib/validations/contact";
import { broadcastAdminAlert } from "@/lib/realtimeEmitter";

async function verifyMessageAdmin(): Promise<boolean> {
  return Boolean(await assertAdminPermission("manage_messages"));
}

export interface ContactMessage {
  id: string;
  name: string;
  phone: string;
  email: string | null;
  message: string;
  createdAt: string; // ISO string for safe serialization
}

const CONTACT_MESSAGE_SELECT_FIELDS = {
  id: true,
  name: true,
  phone: true,
  email: true,
  message: true,
  createdAt: true,
} as const;

export interface GetPaginatedContactMessagesParams {
  page?: number;
  pageSize?: number;
  search?: string;
}

export async function getPaginatedContactMessagesAction(
  params?: GetPaginatedContactMessagesParams
): Promise<PaginatedResult<ContactMessage>> {
  if (!await verifyMessageAdmin()) {
    return {
      data: [],
      totalItems: 0,
      totalPages: 1,
      currentPage: 1,
      pageSize: params?.pageSize || 10,
    };
  }

  const page = Math.max(1, params?.page || 1);
  const pageSize = Math.max(1, params?.pageSize || 10);
  const search = params?.search?.trim();

  const where: Prisma.ContactMessageWhereInput = {};
  if (search) {
    where.OR = [
      { name: { contains: search, mode: "insensitive" } },
      { phone: { contains: search, mode: "insensitive" } },
      { email: { contains: search, mode: "insensitive" } },
      { message: { contains: search, mode: "insensitive" } },
    ];
  }

  try {
    const [totalItems, data] = await Promise.all([
      prisma.contactMessage.count({ where }),
      prisma.contactMessage.findMany({
        where,
        orderBy: { createdAt: "desc" },
        skip: (page - 1) * pageSize,
        take: pageSize,
        select: CONTACT_MESSAGE_SELECT_FIELDS,
      }),
    ]);

    const messages: ContactMessage[] = data.map((m) => ({
      id: m.id,
      name: m.name,
      phone: m.phone,
      email: m.email,
      message: m.message,
      createdAt: m.createdAt.toISOString(),
    }));

    return {
      data: messages,
      totalItems,
      totalPages: Math.max(1, Math.ceil(totalItems / pageSize)),
      currentPage: page,
      pageSize,
    };
  } catch (error) {
    logger.error("Error in getPaginatedContactMessagesAction:", error);
    return { data: [], totalItems: 0, totalPages: 1, currentPage: 1, pageSize };
  }
}


/**
 * Adds a new contact message. Accessible by anyone (public).
 */
export async function addContactMessageAction(data: {
  name: string;
  phone: string;
  email?: string;
  message: string;
}): Promise<{ success: boolean; error?: string }> {
  try {
    const ip = await getClientIp();
    const rateLimit = checkRateLimit(
      `contact:${ip}`,
      RATE_LIMIT_RULES.CONTACT_MESSAGE_PER_IP.limit,
      RATE_LIMIT_RULES.CONTACT_MESSAGE_PER_IP.windowMs
    );
    if (!rateLimit.success) {
      return {
        success: false,
        error: rateLimit.message || "আপনি খুব দ্রুত বার্তা পাঠাচ্ছেন। অনুগ্রহ করে কিছুক্ষণ পর চেষ্টা করুন।",
      };
    }

    const parsed = contactMessageSchema.safeParse(data);
    if (!parsed.success) {
      return {
        success: false,
        error: parsed.error.issues[0]?.message || "সকল প্রয়োজনীয় তথ্য সঠিকভাবে পূরণ করুন।",
      };
    }

    await prisma.contactMessage.create({
      data: {
        name: parsed.data.name,
        phone: parsed.data.phone,
        email: parsed.data.email || null,
        message: parsed.data.message,
      },
    });

    updateTag("admin-stats");

    broadcastAdminAlert({
      category: "message",
      titleBn: `নতুন বার্তা: ${parsed.data.name}`,
      titleEn: `New Message: ${parsed.data.name}`,
    });

    return { success: true };
  } catch (error) {
    logger.error("Error in addContactMessageAction:", error);
    return { success: false, error: "Failed to send message." };
  }
}

export interface ProbashiRequestInput {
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

/**
 * Saves an expatriate concierge / doctor serial request to the database and alerts admins. Publicly accessible.
 */
export async function addProbashiRequestAction(
  data: ProbashiRequestInput
): Promise<{ success: boolean; error?: string }> {
  try {
    const ip = await getClientIp();
    const rateLimit = checkRateLimit(
      `contact:${ip}`,
      RATE_LIMIT_RULES.CONTACT_MESSAGE_PER_IP.limit,
      RATE_LIMIT_RULES.CONTACT_MESSAGE_PER_IP.windowMs
    );
    if (!rateLimit.success) {
      return {
        success: false,
        error: rateLimit.message || "আপনি খুব দ্রুত বার্তা পাঠাচ্ছেন। অনুগ্রহ করে কিছুক্ষণ পর চেষ্টা করুন।",
      };
    }

    if (!data.probashiName?.trim() || !data.probashiWhatsApp?.trim() || !data.patientName?.trim()) {
      return { success: false, error: "সকল প্রয়োজনীয় তথ্য সঠিকভাবে পূরণ করুন।" };
    }

    const messageBody = [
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

    await prisma.contactMessage.create({
      data: {
        name: `${data.probashiName.trim()} (${data.probashiCountry.trim()})`,
        phone: data.probashiWhatsApp.trim(),
        email: null,
        message: messageBody,
      },
    });

    updateTag("admin-stats");

    broadcastAdminAlert({
      category: "message",
      titleBn: `নতুন প্রবাসী সিরিয়াল অনুরোধ: ${data.probashiName.trim()} (${data.probashiCountry.trim()})`,
      titleEn: `New Probashi Request: ${data.probashiName.trim()} (${data.probashiCountry.trim()})`,
    });

    return { success: true };
  } catch (error) {
    logger.error("Error in addProbashiRequestAction:", error);
    return {
      success: false,
      error: "অনুরোধ জমা দিতে সমস্যা হয়েছে। অনুগ্রহ করে সরাসরি হোয়াটসঅ্যাপে যোগাযোগ করুন।",
    };
  }
}

/**
 * Retrieves all contact messages. Admin only.
 */
export async function getContactMessagesAction(): Promise<ContactMessage[]> {
  if (!await verifyMessageAdmin()) {
    return [];
  }

  try {
    const messages = await prisma.contactMessage.findMany({
      orderBy: { createdAt: "desc" },
      take: 100,
      select: CONTACT_MESSAGE_SELECT_FIELDS,
    });

    return messages.map((m) => ({
      id: m.id,
      name: m.name,
      phone: m.phone,
      email: m.email,
      message: m.message,
      createdAt: m.createdAt.toISOString(),
    }));
  } catch (error) {
    logger.error("Error in getContactMessagesAction:", error);
    return [];
  }
}

/**
 * Deletes a contact message by ID. Admin only.
 */
export async function deleteContactMessageAction(id: string): Promise<boolean> {
  if (!await verifyMessageAdmin()) {
    return false;
  }

  try {
    await prisma.contactMessage.delete({
      where: { id },
    });
    updateTag("admin-stats");
    return true;
  } catch (error) {
    logger.error("Error in deleteContactMessageAction:", error);
    return false;
  }
}

const EMERGENCY_TAG = "emergency-data";

const UPAZILA_NAME_TO_ID: Record<string, string> = {
  "ফেনী সদর": "feni-sadar",
  "feni-sadar": "feni-sadar",
  "দাগনভূঞা": "daganbhuiyan",
  "daganbhuiyan": "daganbhuiyan",
  "ছাগলনাইয়া": "chhagalnaiya",
  "ছাগলনাইয়া": "chhagalnaiya",
  "chhagalnaiya": "chhagalnaiya",
  "পরশুরাম": "parshuram",
  "parshuram": "parshuram",
  "সোনাগাজী": "sonagazi",
  "sonagazi": "sonagazi",
  "ফুলগাজী": "fulgazi",
  "fulgazi": "fulgazi",
};

/**
 * Converts or adds a contact message directly into the emergency database
 * (as a Blood Donor or Ambulance Service). Admin only.
 */
export async function convertContactMessageToEmergencyAction(messageId: string): Promise<{
  success: boolean;
  type?: "donor" | "ambulance";
  name?: string;
  error?: string;
}> {
  if (!await verifyMessageAdmin()) {
    return { success: false, error: "অননুমোদিত অ্যাক্সেস।" };
  }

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

      try {
        const { revalidatePath } = await import("next/cache");
        updateTag(EMERGENCY_TAG);
        updateTag("admin-stats");
        revalidatePath("/admin/emergency");
        revalidatePath("/admin/messages");
      } catch (e) {
        logger.warn("Cache revalidation note:", e);
      }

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

      try {
        const { revalidatePath } = await import("next/cache");
        updateTag(EMERGENCY_TAG);
        updateTag("admin-stats");
        revalidatePath("/admin/emergency");
        revalidatePath("/admin/messages");
      } catch (e) {
        logger.warn("Cache revalidation note:", e);
      }

      return {
        success: true,
        type: "ambulance",
        name: msg.name,
      };
    }

    return { success: false, error: "অজানা সমস্যা হয়েছে।" };
  } catch (error) {
    logger.error("Error in convertContactMessageToEmergencyAction:", error);
    return { success: false, error: "ডাটাবেজে যুক্ত করতে ব্যর্থ হয়েছে।" };
  }
}

export interface DoctorSerialLeadInput {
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
 * Saves a 1-tap doctor appointment serial callback request lead to the database and alerts admins.
 * Publicly accessible.
 */
export async function addDoctorSerialLeadAction(
  data: DoctorSerialLeadInput
): Promise<{ success: boolean; error?: string }> {
  try {
    const ip = await getClientIp();
    const rateLimit = checkRateLimit(
      `contact:${ip}`,
      RATE_LIMIT_RULES.CONTACT_MESSAGE_PER_IP.limit,
      RATE_LIMIT_RULES.CONTACT_MESSAGE_PER_IP.windowMs
    );
    if (!rateLimit.success) {
      return {
        success: false,
        error: rateLimit.message || "আপনি খুব দ্রুত অনুরোধ পাঠাচ্ছেন। কিছুক্ষণ পর চেষ্টা করুন।",
      };
    }

    const cleanName = data.name?.trim();
    const cleanPhone = data.phone?.trim();

    if (!cleanName || !cleanPhone) {
      return { success: false, error: "নাম এবং মোবাইল নম্বর দেওয়া আবশ্যক।" };
    }

    const phoneRegex = /^(?:\+8801|8801|01)[3-9]\d{8}$/;
    if (!phoneRegex.test(cleanPhone)) {
      return { success: false, error: "সঠিক ১১ ডিজিটের মোবাইল নম্বর দিন (যেমন: 018XXXXXXXX)।" };
    }

    const messageLines = [
      `[ডাক্তার সিরিয়াল কল-ব্যাক ও বুকিং অনুরোধ]`,
      `• রোগী/আবেদনকারী: ${cleanName}`,
      `• মোবাইল নম্বর: ${cleanPhone}`,
      `• কাঙ্ক্ষিত ডাক্তার: ${data.doctorName.trim()} (${data.specialty?.trim() || "বিশেষজ্ঞ"})`,
      data.chamberName?.trim() ? `• চেম্বার/হাসপাতাল: ${data.chamberName.trim()}` : "",
      data.preferredDate?.trim() ? `• সম্ভাব্য সাক্ষাতের তারিখ: ${data.preferredDate.trim()}` : "",
      data.note?.trim() ? `• বাড়তি নোট/সমস্যা: ${data.note.trim()}` : "",
    ].filter(Boolean);

    await prisma.contactMessage.create({
      data: {
        name: `${cleanName} (সিরিয়াল কল-ব্যাক)`,
        phone: cleanPhone,
        email: null,
        message: messageLines.join("\n"),
      },
    });

    updateTag("admin-stats");

    broadcastAdminAlert({
      category: "message",
      titleBn: `নতুন সিরিয়াল কল-ব্যাক অনুরোধ: ${cleanName} (${data.doctorName.trim()})`,
      titleEn: `New Doctor Serial Callback: ${cleanName} (${data.doctorName.trim()})`,
    });

    return { success: true };
  } catch (error) {
    logger.error("Error in addDoctorSerialLeadAction:", error);
    return {
      success: false,
      error: "অনুরোধ পাঠানো সম্ভব হয়নি। অনুগ্রহ করে সরাসরি ফোন বা হোয়াটসঅ্যাপ করুন।",
    };
  }
}

