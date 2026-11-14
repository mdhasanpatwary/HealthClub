import type { Metadata } from "next";
import { SITE_URL, DEFAULT_OG_IMAGES, DEFAULT_TWITTER_IMAGES } from "@/lib/siteConfig";
import JsonLd from "@/components/seo/JsonLd";
import { InstallAppClient } from "./components/InstallAppClient";

export const revalidate = false; // Pure static SSG (zero ISR writes)

export const metadata: Metadata = {
  title: "হেলথ ক্লাব অ্যাপ ইনস্টল ও ডাউনলোড | Install Health Club App Feni [১০-৩০% মেম্বার ছাড়]",
  description:
    "ফেনীর পার্টনার হাসপাতাল ও ল্যাব টেস্টে ১০-৩০% মেম্বার ছাড় পেতে ইনস্টল করুন হেলথ ক্লাব মোবাইল অ্যাপ (Health Club App Feni)। Android ও iPhone ইনস্টল গাইড।",
  alternates: {
    canonical: `${SITE_URL}/install`,
  },
  openGraph: {
    title: "হেলথ ক্লাব অ্যাপ ইনস্টল ও ডাউনলোড | Install Health Club App Feni [১০-৩০% মেম্বার ছাড়]",
    description:
      "ফেনীর পার্টনার হাসপাতাল ও ল্যাব টেস্টে ১০-৩০% মেম্বার ছাড় পেতে ইনস্টল করুন হেলথ ক্লাব মোবাইল অ্যাপ (Health Club App Feni)। Android ও iPhone ইনস্টল গাইড।",
    url: `${SITE_URL}/install`,
    siteName: "হেলথ ক্লাব (Health Club)",
    locale: "bn_BD",
    type: "website",
    images: DEFAULT_OG_IMAGES,
  },
  twitter: {
    card: "summary_large_image",
    title: "হেলথ ক্লাব অ্যাপ ইনস্টল ও ডাউনলোড | Install Health Club App Feni",
    description:
      "ফেনীর পার্টনার হাসপাতাল ও ল্যাব টেস্টে ১০-৩০% মেম্বার ছাড় পেতে ইনস্টল করুন হেলথ ক্লাব মোবাইল অ্যাপ (Health Club App Feni)।",
    images: DEFAULT_TWITTER_IMAGES,
  },
};

export default function InstallPage() {
  const jsonLdData = [
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: "হেলথ ক্লাব (Health Club Feni)",
      operatingSystem: "Android, iOS, Windows, macOS",
      applicationCategory: "HealthApplication",
      url: `${SITE_URL}/install`,
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "BDT",
      },
      description:
        "ফেনীর সেরা পার্টনার হাসপাতাল ও ডায়াগনস্টিক ল্যাবে ১০-৩০% মেম্বার ছাড় পেতে হেলথ ক্লাব মোবাইল অ্যাপ।",
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "হোম",
          item: SITE_URL,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "অ্যাপ ইনস্টল",
          item: `${SITE_URL}/install`,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "পূর্বে অ্যাপ ইনস্টলের পপআপ কেটে দিলে আবার কীভাবে ইনস্টল করব?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "আপনি যেকোনো সময় এই পেইজে (healthclubfeni.com/install) এসে 'অ্যাপ ইনস্টল করুন' বাটনে ক্লিক করলেই অ্যাপটি ইনস্টল হয়ে যাবে। অথবা ক্রোম ব্রাউজারের ৩-ডট মেনু বা Safari-এর শেয়ার অপশন থেকে 'Add to Home Screen' চাপলেই পুনরায় ইনস্টল করতে পারবেন।",
          },
        },
        {
          "@type": "Question",
          name: "অ্যাপটির সাইজ কত? আমার ফোনের মেমোরি কি বেশি লাগবে?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "হেলথ ক্লাব অ্যাপটি একটি আধুনিক প্রগ্রেসিভ ওয়েব অ্যাপ (PWA)। এর সাইজ ২ মেগাবাইটেরও কম! এটি আপনার ফোনে কোনো ভারী স্পেস বা স্টোরেজ দখল করে না।",
          },
        },
      ],
    },
  ];

  return (
    <>
      <JsonLd data={jsonLdData} />
      <InstallAppClient />
    </>
  );
}

