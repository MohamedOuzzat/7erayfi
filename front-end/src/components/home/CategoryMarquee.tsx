"use client";

import React from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { CRAFT_CATEGORIES } from "@/data/categories";
import { pickLocale } from "@/lib/utils";
import type { Locale } from "@/types/craft";

export function CategoryMarquee() {
  const locale = useLocale() as Locale;
  const t = useTranslations("home");

  const items = [...CRAFT_CATEGORIES, ...CRAFT_CATEGORIES];

  return (
    <section
      aria-label={t("marqueeLabel")}
      className="relative overflow-hidden border-b border-[var(--border-ornate)] bg-[var(--bg-dark-section)] py-5 text-[#F6EEDC]"
    >
      <div className="animate-marquee flex items-center gap-6">
        {items.map((cat, idx) => (
          <Link
            key={`${cat.slug}-${idx}`}
            href={`/categories/${cat.slug}`}
            className="group inline-flex items-center gap-3 rounded-full border border-[#E7B94B]/30 bg-white/5 px-5 py-2 transition-colors hover:border-[#E7B94B] hover:bg-white/10"
          >
            <span
              className="h-2.5 w-2.5 rotate-45"
              style={{ backgroundColor: cat.accentColor }}
              aria-hidden="true"
            />
            <span className="font-display text-lg font-medium tracking-wide">
              {pickLocale(cat.name, locale)}
            </span>
            <span className="font-arabic text-sm text-[#E7B94B]">
              {cat.arabicCalligraphy}
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
