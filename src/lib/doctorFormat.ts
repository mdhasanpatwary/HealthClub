import { Doctor } from "@/services/db";
import { detectUpazilaFromText } from "@/data/feniLocations";
import { generateDoctorSlug } from "@/lib/slugify";
import { getDoctorChambers, cleanDoctorNotice } from "@/lib/doctorChamberUtils";

/**
 * Full selection projection for single doctor profile view (/consultants/[slug]),
 * mutations, and full detail views.
 */
export const DOCTOR_FULL_SELECT_FIELDS = {
  id: true,
  slug: true,
  name: true,
  nameEn: true,
  specialty: true,
  department: true,
  degrees: true,
  designation: true,
  chamberName: true,
  chamberAddress: true,
  roomNo: true,
  visitingDays: true,
  visitingHours: true,
  serialPhone: true,
  consultationFee: true,
  imageUrl: true,
  partnerId: true,
  upazila: true,
  isActive: true,
  availableToday: true,
  onLeaveUntil: true,
  notice: true,
  createdAt: true,
} as const;

/**
 * Lightweight directory projection (TODO-220, TODO-223).
 * Strips heavy uncompressed text columns (degrees, notice, onLeaveUntil, createdAt)
 * and imageUrl (which may contain large base64 data) when querying doctors for
 * public directory cards, department lists, related doctors, and partner hospital
 * rosters to cut network wire payload by 50-70%.
 * imageUrl is loaded on-demand in DOCTOR_FULL_SELECT_FIELDS (getDoctorByIdAction)
 * for single profile pages and the details modal.
 */
export const DOCTOR_CARD_SELECT_FIELDS = {
  id: true,
  slug: true,
  name: true,
  nameEn: true,
  specialty: true,
  department: true,
  designation: true,
  chamberName: true,
  chamberAddress: true,
  roomNo: true,
  visitingDays: true,
  visitingHours: true,
  serialPhone: true,
  consultationFee: true,
  partnerId: true,
  upazila: true,
  isActive: true,
  availableToday: true,
  notice: true,
} as const;


export const DOCTOR_ADMIN_SELECT_FIELDS = {
  ...DOCTOR_FULL_SELECT_FIELDS,
  // Note: imageUrl omitted from admin bulk queries to prevent heavy base64 data transfer
  imageUrl: false,
} as const;

export type PrismaDoctorRecord = {
  id: string;
  slug?: string | null;
  name: string;
  nameEn?: string | null;
  specialty: string;
  department: string;
  degrees?: string | null;
  designation: string;
  chamberName: string;
  chamberAddress: string;
  roomNo?: string | null;
  visitingDays: string;
  visitingHours: string;
  serialPhone: string;
  consultationFee?: string | null;
  imageUrl?: string | null;
  partnerId?: string | null;
  upazila?: string | null;
  isActive: boolean;
  availableToday?: boolean | null;
  onLeaveUntil?: Date | string | null;
  notice?: string | null;
  createdAt?: Date | string | null;
};

// Pure sync helper to format Prisma Doctor record to Doctor interface
export function formatDoctor(d: PrismaDoctorRecord): Doctor {
  const canonicalSlug = d.slug && /^[a-z0-9-]+$/.test(d.slug)
    ? d.slug
    : generateDoctorSlug(d.name, d.nameEn || undefined) || d.id;

  return {
    id: d.id,
    slug: canonicalSlug,
    name: d.name,
    nameEn: d.nameEn || (d as Record<string, unknown>).name_en as string || undefined,
    specialty: d.specialty,
    department: d.department,
    degrees: d.degrees || "",
    designation: d.designation || "",
    chamberName: d.chamberName || (d as Record<string, unknown>).chamber_name as string || "",
    chamberAddress: d.chamberAddress || (d as Record<string, unknown>).chamber_address as string || "",
    roomNo: d.roomNo || (d as Record<string, unknown>).room_no as string || undefined,
    visitingDays: d.visitingDays || (d as Record<string, unknown>).visiting_days as string || "",
    visitingHours: d.visitingHours || (d as Record<string, unknown>).visiting_hours as string || "",
    serialPhone: d.serialPhone || (d as Record<string, unknown>).serial_phone as string || "",
    consultationFee: d.consultationFee || (d as Record<string, unknown>).consultation_fee as string || undefined,
    imageUrl: d.imageUrl
      ? d.imageUrl.startsWith("/images/doctors/ddlab_doc_")
        ? d.imageUrl.replace(/\.(png|jpg)$/, ".webp")
        : d.imageUrl
      : ((d as Record<string, unknown>).image_url as string | undefined) || undefined,
    partnerId: d.partnerId || (d as Record<string, unknown>).partner_id as string || undefined,
    upazila: d.upazila || (d.chamberAddress ? detectUpazilaFromText(d.chamberAddress) : undefined) || "feni-sadar",
    isActive: d.isActive !== undefined ? d.isActive : Boolean((d as Record<string, unknown>).is_active ?? true),
    availableToday: d.availableToday ?? ((d as Record<string, unknown>).available_today as boolean | undefined) ?? true,
    onLeaveUntil: d.onLeaveUntil
      ? typeof d.onLeaveUntil === "string"
        ? d.onLeaveUntil
        : d.onLeaveUntil.toISOString().slice(0, 10)
      : undefined,
    notice: cleanDoctorNotice(d.notice),
    chambers: getDoctorChambers(d),
    createdAt: d.createdAt
      ? typeof d.createdAt === "string"
        ? d.createdAt
        : d.createdAt.toISOString()
      : undefined,
  };
}

/**
 * Lightweight directory projection mapper for /consultants listing (TODO-410).
 * Clamps degrees string and strips unneeded metadata (createdAt, onLeaveUntil)
 * to minimize RSC flight serialization size.
 */
export function toDoctorCardItem(d: Doctor): Doctor {
  return {
    id: d.id,
    slug: d.slug,
    name: d.name,
    nameEn: d.nameEn,
    specialty: d.specialty,
    department: d.department,
    degrees: d.degrees ? (d.degrees.length > 90 ? d.degrees.slice(0, 90) + "..." : d.degrees) : "",
    designation: d.designation,
    chamberName: d.chamberName,
    chamberAddress: d.chamberAddress,
    roomNo: d.roomNo,
    visitingDays: d.visitingDays,
    visitingHours: d.visitingHours,
    serialPhone: d.serialPhone,
    consultationFee: d.consultationFee,
    imageUrl: d.imageUrl,
    partnerId: d.partnerId,
    upazila: d.upazila,
    isActive: d.isActive,
    availableToday: d.availableToday,
    notice: d.notice,
    chambers:
      d.chambers && d.chambers.length > 1
        ? d.chambers.map((c) => ({
            chamberName: c.chamberName,
            chamberAddress: c.chamberAddress,
            roomNo: c.roomNo,
            visitingDays: c.visitingDays,
            visitingHours: c.visitingHours,
            serialPhone: c.serialPhone,
            consultationFee: c.consultationFee,
          }))
        : undefined,
  };
}
