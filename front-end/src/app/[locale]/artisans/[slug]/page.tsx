import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { ARTISANS, getArtisanBySlug } from "@/data/artisans";
import { getCityBySlug } from "@/data/cities";
import { PRODUCTS } from "@/data/products";
import { routing } from "@/i18n/routing";
import { ArtisanProfileClient } from "@/components/artisan/ArtisanProfileClient";
import { pickLocale } from "@/lib/utils";
import type { Locale } from "@/types/craft";

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    ARTISANS.map((a) => ({ locale, slug: a.slug }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const artisan = getArtisanBySlug(slug);
  if (!artisan) return {};
  const l = locale as Locale;
  return {
    title: pickLocale(artisan.name, l),
    description: pickLocale(artisan.quote, l),
  };
}

export default async function ArtisanProfilePage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const artisan = getArtisanBySlug(slug);
  if (!artisan) notFound();

  const city = getCityBySlug(artisan.citySlug);
  const products = PRODUCTS.filter((p) => p.artisanId === artisan.id);

  return <ArtisanProfileClient artisan={artisan} city={city} products={products} />;
}
