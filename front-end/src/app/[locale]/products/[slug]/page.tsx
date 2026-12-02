import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { PRODUCTS, getProductBySlug } from "@/data/products";
import { getArtisanById } from "@/data/artisans";
import { getCityBySlug } from "@/data/cities";
import { routing } from "@/i18n/routing";
import { ProductDetailClient } from "@/components/product/ProductDetailClient";
import { pickLocale } from "@/lib/utils";
import type { Locale } from "@/types/craft";

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    PRODUCTS.map((p) => ({ locale, slug: p.slug }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};
  const l = locale as Locale;
  return {
    title: pickLocale(product.title, l),
    description: pickLocale(product.subtitle, l),
    openGraph: {
      title: pickLocale(product.title, l),
      description: pickLocale(product.subtitle, l),
      images: product.images,
    },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const artisan = getArtisanById(product.artisanId);
  const city = getCityBySlug(product.citySlug);
  const related = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 3);
  const l = locale as Locale;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: pickLocale(product.title, l),
    description: pickLocale(product.subtitle, l),
    image: product.images,
    offers: {
      "@type": "Offer",
      priceCurrency: "MAD",
      price: product.priceMad,
      availability: "https://schema.org/InStock",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ProductDetailClient
        product={product}
        artisan={artisan}
        city={city}
        related={related}
      />
    </>
  );
}
