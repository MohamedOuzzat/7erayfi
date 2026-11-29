"use client";

import React, { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { ARTISANS } from "@/data/artisans";
import { ArtisanCard } from "@/components/cards/ArtisanCard";
import { SectionTitle } from "@/components/ornaments/SectionTitle";
import type { Locale } from "@/types/craft";

export function ArtisanCarousel() {
  const locale = useLocale() as Locale;
  const t = useTranslations("home");
  const railRef = useRef<HTMLDivElement>(null);

  const scrollByAmount = (direction: "prev" | "next") => {
    if (!railRef.current) return;
    const isRtl = locale === "ar";
    const factor = direction === "next" ? 1 : -1;
    const delta = (isRtl ? -factor : factor) * 360;
    railRef.current.scrollBy({ left: delta, behavior: "smooth" });
  };

  return (
    <section id="artisans" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionTitle
            align="start"
            eyebrow={t("artisansEyebrow")}
            arabicAccent="المعلمون"
            title={t("artisansTitle")}
            subtitle={t("artisansSubtitle")}
          />

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => scrollByAmount("prev")}
              aria-label="Previous artisans"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-ornate)] bg-[var(--bg-elevated)] text-[var(--text-primary)] transition-colors hover:border-[var(--majorelle)] hover:text-[var(--majorelle)]"
            >
              <ChevronLeft className={`h-5 w-5 ${locale === "ar" ? "rotate-180" : ""}`} />
            </button>
            <button
              type="button"
              onClick={() => scrollByAmount("next")}
              aria-label="Next artisans"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-ornate)] bg-[var(--bg-elevated)] text-[var(--text-primary)] transition-colors hover:border-[var(--majorelle)] hover:text-[var(--majorelle)]"
            >
              <ChevronRight className={`h-5 w-5 ${locale === "ar" ? "rotate-180" : ""}`} />
            </button>
          </div>
        </div>

        <div
          ref={railRef}
          className="mt-10 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {ARTISANS.map((artisan) => (
            <div
              key={artisan.id}
              className="w-[85%] shrink-0 snap-start sm:w-[46%] lg:w-[31%]"
            >
              <ArtisanCard artisan={artisan} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
