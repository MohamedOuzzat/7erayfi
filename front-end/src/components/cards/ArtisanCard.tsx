"use client";

import React from "react";
import Image from "next/image";
import { Award, MapPin, Star } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { ArchFrame } from "@/components/ornaments/ArchFrame";
import { ArabesqueCorners } from "@/components/ornaments/ArabesqueCorner";
import { getCityBySlug } from "@/data/cities";
import { pickLocale } from "@/lib/utils";
import type { Artisan, Locale } from "@/types/craft";

export function ArtisanCard({ artisan }: { artisan: Artisan }) {
  const locale = useLocale() as Locale;
  const t = useTranslations("product");
  const city = getCityBySlug(artisan.citySlug);

  return (
    <Link
      href={`/artisans/${artisan.slug}`}
      className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-[var(--border-ornate)] bg-[var(--bg-elevated)] p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-arch)]"
    >
      <ArabesqueCorners className="opacity-65 transition-opacity group-hover:opacity-100" />

      <div className="mx-auto w-44">
        <ArchFrame className="w-full" innerClassName="aspect-[5/6]">
          <Image
            src={artisan.avatar}
            alt={pickLocale(artisan.name, locale)}
            fill
            sizes="180px"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </ArchFrame>
      </div>

      <div className="mt-5 flex flex-1 flex-col items-center text-center">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-[var(--terracotta-soft)] px-3 py-1 text-[11px] font-semibold text-[var(--terracotta)]">
          <Award className="h-3.5 w-3.5" />
          <span>
            {artisan.yearsExperience} {t("yearsExp")}
          </span>
        </div>

        <h3 className="mt-3 font-display text-2xl font-semibold text-[var(--text-primary)] group-hover:text-[var(--majorelle)]">
          {pickLocale(artisan.name, locale)}
        </h3>
        <p className="mt-1 text-xs font-medium text-[var(--text-secondary)]">
          {pickLocale(artisan.title, locale)}
        </p>

        <blockquote className="mt-3 line-clamp-2 text-xs italic leading-relaxed text-[var(--text-muted)]">
          “{pickLocale(artisan.quote, locale)}”
        </blockquote>

        <div className="mt-auto flex w-full items-center justify-between border-t border-[var(--border-subtle)] pt-3.5 text-xs text-[var(--text-secondary)] mt-4">
          <span className="inline-flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5 text-[var(--majorelle)]" />
            {city ? pickLocale(city.name, locale) : artisan.citySlug}
          </span>
          <span className="inline-flex items-center gap-1 font-semibold text-[var(--saffron)]">
            <Star className="h-3.5 w-3.5 fill-current" />
            {artisan.rating.toFixed(2)} ({artisan.reviewCount})
          </span>
        </div>
      </div>
    </Link>
  );
}
