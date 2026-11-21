import { z } from "zod";
import { bangladeshiPhoneRegex } from "./member";

export const systemSettingsSchema = z.object({
  founding_fee: z
    .string()
    .trim()
    .regex(/^\d+$/, "ফ্রি মেম্বার ফি সংখ্যা হতে হবে।"),
  premium_fee: z
    .string()
    .trim()
    .regex(/^\d+$/, "প্রিমিয়াম মেম্বার ফি সংখ্যা হতে হবে।"),
  bkash_personal_number: z
    .string()
    .trim()
    .regex(bangladeshiPhoneRegex, "সঠিক বিকাশ পার্সোনাল নম্বর দিন।"),
  bkash_merchant_number: z
    .string()
    .trim()
    .optional()
    .refine((val) => !val || bangladeshiPhoneRegex.test(val), {
      message: "সঠিক বিকাশ মার্চেন্ট নম্বর দিন।",
    }),
  payment_instructions: z
    .string()
    .trim()
    .min(5, "পেমেন্ট নির্দেশিকা লিখুন।"),
  hotline_phone: z
    .string()
    .trim()
    .min(5, "হটলাইন নম্বর দিন।"),
  contact_hotline: z.string().trim().optional(),
  whatsapp_phone: z
    .string()
    .trim()
    .min(5, "হোয়াটসঅ্যাপ নম্বর দিন।"),
  contact_whatsapp: z.string().trim().optional(),
  official_email: z
    .string()
    .trim()
    .email("সঠিক অফিসিয়াল ইমেইল লিখুন।"),
  contact_email: z.string().trim().optional(),
  facebook_url: z
    .string()
    .trim()
    .optional()
    .refine((val) => !val || val.length >= 5, {
      message: "সঠিক ফেসবুক লিংক লিখুন।",
    }),
  youtube_url: z
    .string()
    .trim()
    .optional()
    .refine((val) => !val || val.length >= 5, {
      message: "সঠিক ইউটিউব লিংক লিখুন।",
    }),
  instagram_url: z
    .string()
    .trim()
    .optional()
    .refine((val) => !val || val.length >= 5, {
      message: "সঠিক ইনস্টাগ্রাম লিংক লিখুন।",
    }),
  x_url: z
    .string()
    .trim()
    .optional()
    .refine((val) => !val || val.length >= 5, {
      message: "সঠিক X (টুইটার) লিংক লিখুন।",
    }),
  linkedin_url: z
    .string()
    .trim()
    .optional()
    .refine((val) => !val || val.length >= 5, {
      message: "সঠিক লিংকডইন লিংক লিখুন।",
    }),
  notice_enabled: z.union([z.boolean(), z.enum(["true", "false"])]).optional(),
  notice_text: z.string().trim().optional(),
  allow_member_tx: z.union([z.boolean(), z.enum(["true", "false"])]).optional(),
  centralized_call_routing_enabled: z.union([z.boolean(), z.enum(["true", "false"])]).optional(),
  centralized_hotline_phone: z
    .string()
    .trim()
    .optional()
    .refine((val) => !val || bangladeshiPhoneRegex.test(val), {
      message: "সঠিক সেন্ট্রালাইজড হটলাইন নম্বর দিন।",
    }),
  centralized_whatsapp_phone: z
    .string()
    .trim()
    .optional()
    .refine((val) => !val || bangladeshiPhoneRegex.test(val), {
      message: "সঠিক সেন্ট্রালাইজড হোয়াটসঅ্যাপ নম্বর দিন।",
    }),
  centralized_routing_notice: z.string().trim().optional(),
});

export type SystemSettingsFormValues = z.infer<typeof systemSettingsSchema>;
