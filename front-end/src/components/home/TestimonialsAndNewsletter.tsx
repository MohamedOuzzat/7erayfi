"use client";

import React, { useState } from "react";
import { Quote, Send, Star } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { SectionTitle } from "@/components/ornaments/SectionTitle";
import { MoucharabiehLattice } from "@/components/ornaments/MoucharabiehLattice";
import { ArabesqueCorners } from "@/components/ornaments/ArabesqueCorner";
import type { Locale } from "@/types/craft";

const TESTIMONIALS = [
  {
    author: "Leila Mansouri",
    role: { en: "Interior Architect · Casablanca", fr: "Architecte d'intérieur · Casablanca", ar: "مهندسة ديكور · الدار البيضاء" },
    quote: {
      en: "Sourcing directly from Maâlem Driss in Fes meant custom cobalt shades for our client's courtyard—no compromises, pure museum craft.",
      fr: "Commander directement chez Maâlem Driss à Fès nous a permis d'obtenir des nuances cobalt sur mesure pour un patio unique.",
      ar: "التعامل المباشر مع المعلم إدريس في فاس منحنا قطع زليج بألوان خاصة لرياض عميلنا بأعلى درجات الإتقان.",
    },
  },
  {
    author: "Julian Vance",
    role: { en: "Collector · London", fr: "Collectionneur · Londres", ar: "مقتني تحف · لندن" },
    quote: {
      en: "My Beni Ourain rug arrived with a signed atelier card from Lalla Fatima's cooperative. Knowing the hands behind it makes all the difference.",
      fr: "Mon tapis Beni Ouarain est arrivé accompagné d'une carte signée par la coopérative de Lalla Fatima. Incomparable.",
      ar: "وصلتني زربية بني وراين مرفقة ببطاقة موقعة من تعاونية للا فاطمة؛ معرفة الأيادي التي نسجتها تضيف قيمة روحية لا تقدر بثمن.",
    },
  },
  {
    author: "Sophia Benkirane",
    role: { en: "Boutique Riad Owner · Marrakech", fr: "Hôtelière · Marrakech", ar: "صاحبة رياض · مراكش" },
    quote: {
      en: "Every pierced brass lantern casts constellations across our riad arches. 7erayfi treats our artisans with the dignity they deserve.",
      fr: "Chaque lanterne ciselée projette des constellations sur nos arches. 7erayfi valorise enfin les artisans à leur juste valeur.",
      ar: "كل فانوس نحاسي ينشر نجوماً ضوئية في أرجاء الرياض. منصة حرفي تمنح الصانع المغربي التقدير الذي يستحقه.",
    },
  },
];

export function TestimonialsAndNewsletter() {
  const locale = useLocale() as Locale;
  const t = useTranslations("home");
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <>
      {/* Testimonials */}
      <section className="relative border-t border-[var(--border-subtle)] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow={t("testimonialsEyebrow")}
            arabicAccent="شهادات"
            title={t("testimonialsTitle")}
          />

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((item, idx) => (
              <article
                key={idx}
                className="relative rounded-3xl border border-[var(--border-ornate)] bg-[var(--bg-elevated)] p-7 shadow-sm"
              >
                <Quote className="h-8 w-8 text-[var(--saffron)]/45" />
                <div className="mt-3 flex gap-1 text-[var(--saffron)]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </div>
                <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                  “{item.quote[locale]}”
                </p>
                <div className="mt-6 border-t border-[var(--border-subtle)] pt-4">
                  <div className="font-display text-lg font-semibold text-[var(--text-primary)]">
                    {item.author}
                  </div>
                  <div className="text-xs text-[var(--text-muted)]">{item.role[locale]}</div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section with Moucharabieh Lattice */}
      <section className="relative py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-[2.25rem] border border-[var(--gold)]/45 bg-[#121C42] px-6 py-12 text-center text-[#F6EEDC] shadow-2xl sm:px-14 sm:py-16">
            <MoucharabiehLattice opacity={0.12} className="text-[#E7B94B]" />
            <ArabesqueCorners />

            <div className="relative z-10 mx-auto max-w-2xl">
              <span className="inline-block rounded-full border border-[#E7B94B]/40 bg-white/5 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#E7B94B]">
                {t("newsletterEyebrow")}
              </span>
              <h2 className="mt-4 font-display text-3xl font-semibold sm:text-5xl">
                {t("newsletterTitle")}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#D8CCB8] sm:text-base">
                {t("newsletterSubtitle")}
              </p>

              {subscribed ? (
                <div className="mt-8 rounded-2xl border border-[#E7B94B]/50 bg-[#1A6B52]/35 px-6 py-4 text-sm font-semibold text-[#F6EEDC]">
                  {t("newsletterSuccess")}
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
                >
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t("newsletterPlaceholder")}
                    className="flex-1 rounded-full border border-[#E7B94B]/40 bg-white/10 px-5 py-3.5 text-sm text-white placeholder:text-[#D8CCB8]/60 focus:border-[#E7B94B] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#E7B94B] px-6 py-3.5 text-sm font-bold text-[#0A1026] transition-transform hover:scale-[1.02]"
                  >
                    <span>{t("newsletterButton")}</span>
                    <Send className="h-4 w-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
