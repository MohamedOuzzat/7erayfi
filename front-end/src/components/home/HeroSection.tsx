"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Coffee, Flame, Sparkles } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { ZelligePattern } from "@/components/ornaments/ZelligePattern";
import { ArchFrame } from "@/components/ornaments/ArchFrame";
import { LanternMotif } from "@/components/ornaments/LanternMotif";
import { MagneticButton } from "@/components/motion/WowPrimitives";
import { useCartFavorites } from "@/components/providers/CartFavoritesProvider";
import type { Locale } from "@/types/craft";

export function HeroSection() {
  const locale = useLocale() as Locale;
  const t = useTranslations("hero");
  const brand = useTranslations("brand");
  const { notify } = useCartFavorites();

  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [lanternLit, setLanternLit] = useState(true);
  const [teaPouring, setTeaPouring] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setMouse({ x, y });
  };

  const triggerTea = () => {
    setTeaPouring(true);
    notify(t("teaToast"));
    setTimeout(() => setTeaPouring(false), 1800);
  };

  return (
    <section
      onMouseMove={handleMouseMove}
      className="relative min-h-[90vh] overflow-hidden border-b border-[var(--border-ornate)] bg-[var(--bg-primary)] py-12 sm:py-16 lg:py-20"
    >
      {/* Mouse-reactive Zellige Background */}
      <ZelligePattern
        variant="khatam"
        opacity={0.075}
        mouseOffset={mouse}
        className="text-[var(--majorelle)]"
      />

      {/* Ambient radial saffron glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 start-1/3 h-96 w-96 rounded-full bg-[var(--gold)]/15 blur-3xl"
      />

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left / Start Editorial Copy */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          <div className="inline-flex items-center gap-3 rounded-full border border-[var(--border-ornate)] bg-[var(--bg-elevated)]/90 px-4 py-1.5 text-xs font-semibold tracking-[0.16em] uppercase text-[var(--terracotta)] shadow-sm">
            <Sparkles className="h-3.5 w-3.5 text-[var(--saffron)]" />
            <span>{t("eyebrow")}</span>
            <span className="font-arabic text-base tracking-normal text-[var(--majorelle)]">
              {brand("arabic")}
            </span>
          </div>

          <h1 className="mt-6 font-display text-5xl font-semibold leading-[1.04] tracking-tight text-[var(--text-primary)] sm:text-6xl lg:text-7xl">
            <span className="block">{t("headlineTop")}</span>
            <span className="mt-1 block bg-gradient-to-r from-[var(--majorelle)] via-[var(--terracotta)] to-[var(--saffron)] bg-clip-text text-transparent">
              {t("headlineAccent")}
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
            {t("subheadline")}
          </p>

          {/* CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <MagneticButton>
              <Link
                href="/marketplace"
                className="inline-flex items-center gap-2.5 rounded-full bg-[var(--majorelle)] px-7 py-4 text-sm font-semibold text-white shadow-[0_14px_34px_-10px_rgba(31,63,191,0.55)] transition-all hover:bg-[var(--majorelle-hover)]"
              >
                <span>{t("ctaPrimary")}</span>
                <ArrowRight
                  className={`h-4 w-4 ${locale === "ar" ? "rotate-180" : ""}`}
                />
              </Link>
            </MagneticButton>

            <a
              href="#artisans"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-ornate)] bg-[var(--bg-elevated)] px-6 py-4 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--majorelle)] hover:text-[var(--majorelle)]"
            >
              <span>{t("ctaSecondary")}</span>
            </a>
          </div>

          {/* Interactive Moroccan Hospitality Easter Eggs */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setLanternLit((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/80 px-3.5 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--saffron)] hover:text-[var(--text-primary)]"
            >
              <Flame
                className={`h-3.5 w-3.5 ${lanternLit ? "text-[var(--saffron)]" : "text-[var(--text-muted)]"}`}
              />
              <span>{t("lanternEgg")}</span>
            </button>

            <button
              type="button"
              onClick={triggerTea}
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/80 px-3.5 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--emerald)] hover:text-[var(--emerald)]"
            >
              <Coffee className="h-3.5 w-3.5 text-[var(--emerald)]" />
              <span>{t("teaEgg")}</span>
            </button>
          </div>

          {/* Stats Strip */}
          <div className="mt-10 grid max-w-lg grid-cols-3 gap-6 border-t border-[var(--border-ornate)] pt-6">
            <div>
              <div className="font-display text-3xl font-bold text-[var(--majorelle)]">120+</div>
              <div className="mt-0.5 text-xs text-[var(--text-muted)]">{t("statArtisans")}</div>
            </div>
            <div>
              <div className="font-display text-3xl font-bold text-[var(--terracotta)]">8</div>
              <div className="mt-0.5 text-xs text-[var(--text-muted)]">{t("statCities")}</div>
            </div>
            <div>
              <div className="font-display text-3xl font-bold text-[var(--emerald)]">100%</div>
              <div className="mt-0.5 text-xs text-[var(--text-muted)]">{t("statOrigin")}</div>
            </div>
          </div>
        </motion.div>

        {/* Right / End Grand Horseshoe Arch Scene */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-md lg:col-span-5"
        >
          <ArchFrame className="w-full" innerClassName="aspect-[4/5.2] bg-[#0B122B]">
            <div className="relative flex h-full w-full flex-col items-center justify-between p-6 text-[#F6EEDC]">
              <ZelligePattern variant="starburst" opacity={0.14} className="text-[#E7B94B]" />

              {/* Top glowing brass lantern suspended inside the arch */}
              <div className="relative z-10 -mt-6">
                <LanternMotif lit={lanternLit} size={115} />
              </div>

              {/* Tea Pouring Easter Egg Stream Animation */}
              {teaPouring && (
                <motion.div
                  initial={{ opacity: 0, y: -12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="relative z-20 flex flex-col items-center"
                >
                  <div className="h-14 w-1 rounded-full bg-gradient-to-b from-[#E7B94B] via-[#A3D9A5] to-transparent" />
                  <span className="mt-1 rounded-full bg-[#1A6B52]/90 px-3 py-1 text-[11px] font-semibold text-[#F6EEDC]">
                    Atay · براد أتاي
                  </span>
                </motion.div>
              )}

              {/* Bottom Arch Riad Caption */}
              <div className="relative z-10 w-full rounded-2xl border border-[#E7B94B]/30 bg-[#0A1026]/80 p-4 text-center backdrop-blur-md">
                <div className="font-arabic text-2xl text-[#E7B94B]">
                  دار الصناعة التقليدية
                </div>
                <p className="mt-1 text-xs tracking-[0.18em] uppercase text-[#D8CCB8]">
                  Fes · Marrakech · Safi · Essaouira
                </p>
              </div>
            </div>
          </ArchFrame>

          {/* Floating Zellige Badge */}
          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-4 -start-4 z-20 rounded-2xl border border-[var(--gold)]/70 bg-[var(--bg-elevated)] px-4 py-3 shadow-xl"
          >
            <div className="text-[11px] font-semibold uppercase tracking-wider text-[var(--terracotta)]">
              Fes el-Bali · Safi
            </div>
            <div className="font-display text-lg font-semibold text-[var(--text-primary)]">
              Hand-Signed Works
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
