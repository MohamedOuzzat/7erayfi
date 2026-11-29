"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { PRODUCTS } from "@/data/products";
import { ProductCard } from "@/components/cards/ProductCard";
import { SectionTitle } from "@/components/ornaments/SectionTitle";
import type { Locale } from "@/types/craft";

export function FeaturedProductsSection() {
  const locale = useLocale() as Locale;
  const t = useTranslations("home");
  const featured = PRODUCTS.filter((p) => p.featured).slice(0, 6);

  return (
    <section className="relative border-y border-[var(--border-subtle)] bg-[var(--bg-sunken)]/55 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow={t("featuredEyebrow")}
          arabicAccent="كنوز السوق"
          title={t("featuredTitle")}
          subtitle={t("featuredSubtitle")}
        />

        <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/marketplace"
            className="inline-flex items-center gap-2.5 rounded-full border border-[var(--majorelle)] bg-[var(--bg-elevated)] px-7 py-3.5 text-sm font-semibold text-[var(--majorelle)] transition-all hover:bg-[var(--majorelle)] hover:text-white"
          >
            <span>{t("exploreAll")}</span>
            <ArrowRight className={`h-4 w-4 ${locale === "ar" ? "rotate-180" : ""}`} />
          </Link>
        </div>
      </div>
    </section>
  );
}
