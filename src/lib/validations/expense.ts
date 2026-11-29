import { z } from "zod";

export const EXPENSE_CATEGORIES = [
  { value: "office_rent", label: "অফিস ভাড়া", color: "bg-blue-500/10 text-blue-700 dark:text-blue-400 border-blue-200" },
  { value: "salary", label: "বেতন ও স্টাফ সম্মানী", color: "bg-purple-500/10 text-purple-700 dark:text-purple-400 border-purple-200" },
  { value: "marketing", label: "মার্কেটিং ও প্রচার", color: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-200" },
  { value: "printing", label: "প্রিন্টিং ও মেম্বার কার্ড", color: "bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-200" },
  { value: "it_server", label: "ডোমেইন, সার্ভার ও আইটি", color: "bg-cyan-500/10 text-cyan-700 dark:text-cyan-400 border-cyan-200" },
  { value: "utility", label: "বিদ্যুৎ ও ইউটিলিটি বিল", color: "bg-orange-500/10 text-orange-700 dark:text-orange-400 border-orange-200" },
  { value: "conveyance", label: "যাতায়াত ও কনভেন্স", color: "bg-indigo-500/10 text-indigo-700 dark:text-indigo-400 border-indigo-200" },
  { value: "entertainment", label: "আপ্যায়ন ও স্টেশনারি", color: "bg-rose-500/10 text-rose-700 dark:text-rose-400 border-rose-200" },
  { value: "medical_supplies", label: "মেডিকেল ও ফার্স্ট এইড", color: "bg-teal-500/10 text-teal-700 dark:text-teal-400 border-teal-200" },
  { value: "other", label: "অন্যান্য বিবিধ ব্যয়", color: "bg-slate-500/10 text-slate-700 dark:text-slate-400 border-slate-200" },
] as const;

export const EXPENSE_PAYMENT_METHODS = [
  { value: "cash", label: "ক্যাশ (নগদ)" },
  { value: "bkash", label: "বিকাশ" },
  { value: "nagad", label: "নগদ" },
  { value: "bank", label: "ব্যাংক ট্রান্সফার" },
  { value: "cheque", label: "চেক" },
  { value: "other", label: "অন্যান্য" },
] as const;

export const expenseSchema = z.object({
  title: z
    .string()
    .trim()
    .min(2, "ব্যয়ের বিবরণ বা শিরোনাম কমপক্ষে ২ অক্ষরের হতে হবে।")
    .max(150, "ব্যয়ের বিবরণ সর্বোচ্চ ১৫০ অক্ষরের হতে পারে।"),
  amount: z
    .number({ message: "সঠিক টাকার পরিমাণ লিখুন।" })
    .int("টাকার পরিমাণ পূর্ণসংখ্যা হতে হবে।")
    .positive("টাকার পরিমাণ শূন্যের বেশি হতে হবে।")
    .max(10_000_000, "টাকার পরিমাণ সর্বোচ্চ ১ কোটি হতে পারে।"),
  category: z
    .string()
    .min(1, "খরচের ক্যাটাগরি নির্বাচন করুন।"),
  paymentMethod: z
    .string()
    .min(1, "পেমেন্ট মাধ্যম নির্বাচন করুন।"),
  date: z
    .string()
    .min(1, "খরচের তারিখ নির্বাচন করুন।")
    .refine((val) => !isNaN(Date.parse(val)), "সঠিক তারিখ নির্বাচন করুন।"),
  voucherNo: z
    .string()
    .trim()
    .max(50, "ভাউচার নম্বর সর্বোচ্চ ৫০ অক্ষরের হতে পারে।")
    .optional()
    .or(z.literal("")),
  note: z
    .string()
    .trim()
    .max(500, "নোট বা মন্তব্য সর্বোচ্চ ৫০০ অক্ষরের হতে পারে।")
    .optional()
    .or(z.literal("")),
  recordedBy: z
    .string()
    .trim()
    .max(100, "এন্ট্রিকারীর নাম সর্বোচ্চ ১০০ অক্ষরের হতে পারে।")
    .optional()
    .or(z.literal("")),
});

export type ExpenseInput = z.infer<typeof expenseSchema>;
