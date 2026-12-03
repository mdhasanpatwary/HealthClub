import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "প্রোফাইল নিশ্চিত করুন | Google Sign-In | Health Club",
  description: "গুগল অ্যাকাউন্টের মাধ্যমে আপনার হেলথ ক্লাব মেম্বারশিপ প্রোফাইল সম্পন্ন করুন।",
  robots: {
    index: false,
    follow: false,
  },
};

export default function GoogleCompleteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
