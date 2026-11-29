"use client";

import React from "react";
import Image from "next/image";
import { Heart, MapPin, ShoppingBag, Star } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { useCartFavorites } from "@/components/providers/CartFavoritesProvider";
import { TiltCard } from "@/components/motion/WowPrimitives";
import { ArchFrame } from "@/components/ornaments/ArchFrame";
import { getCityBySlug } from "@/data/cities";
import { getArtisanById } from "@/data/artisans";
import { formatMad, pickLocale } from "@/lib/utils";
import type { Locale, Product } from "@/types/craft";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const locale = useLocale() as Locale;
  const t = useTranslations("marketplace");
  const { addToCart, toggleFavorite, isFavorite } = useCartFavorites();

  const city = getCityBySlug(product.citySlug);
  const artisan = getArtisanById(product.artisanId);
  const saved = isFavorite(product.id);

  return (
    <TiltCard className="group flex h-full flex-col rounded-3xl border border-[var(--border-ornate)] bg-[var(--bg-elevated)] p-3.5 transition-shadow duration-300 hover:shadow-[0_20px_50px_-15px_rgba(31,63,191,0.22)]">
      {/* Arched Artwork Container */}
      <div className="relative">
        <Link href={`/products/${product.slug}`} className="block">
          <ArchFrame className="w-full" innerClassName="aspect-[4/4.6]">
            <Image
              src={product.images[0]}
              alt={pickLocale(product.title, locale)}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
          </ArchFrame>
        </Link>

        {/* Handmade in City Badge */}
        {city && (
          <div className="pointer-events-none absolute start-4 top-5 z-20 inline-flex items-center gap-1.5 rounded-full border border-[var(--gold)]/60 bg-[#0A1026]/80 px-3 py-1 text-[11px] font-medium text-[#F6EEDC] backdrop-blur-md">
            <MapPin className="h-3 w-3 text-[var(--gold)]" />
            <span>
              {t("handmadeIn")} {pickLocale(city.name, locale)}
            </span>
          </div>
        )}

        {/* Favorite Heart */}
        <button
          type="button"
          onClick={() => toggleFavorite(product.id)}
          aria-label={saved ? "Remove from saved" : "Save piece"}
          className="absolute end-4 top-5 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-ornate)] bg-[var(--bg-elevated)]/90 text-[var(--text-primary)] backdrop-blur-md transition-transform hover:scale-110"
        >
          <Heart
            className={`h-4 w-4 transition-colors ${
              saved ? "fill-[var(--terracotta)] text-[var(--terracotta)]" : ""
            }`}
          />
        </button>
      </div>

      {/* Product Info */}
      <div className="mt-4 flex flex-1 flex-col justify-between px-1 pb-1">
        <div>
          <div className="flex items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
            <span className="truncate font-medium text-[var(--terracotta)]">
              {artisan ? pickLocale(artisan.name, locale) : ""}
            </span>
            <span className="inline-flex shrink-0 items-center gap-1 font-semibold text-[var(--saffron)]">
              <Star className="h-3.5 w-3.5 fill-current" />
              {product.rating.toFixed(2)}
            </span>
          </div>

          <Link href={`/products/${product.slug}`} className="mt-1.5 block">
            <h3 className="font-display text-xl font-semibold leading-snug text-[var(--text-primary)] transition-colors group-hover:text-[var(--majorelle)]">
              {pickLocale(product.title, locale)}
            </h3>
          </Link>

          <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[var(--text-secondary)]">
            {pickLocale(product.subtitle, locale)}
          </p>
        </div>

        <div className="mt-4 flex items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-3">
          <div>
            <span className="text-lg font-bold text-[var(--text-primary)]">
              {formatMad(product.priceMad, locale)}
            </span>
            {product.compareAtMad && (
              <span className="ms-2 text-xs line-through text-[var(--text-muted)]">
                {formatMad(product.compareAtMad, locale)}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={() => addToCart(product, 1, t("addedToast"))}
            className="inline-flex items-center gap-1.5 rounded-full bg-[var(--majorelle)] px-3.5 py-2 text-xs font-semibold text-white transition-all hover:bg-[var(--majorelle-hover)] active:scale-95"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            <span>{t("quickAdd")}</span>
          </button>
        </div>
      </div>
    </TiltCard>
  );
}
