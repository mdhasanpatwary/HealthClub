import type { Metadata } from "next";
import { DEFAULT_OG_IMAGES, DEFAULT_TWITTER_IMAGES } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "ডিজিটাল মেম্বারশিপ কার্ড ভেরিফিকেশন - হেলথ ক্লাব",
  description: "হেলথ ক্লাব ডিজিটাল মেম্বারশিপ কার্ডের সত্যতা, মেয়াদ এবং স্ট্যাটাস তাৎক্ষণিকভাবে যাচাই করুন।",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
    },
  },
  openGraph: {
    title: "সদস্যতা যাচাই - হেলথ ক্লাব",
    description: "হেলথ ক্লাব মেম্বারশিপ কার্ড যাচাইকরণ সিস্টেম।",
    siteName: "হেলথ ক্লাব (Health Club)",
    type: "website",
    images: DEFAULT_OG_IMAGES,
  },
  twitter: {
    card: "summary_large_image",
    title: "সদস্যতা যাচাই - হেলথ ক্লাব",
    description: "হেলথ ক্লাব মেম্বারশিপ কার্ড যাচাইকরণ সিস্টেম।",
    images: DEFAULT_TWITTER_IMAGES,
  },
};

export default function VerifyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}


