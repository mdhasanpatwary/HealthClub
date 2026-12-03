import type { Metadata } from "next";
import { SITE_URL } from "@/lib/siteConfig";
import { buildCanonicalAlternates } from "@/lib/seo/openGraphHelper";

export const metadata: Metadata = {
  title: "অফলাইন মোড - হেলথ ক্লাব",
  description: "ইন্টারনেট সংযোগ বিচ্ছিন্ন অবস্থায় জরুরি হটলাইন, অ্যাম্বুলেন্স এবং সংরক্ষিত মেম্বার কার্ড তথ্য।",
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
    },
  },
  alternates: buildCanonicalAlternates(`${SITE_URL}/offline`),
};

export default function OfflineLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
