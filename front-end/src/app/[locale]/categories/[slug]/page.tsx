import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { CRAFT_CATEGORIES, getCategoryBySlug } from "@/data/categories";
import { PRODUCTS } from "@/data/products";
import { ARTISANS } from "@/data/artisans";
import { routing } from "@/i18n/routing";
import { ZelligePattern, ZelligeDivider } from "@/components/ornaments/ZelligePattern";
import { ArchFrame } from "@/components/ornaments/ArchFrame";
import { ProductCard } from "@/components/cards/ProductCard";
import { ArtisanCard } from "@/components/cards/ArtisanCard";
import { pickLocale } from "@/lib/utils";
import type { Locale } from "@/types/craft";

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    CRAFT_CATEGORIES.map((c) => ({ locale, slug: c.slug }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const cat = getCategoryBySlug(slug);
  if (!cat) return {};
  const l = locale as Locale;
  return {
    title: pickLocale(cat.name, l),
    description: pickLocale(cat.tagline, l),
  };
}

export default async function CategoryDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const typedLocale = locale as Locale;
  const category = getCategoryBySlug(slug);
  if (!category) notFound();

  const t = await getTranslations("categoriesPage");
  const products = PRODUCTS.filter((p) => p.categorySlug === category.slug);
  const artisans = ARTISANS.filter((a) => a.categorySlug === category.slug);

  return (
    <div>
      {/* Bespoke Category Header Banner with its own accent color & pattern */}
      <section
        className="relative overflow-hidden border-b border-[var(--border-ornate)] py-16 text-[#F6EEDC] sm:py-24"
        style={{
          background: `linear-gradient(135deg, ${category.accentColor} 0%, #0A1026 85%)`,
        }}
      >
        <ZelligePattern
          variant={category.patternVariant}
          opacity={0.14}
          className="text-[#E7B94B]"
        />

        <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#E7B94B]/50 bg-black/25 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#E7B94B]">
              <span>{t("originLabel")}:</span>
              <span>{pickLocale(category.heritageOrigin, typedLocale)}</span>
            </span>

            <div className="mt-4 font-arabic text-3xl text-[#E7B94B]">
              {category.arabicCalligraphy}
            </div>

            <h1 className="mt-2 font-display text-4xl font-semibold sm:text-6xl">
              {pickLocale(category.name, typedLocale)}
            </h1>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#F6EEDC]/85 sm:text-lg">
              {pickLocale(category.description, typedLocale)}
            </p>
          </div>

          <div className="mx-auto w-full max-w-xs lg:col-span-5">
            <ArchFrame accentColor="#E7B94B" innerClassName="aspect-[4/4.8]">
              <Image
                src={category.image}
                alt={pickLocale(category.name, typedLocale)}
                fill
                sizes="360px"
                className="object-cover"
              />
            </ArchFrame>
          </div>
        </div>
      </section>

      {/* Filtered Creations */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {artisans.length > 0 && (
          <>
            <ZelligeDivider className="my-14" />
            <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {artisans.map((artisan) => (
                <ArtisanCard key={artisan.id} artisan={artisan} />
              ))}
            </div>
          </>
        )}
      </section>
    </div>
  );
}
