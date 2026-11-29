"use client";

import React, { useState } from "react";
import { ArrowRight, Compass, MapPin } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { CRAFT_CITIES } from "@/data/cities";
import { SectionTitle } from "@/components/ornaments/SectionTitle";
import { ArabesqueCorners } from "@/components/ornaments/ArabesqueCorner";
import { pickLocale } from "@/lib/utils";
import type { CraftCity, Locale } from "@/types/craft";

export function MoroccoJourneyMap() {
  const locale = useLocale() as Locale;
  const t = useTranslations("home");
  const [selectedCity, setSelectedCity] = useState<CraftCity>(CRAFT_CITIES[0]);

  return (
    <section id="journey" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow={t("journeyEyebrow")}
          arabicAccent="خريطة المغرب"
          title={t("journeyTitle")}
          subtitle={t("journeySubtitle")}
        />

        <div className="mt-12 grid items-center gap-8 lg:grid-cols-12">
          {/* Interactive Stylized Map of Morocco */}
          <div className="relative overflow-hidden rounded-3xl border border-[var(--border-ornate)] bg-[#0D1533] p-6 text-[#F6EEDC] shadow-[var(--shadow-arch)] lg:col-span-7">
            <ArabesqueCorners />

            <div className="mb-3 flex items-center justify-between text-xs uppercase tracking-[0.2em] text-[#E7B94B]">
              <span className="inline-flex items-center gap-1.5">
                <Compass className="h-4 w-4" />
                Royaume du Maroc
              </span>
              <span className="font-arabic text-base tracking-normal">المملكة المغربية</span>
            </div>

            <svg
              viewBox="0 0 400 420"
              className="mx-auto h-auto w-full max-w-[440px]"
              role="img"
              aria-label="Interactive Craft Map of Morocco"
            >
              <defs>
                <radialGradient id="moroccoGlow" cx="50%" cy="45%" r="55%">
                  <stop offset="0%" stopColor="#1F3FBF" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="#0A1026" stopOpacity="0" />
                </radialGradient>
              </defs>
              <rect width="400" height="420" fill="url(#moroccoGlow)" />

              {/* Stylized Silhouette of Morocco (Northern Peninsula -> Atlantic Coast -> Atlas -> Sahara) */}
              <path
                d="M210 22 L248 26 L282 44 L318 68 L338 118 L342 162 L308 198 L286 238 L244 268 L192 296 L154 334 L118 378 L64 402 L48 386 L78 338 L94 275 L102 222 L120 176 L146 130 L176 82 L198 42 Z"
                fill="#18244D"
                stroke="#E7B94B"
                strokeWidth="2.2"
                strokeLinejoin="round"
              />

              {/* Atlas Mountain Ridge decorative strokes */}
              <path
                d="M140 250 Q205 205 280 155"
                stroke="#C45A3B"
                strokeWidth="2"
                strokeDasharray="5 5"
                fill="none"
                opacity="0.7"
              />

              {/* Clickable City Markers */}
              {CRAFT_CITIES.map((city) => {
                const isSelected = selectedCity.slug === city.slug;
                return (
                  <g
                    key={city.slug}
                    onClick={() => setSelectedCity(city)}
                    className="cursor-pointer"
                    role="button"
                    tabIndex={0}
                    aria-label={pickLocale(city.name, locale)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setSelectedCity(city);
                      }
                    }}
                  >
                    {isSelected && (
                      <circle
                        cx={city.mapPoint.x}
                        cy={city.mapPoint.y}
                        r="18"
                        fill={city.accentColor}
                        fillOpacity="0.35"
                      >
                        <animate
                          attributeName="r"
                          values="13;21;13"
                          dur="2.2s"
                          repeatCount="indefinite"
                        />
                      </circle>
                    )}
                    <circle
                      cx={city.mapPoint.x}
                      cy={city.mapPoint.y}
                      r={isSelected ? 8.5 : 6}
                      fill={isSelected ? "#E7B94B" : city.accentColor}
                      stroke="#FAF4E6"
                      strokeWidth="2"
                    />
                    <text
                      x={city.mapPoint.x + (city.mapPoint.x > 220 ? 12 : -12)}
                      y={city.mapPoint.y + 4}
                      textAnchor={city.mapPoint.x > 220 ? "start" : "end"}
                      fill={isSelected ? "#E7B94B" : "#E5DCCB"}
                      fontSize={isSelected ? "13" : "11"}
                      fontWeight={isSelected ? "700" : "500"}
                    >
                      {pickLocale(city.name, locale)}
                    </text>
                  </g>
                );
              })}
            </svg>

            {/* Quick City Selector Pills below map */}
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              {CRAFT_CITIES.map((city) => (
                <button
                  key={city.slug}
                  type="button"
                  onClick={() => setSelectedCity(city)}
                  className={`rounded-full px-3 py-1 text-xs font-semibold transition-all ${
                    selectedCity.slug === city.slug
                      ? "bg-[#E7B94B] text-[#0A1026]"
                      : "border border-white/15 bg-white/5 text-[#D8CCB8] hover:border-[#E7B94B]/60"
                  }`}
                >
                  {pickLocale(city.name, locale)}
                </button>
              ))}
            </div>
          </div>

          {/* Selected City Detail Card */}
          <div className="relative rounded-3xl border border-[var(--border-ornate)] bg-[var(--bg-elevated)] p-7 shadow-[var(--shadow-arch)] lg:col-span-5">
            <div className="flex items-center justify-between gap-2">
              <span
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold text-white"
                style={{ backgroundColor: selectedCity.accentColor }}
              >
                <MapPin className="h-3.5 w-3.5" />
                {pickLocale(selectedCity.region, locale)}
              </span>
              <span className="text-xs font-semibold text-[var(--text-muted)]">
                {selectedCity.artisanCount} {t("artisansInCity")}
              </span>
            </div>

            <h3 className="mt-4 font-display text-4xl font-semibold text-[var(--text-primary)]">
              {pickLocale(selectedCity.name, locale)}
            </h3>

            <p className="mt-2 text-sm font-semibold text-[var(--terracotta)]">
              {pickLocale(selectedCity.tagline, locale)}
            </p>

            <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
              {pickLocale(selectedCity.description, locale)}
            </p>

            <div className="mt-6 space-y-2">
              {selectedCity.famousFor.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 px-3.5 py-2.5 text-sm font-medium text-[var(--text-primary)]"
                >
                  <span
                    className="h-2 w-2 rotate-45"
                    style={{ backgroundColor: selectedCity.accentColor }}
                    aria-hidden="true"
                  />
                  <span>{pickLocale(item, locale)}</span>
                </div>
              ))}
            </div>

            <Link
              href={`/marketplace?city=${selectedCity.slug}`}
              className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--majorelle)] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--majorelle-hover)]"
            >
              <span>
                {t("viewCityPieces")} {pickLocale(selectedCity.name, locale)}
              </span>
              <ArrowRight className={`h-4 w-4 ${locale === "ar" ? "rotate-180" : ""}`} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
