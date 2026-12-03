import type { Metadata } from "next";
import { SITE_URL, DEFAULT_OG_IMAGES, DEFAULT_TWITTER_IMAGES } from "@/lib/siteConfig";
import { buildCanonicalAlternates } from "@/lib/seo/openGraphHelper";

export const metadata: Metadata = {
  title: "ফ্রি সদস্য রেজিস্ট্রেশন - হেলথ ক্লাব ডিজিটাল কার্ড",
  description: "হেলথ ক্লাবের সদস্য হতে আজই ফ্রি রেজিস্ট্রেশন করুন এবং চিকিৎসায় ১০-২৫% ও প্রিমিয়ামে ১৫-৩০% পর্যন্ত নিশ্চিত ছাড় পান।",
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
    },
  },
  alternates: buildCanonicalAlternates(`${SITE_URL}/register`),
  openGraph: {
    title: "ফ্রি সদস্য রেজিস্ট্রেশন - হেলথ ক্লাব ডিজিটাল কার্ড",
    description: "হেলথ ক্লাবের সদস্য হতে আজই ফ্রি রেজিস্ট্রেশন করুন এবং চিকিৎসায় ১০-২৫% ও প্রিমিয়ামে ১৫-৩০% পর্যন্ত নিশ্চিত ছাড় পান।",
    url: `${SITE_URL}/register`,
    siteName: "হেলথ ক্লাব (Health Club)",
    type: "website",
    images: DEFAULT_OG_IMAGES,
  },
  twitter: {
    card: "summary_large_image",
    title: "ফ্রি সদস্য রেজিস্ট্রেশন - হেলথ ক্লাব ডিজিটাল কার্ড",
    description: "হেলথ ক্লাবের সদস্য হতে আজই ফ্রি রেজিস্ট্রেশন করুন এবং চিকিৎসায় ১০-২৫% ও প্রিমিয়ামে ১৫-৩০% পর্যন্ত নিশ্চিত ছাড় পান।",
    images: DEFAULT_TWITTER_IMAGES,
  },
};

export default function RegisterLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
