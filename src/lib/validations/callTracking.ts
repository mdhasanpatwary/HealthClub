import { z } from "zod";

export const callEntityTypes = ["doctor", "diagnostic", "hospital", "emergency", "general"] as const;
export type CallEntityType = (typeof callEntityTypes)[number];

export const callPhoneTypes = ["serial", "reception", "emergency", "ambulance", "general"] as const;
export type CallPhoneType = (typeof callPhoneTypes)[number];

export const callLogSchema = z.object({
  entityType: z.enum(callEntityTypes, {
    error: "ভ্যালিড এনটিটি টাইপ দিন (doctor, diagnostic, hospital)।",
  }),
  entityId: z.string().trim().max(100).optional().nullable(),
  entityName: z.string().trim().min(1, "এনটিটির নাম আবশ্যক।").max(200),
  entitySlug: z.string().trim().max(200).optional().nullable(),
  phoneNumber: z.string().trim().min(3, "সঠিক ফোন নাম্বার দিন।").max(50),
  phoneType: z.enum(callPhoneTypes).optional().default("serial"),
  sourcePage: z.string().trim().max(500).optional().nullable(),
  sourceComponent: z.string().trim().max(100).optional().nullable(),
  isMember: z.boolean().optional(),
  memberId: z.string().trim().max(100).optional().nullable(),
  memberName: z.string().trim().max(200).optional().nullable(),
  memberPhone: z.string().trim().max(50).optional().nullable(),
  memberTier: z.string().trim().max(50).optional().nullable(),
});

export type CallLogInput = z.infer<typeof callLogSchema>;

export const callStatsPeriodSchema = z.enum(["today", "week", "month", "all"]).default("all");
export type CallStatsPeriod = z.infer<typeof callStatsPeriodSchema>;
