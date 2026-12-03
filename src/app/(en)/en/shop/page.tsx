import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ShoppingBag, ShieldCheck, Truck, RotateCcw, MessageCircle, ArrowRight } from "lucide-react";
import { getProductsAction } from "@/app/actions/productActions";
import JsonLd from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Badge } from "@/components/ui/badge";
import { InlineLanguageLink } from "@/components/seo/InlineLanguageLink";
import { getProductCatalogJsonLd } from "@/lib/seo/productSchema";
import { toAsciiDigits } from "@/lib/seo/bilingualProfileHelper";
import {
  SITE_URL,
  SITE_LOCALE_CONFIG,
  DEFAULT_OG_IMAGES,
  DEFAULT_TWITTER_IMAGES,
} from "@/lib/siteConfig";
import { buildCanonicalAlternates } from "@/lib/seo/openGraphHelper";

export const dynamic = "force-static";
export const revalidate = false;

const PAGE_URL = `${SITE_URL}/en/shop`;
const BN_URL = `${SITE_URL}/shop`;
const TITLE = "Medical Equipment Shop in Feni | BP Machine, Glucometer & Nebulizer";
const DESC =
  "Order digital BP monitors, glucometers, nebulizers, pulse oximeters & home health devices in Feni with Cash on Delivery.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: buildCanonicalAlternates(PAGE_URL, { bnUrl: BN_URL, enUrl: PAGE_URL }),
  openGraph: {
    title: TITLE,
    description: DESC,
    url: PAGE_URL,
    siteName: "Health Club Feni",
    type: "website",
    locale: SITE_LOCALE_CONFIG.en.ogLocale,
    alternateLocale: [SITE_LOCALE_CONFIG.bn.ogLocale],
    images: DEFAULT_OG_IMAGES,
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESC,
    images: DEFAULT_TWITTER_IMAGES,
  },
};

export default async function EnglishShopPage() {
  const products = await getProductsAction();
  const jsonLd = getProductCatalogJsonLd(products);

  return (
    <div className="bg-muted/30 min-h-screen py-8 sm:py-12">
      <JsonLd data={jsonLd} />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/en" },
              { label: "Shop" },
            ]}
          />
          <InlineLanguageLink href="/shop" targetLocale="bn" />
        </div>

        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold border border-primary/20">
            <ShoppingBag className="h-3.5 w-3.5" />
            <span>Easy Manual Order Process</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
            Health Club Medical Equipment Shop
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            Order essential medical equipment and home healthcare devices directly via message with Cash on Delivery across Feni and Bangladesh.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-card border border-border/80 shadow-xs">
            <div className="h-10 w-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
              <MessageCircle className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-foreground">Direct Order</p>
              <p className="text-[11px] text-muted-foreground">No card needed</p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-card border border-border/80 shadow-xs">
            <div className="h-10 w-10 rounded-xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center shrink-0">
              <Truck className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-foreground">Cash on Delivery</p>
              <p className="text-[11px] text-muted-foreground">Feni &amp; Nationwide</p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-card border border-border/80 shadow-xs">
            <div className="h-10 w-10 rounded-xl bg-blue-500/10 text-blue-600 flex items-center justify-center shrink-0">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-foreground">Genuine Devices</p>
              <p className="text-[11px] text-muted-foreground">Quality checked</p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-card border border-border/80 shadow-xs">
            <div className="h-10 w-10 rounded-xl bg-amber-500/10 text-amber-600 flex items-center justify-center shrink-0">
              <RotateCcw className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-foreground">Easy Support</p>
              <p className="text-[11px] text-muted-foreground">Fast replacement</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {products.map((product) => (
            <Link
              key={product.id}
              href={`/en/shop/${product.slug}`}
              prefetch={false}
              className="group rounded-2xl border border-border/80 bg-card hover:border-primary/40 overflow-hidden flex flex-col justify-between transition-all shadow-xs"
            >
              <div>
                <div className="relative aspect-4/3 w-full bg-muted overflow-hidden">
                  <Image
                    src={product.imageUrl}
                    alt={product.nameEn}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {product.discountBadge && (
                    <Badge className="absolute top-3 left-3 bg-primary text-white border-0">
                      {product.discountBadge}
                    </Badge>
                  )}
                </div>
                <div className="p-5 space-y-2">
                  <h2 className="font-heading text-base sm:text-lg font-bold text-foreground group-hover:text-primary transition-colors line-clamp-2">
                    {product.nameEn}
                  </h2>
                  <p className="text-xs text-muted-foreground line-clamp-2">
                    {product.descriptionEn || product.descriptionBn}
                  </p>
                </div>
              </div>

              <div className="px-5 py-3.5 border-t border-border/60 flex items-center justify-between">
                <div className="flex items-baseline gap-2">
                  <span className="text-lg font-extrabold text-primary font-mono">
                    ৳{toAsciiDigits(String(product.price))}
                  </span>
                  {product.regularPrice && product.regularPrice > product.price && (
                    <span className="text-xs text-muted-foreground line-through font-mono">
                      ৳{toAsciiDigits(String(product.regularPrice))}
                    </span>
                  )}
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-primary">
                  Details
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
