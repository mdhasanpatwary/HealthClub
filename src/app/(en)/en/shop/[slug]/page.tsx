import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ShieldCheck, Truck, RotateCcw, ArrowRight } from "lucide-react";
import { isMalformedSlug } from "@/lib/slugValidation";
import {
  getProductBySlugAction,
  getAllProductSlugsAction,
  getProductsAction,
} from "@/app/actions/productActions";
import { Badge } from "@/components/ui/badge";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { InlineLanguageLink } from "@/components/seo/InlineLanguageLink";
import { OrderButton } from "@/app/(bn)/shop/components/OrderButton";
import JsonLd from "@/components/seo/JsonLd";
import { getProductJsonLd } from "@/lib/seo/productSchema";
import { toAsciiDigits } from "@/lib/seo/bilingualProfileHelper";
import { SITE_URL, SITE_LOCALE_CONFIG } from "@/lib/siteConfig";
import { buildCanonicalAlternates } from "@/lib/seo/openGraphHelper";

export const revalidate = false;
export const dynamicParams = false;

interface EnProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = await getAllProductSlugsAction();
  return slugs.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: EnProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  if (isMalformedSlug(slug)) notFound();

  const product = await getProductBySlugAction(slug);
  if (!product) notFound();

  const bnUrl = `${SITE_URL}/shop/${product.slug}`;
  const enUrl = `${SITE_URL}/en/shop/${product.slug}`;
  const title = `${product.nameEn} - ৳${toAsciiDigits(String(product.price))} | Health Club Shop`;
  const description =
    product.descriptionEn ||
    `${product.nameEn} available at Health Club Medical Shop in Feni for ৳${toAsciiDigits(String(product.price))} with Cash on Delivery.`;

  return {
    title,
    description,
    alternates: buildCanonicalAlternates(enUrl, { bnUrl, enUrl }),
    openGraph: {
      title,
      description,
      url: enUrl,
      type: "website",
      locale: SITE_LOCALE_CONFIG.en.ogLocale,
      alternateLocale: [SITE_LOCALE_CONFIG.bn.ogLocale],
      images: [{ url: product.imageUrl, alt: product.nameEn }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [product.imageUrl],
    },
  };
}

export default async function EnglishProductDetailPage({ params }: EnProductPageProps) {
  const { slug } = await params;
  if (isMalformedSlug(slug)) notFound();

  const [product, allProducts] = await Promise.all([
    getProductBySlugAction(slug),
    getProductsAction(),
  ]);
  if (!product) notFound();

  const related = allProducts.filter((p) => p.slug !== product.slug).slice(0, 3);
  const jsonLd = getProductJsonLd(product);

  return (
    <div className="min-h-screen bg-background py-8 sm:py-12">
      <JsonLd data={jsonLd} />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/en" },
              { label: "Shop", href: "/en/shop" },
              { label: product.nameEn },
            ]}
          />
          <InlineLanguageLink href={`/shop/${product.slug}`} targetLocale="bn" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          <div className="relative aspect-square w-full rounded-3xl overflow-hidden border border-border/80 bg-muted">
            <Image
              src={product.imageUrl}
              alt={product.nameEn}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
              priority
            />
          </div>

          <div className="space-y-5">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="outline" className="text-xs font-semibold">
                {product.category}
              </Badge>
              <Badge
                className={
                  product.inStock
                    ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-0"
                    : "bg-rose-500/15 text-rose-700 border-0"
                }
              >
                {product.inStock ? "In Stock" : "Out of Stock"}
              </Badge>
            </div>

            <h1 className="font-heading text-2xl sm:text-3xl font-extrabold text-foreground leading-tight">
              {product.nameEn}
            </h1>

            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-extrabold text-primary font-mono">
                ৳{toAsciiDigits(String(product.price))}
              </span>
              {product.regularPrice && product.regularPrice > product.price && (
                <span className="text-base text-muted-foreground line-through font-mono">
                  ৳{toAsciiDigits(String(product.regularPrice))}
                </span>
              )}
            </div>

            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              {product.descriptionEn || product.descriptionBn}
            </p>

            <div className="pt-2">
              <OrderButton
                productSlug={product.slug}
                productName={product.nameEn}
                productPrice={product.price}
                inStock={product.inStock}
                size="lg"
                label="Order Now (Cash on Delivery)"
                className="w-full sm:w-auto px-8 rounded-2xl font-bold"
              />
            </div>

            <div className="grid grid-cols-3 gap-3 pt-4 border-t border-border/60 text-xs text-muted-foreground">
              <div className="flex items-center gap-1.5">
                <Truck className="h-4 w-4 text-primary shrink-0" />
                <span>Fast Delivery</span>
              </div>
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-primary shrink-0" />
                <span>Genuine Product</span>
              </div>
              <div className="flex items-center gap-1.5">
                <RotateCcw className="h-4 w-4 text-primary shrink-0" />
                <span>7-Day Support</span>
              </div>
            </div>
          </div>
        </div>

        {related.length > 0 && (
          <section className="space-y-4 pt-6 border-t border-border/60">
            <h2 className="font-heading text-xl font-bold text-foreground">More Medical Devices</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {related.map((item) => (
                <Link
                  key={item.id}
                  href={`/en/shop/${item.slug}`}
                  prefetch={false}
                  className="rounded-2xl border border-border/80 bg-card hover:border-primary/40 p-4 flex items-center justify-between gap-3 transition-colors"
                >
                  <div>
                    <h3 className="font-bold text-sm text-foreground line-clamp-1">{item.nameEn}</h3>
                    <p className="text-xs font-bold text-primary font-mono mt-0.5">
                      ৳{toAsciiDigits(String(item.price))}
                    </p>
                  </div>
                  <ArrowRight className="h-4 w-4 text-muted-foreground shrink-0" />
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
