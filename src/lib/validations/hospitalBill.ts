import { z } from "zod";

export const paymentMethods = [
  { value: "cash", label: "ক্যাশ (নগদ)" },
  { value: "bkash", label: "বিকাশ" },
  { value: "bank", label: "ব্যাংক ট্রান্সফার" },
  { value: "cheque", label: "চেক" },
  { value: "nagad", label: "নগদ (Nagad)" },
  { value: "other", label: "অন্যান্য" },
] as const;

export const hospitalBillSchema = z.object({
  partnerId: z
    .string()
    .min(1, "হাসপাতাল বা ডায়াগনস্টিক সেন্টার নির্বাচন করুন।"),
  amount: z
    .number({ message: "সঠিক টাকার পরিমাণ লিখুন।" })
    .int("টাকার পরিমাণ পূর্ণসংখ্যা হতে হবে।")
    .positive("টাকার পরিমাণ শূন্যের বেশি হতে হবে।")
    .max(10_000_000, "টাকার পরিমাণ সর্বোচ্চ ১ কোটি হতে পারে।"),
  receivedAt: z
    .string()
    .min(1, "বিল প্রাপ্তির তারিখ নির্বাচন করুন।")
    .refine((val) => !isNaN(Date.parse(val)), "সঠিক তারিখ নির্বাচন করুন।"),
  method: z
    .string(),
  notes: z
    .string()
    .max(500, "নোট সর্বোচ্চ ৫০০ অক্ষরের হতে পারে।")
    .optional(),
});

export type HospitalBillInput = z.infer<typeof hospitalBillSchema>;
