import type { Metadata } from "next";
import { ShoppingBag, ShieldCheck, Truck, RotateCcw, MessageCircle } from "lucide-react";
import { getProductsAction } from "@/app/actions/productActions";
import { ShopProductCatalog } from "./components/ShopProductCatalog";
import { SITE_URL, DEFAULT_OG_IMAGES, DEFAULT_TWITTER_IMAGES } from "@/lib/siteConfig";
import { buildCanonicalAlternates } from "@/lib/seo/openGraphHelper";
import JsonLd from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { getProductCatalogJsonLd } from "@/lib/seo/productSchema";

export const dynamic = "force-static";
export const revalidate = false; // Pure static SSG (on-demand revalidated on admin updates)

export const metadata: Metadata = {
  title: "মেডিকেল ইকুইপমেন্ট শপ ফেনী | Medical Shop in Feni",
  description:
    "হেলথ ক্লাব শপ (Medical Equipment Shop in Feni): ডিজিটাল বিপি মেশিন, গ্লুকোমিটার, নেবুলাইজার ও হোম হেলথ ডিভাইস অর্ডার করুন ক্যাশ অন ডেলিভারিতে।",
  keywords: [
    "Health Club Shop",
    "Medical Equipment Shop Feni",
    "মেডিকেল ইকুইপমেন্ট ফেনী",
    "বিপি মেশিন ফেনী",
    "নেবুলাইজার দাম",
    "গ্লুকোমিটার স্ট্রিপ",
    "মেডিকেল সামগ্রী অনলাইন",
    "Health Club Feni",
  ],
  alternates: buildCanonicalAlternates(`${SITE_URL}/shop`, {
    bnUrl: `${SITE_URL}/shop`,
    enUrl: `${SITE_URL}/en/shop`,
  }),
  openGraph: {
    title: "মেডিকেল ইকুইপমেন্ট শপ ফেনী | Medical Shop in Feni",
    description:
      "হেলথ ক্লাব শপ (Medical Equipment Shop in Feni): ডিজিটাল বিপি মেশিন, গ্লুকোমিটার, নেবুলাইজার ও হোম হেলথ ডিভাইস অর্ডার করুন ক্যাশ অন ডেলিভারিতে।",
    url: `${SITE_URL}/shop`,
    siteName: "Health Club",
    locale: "bn_BD",
    alternateLocale: ["en_BD"],
    type: "website",
    images: DEFAULT_OG_IMAGES,
  },
  twitter: {
    card: "summary_large_image",
    title: "মেডিকেল ইকুইপমেন্ট শপ ফেনী | Medical Shop in Feni",
    description:
      "হেলথ ক্লাব শপ (Medical Equipment Shop in Feni): ডিজিটাল বিপি মেশিন, গ্লুকোমিটার, নেবুলাইজার ও হোম হেলথ ডিভাইস অর্ডার করুন ক্যাশ অন ডেলিভারিতে।",
    images: DEFAULT_TWITTER_IMAGES,
  },
};

export default async function ShopPage() {
  const products = await getProductsAction();

  // Standardized Google-compliant Merchant listings Schema.org ItemList
  const jsonLd = getProductCatalogJsonLd(products);

  return (
    <>
      <JsonLd data={jsonLd} />

      <div className="bg-muted/30 min-h-screen py-8 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-8">
          {/* Breadcrumbs Navigation */}
          <Breadcrumbs
            items={[
              { label: "হোম", labelEn: "Home", href: "/" },
              { label: "শপ", labelEn: "Shop" },
            ]}
          />

          {/* Header Banner */}
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold border border-primary/20">
              <ShoppingBag className="h-3.5 w-3.5" />
              <span>সহজ ম্যানুয়াল অর্ডার প্রক্রিয়া</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
              হেলথ ক্লাব প্রোডাক্ট শপ{" "}
              <span className="block text-xl sm:text-2xl text-primary font-bold mt-1">
                (Medical Equipment & Health Products Shop in Feni)
              </span>
            </h1>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              জরুরি মেডিকেল ইকুইপমেন্ট ও হোম হেলথকেয়ার ডিভাইস সরাসরি ফেসবুক পেজে মেসেজ পাঠিয়ে অর্ডার করুন। কোনো কার্ড বা পেমেন্ট গেটওয়ের ঝামেলা নেই।
            </p>
          </div>

          {/* Trust Highlights */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-card border border-border/80 shadow-xs">
              <div className="h-10 w-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                <MessageCircle className="h-5 w-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-foreground">সরাসরি মেসেজে অর্ডার</h4>
                <p className="text-[11px] text-muted-foreground">লিংক পাঠিয়ে সহজেই বুক করুন</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-card border border-border/80 shadow-xs">
              <div className="h-10 w-10 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-foreground">অরিজিনাল ব্র্যান্ড</h4>
                <p className="text-[11px] text-muted-foreground">১০০% আসল প্রোডাক্টের নিশ্চয়তা</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-card border border-border/80 shadow-xs">
              <div className="h-10 w-10 rounded-xl bg-sky-500/10 text-sky-600 dark:text-sky-400 flex items-center justify-center shrink-0">
                <RotateCcw className="h-5 w-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-foreground">ওয়ারেন্টি সাপোর্ট</h4>
                <p className="text-[11px] text-muted-foreground">৭ দিনের রিপ্লেসমেন্ট সুবিধা</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-card border border-border/80 shadow-xs">
              <div className="h-10 w-10 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
                <Truck className="h-5 w-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-foreground">ক্যাশ অন ডেলিভারি</h4>
                <p className="text-[11px] text-muted-foreground">পণ্য হাতে পেয়ে মূল্য পরিশোধ</p>
              </div>
            </div>
          </div>

          {/* Interactive Products Catalog with Search, Category Filter, and Pagination */}
          <ShopProductCatalog initialProducts={products} />
        </div>
      </div>
    </>
  );
}
