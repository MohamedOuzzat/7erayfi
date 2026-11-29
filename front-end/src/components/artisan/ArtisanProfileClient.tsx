"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Award, CheckCircle2, MapPin, MessageCircle, Star } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { ArchFrame } from "@/components/ornaments/ArchFrame";
import { ZelligePattern, ZelligeDivider } from "@/components/ornaments/ZelligePattern";
import { ProductCard } from "@/components/cards/ProductCard";
import { useCartFavorites } from "@/components/providers/CartFavoritesProvider";
import { orderService } from "@/services/orderService";
import { pickLocale } from "@/lib/utils";
import type { Artisan, CraftCity, Locale, Product } from "@/types/craft";

interface Props {
  artisan: Artisan;
  city?: CraftCity;
  products: Product[];
}

export function ArtisanProfileClient({ artisan, city, products }: Props) {
  const locale = useLocale() as Locale;
  const t = useTranslations("artisan");
  const { notify } = useCartFavorites();

  const [modalOpen, setModalOpen] = useState(false);
  const [messageText, setMessageText] = useState("");
  const [sent, setSent] = useState(false);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!messageText.trim()) return;
    await orderService.sendMessageToArtisan(artisan.id, messageText);
    setSent(true);
    setMessageText("");
    notify(t("messageSuccess"));
    setTimeout(() => {
      setModalOpen(false);
      setSent(false);
    }, 1100);
  };

  return (
    <div>
      {/* Cover Banner with Arch Portrait */}
      <section className="relative overflow-hidden border-b border-[var(--border-ornate)] bg-[#0E1738] py-16 text-[#F6EEDC] sm:py-20">
        <ZelligePattern variant="khatam" opacity={0.12} className="text-[#E7B94B]" />

        <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="mx-auto w-60 lg:col-span-4">
            <ArchFrame accentColor="#E7B94B" innerClassName="aspect-[5/6]">
              <Image
                src={artisan.avatar}
                alt={pickLocale(artisan.name, locale)}
                fill
                priority
                sizes="260px"
                className="object-cover"
              />
            </ArchFrame>
          </div>

          <div className="lg:col-span-8">
            <div className="flex flex-wrap items-center gap-3">
              {artisan.verified && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E7B94B]/50 bg-[#1A6B52]/40 px-3.5 py-1 text-xs font-semibold text-[#E7B94B]">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  {t("verifiedMaster")}
                </span>
              )}
              {city && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1 text-xs font-semibold">
                  <MapPin className="h-3.5 w-3.5 text-[#E7B94B]" />
                  {pickLocale(city.name, locale)}
                </span>
              )}
            </div>

            <h1 className="mt-4 font-display text-4xl font-semibold sm:text-6xl">
              {pickLocale(artisan.name, locale)}
            </h1>
            <p className="mt-2 text-lg text-[#E7B94B]">{pickLocale(artisan.title, locale)}</p>

            <blockquote className="mt-5 max-w-2xl border-s-2 border-[#E7B94B] ps-4 text-base italic text-[#D8CCB8]">
              “{pickLocale(artisan.quote, locale)}”
            </blockquote>

            <div className="mt-8 flex flex-wrap items-center gap-6">
              <div className="flex items-center gap-2">
                <Award className="h-5 w-5 text-[#E7B94B]" />
                <div>
                  <div className="text-xl font-bold">{artisan.yearsExperience}</div>
                  <div className="text-xs text-[#D8CCB8]">{t("experience")}</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Star className="h-5 w-5 fill-[#E7B94B] text-[#E7B94B]" />
                <div>
                  <div className="text-xl font-bold">{artisan.rating.toFixed(2)}</div>
                  <div className="text-xs text-[#D8CCB8]">
                    {t("rating")} ({artisan.reviewCount})
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className="ms-auto inline-flex items-center gap-2 rounded-full bg-[#E7B94B] px-6 py-3 text-sm font-bold text-[#0A1026] transition-transform hover:scale-105"
              >
                <MessageCircle className="h-4 w-4" />
                <span>{t("messageCta")}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Story, Specialties & Workshop Gallery */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="rounded-3xl border border-[var(--border-ornate)] bg-[var(--bg-elevated)] p-7 lg:col-span-7">
            <h2 className="font-display text-3xl font-semibold text-[var(--text-primary)]">
              {t("storyHeading")}
            </h2>
            <p className="mt-4 leading-relaxed text-[var(--text-secondary)]">
              {pickLocale(artisan.story, locale)}
            </p>

            <h3 className="mt-8 font-display text-2xl font-semibold text-[var(--text-primary)]">
              {t("specialtiesHeading")}
            </h3>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {artisan.specialties.map((spec, idx) => (
                <span
                  key={idx}
                  className="rounded-full border border-[var(--border-ornate)] bg-[var(--bg-primary)] px-4 py-1.5 text-xs font-semibold text-[var(--majorelle)]"
                >
                  {pickLocale(spec, locale)}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <h2 className="font-display text-3xl font-semibold text-[var(--text-primary)]">
              {t("workshopHeading")}
            </h2>
            <div className="mt-4 grid grid-cols-2 gap-4">
              {artisan.workshopImages.map((img, i) => (
                <ArchFrame key={i} innerClassName="aspect-[4/4.8]">
                  <Image
                    src={img}
                    alt={`${pickLocale(artisan.name, locale)} workshop`}
                    fill
                    sizes="280px"
                    className="object-cover"
                  />
                </ArchFrame>
              ))}
            </div>
          </div>
        </div>

        <ZelligeDivider className="my-14" />

        <h2 className="font-display text-3xl font-semibold text-[var(--text-primary)]">
          {t("piecesHeading")}
        </h2>
        <div className="mt-8 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {modalOpen && (
        <div className="fixed inset-0 z-[90] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-3xl border border-[var(--border-ornate)] bg-[var(--bg-elevated)] p-6 shadow-2xl">
            <h3 className="font-display text-2xl font-semibold text-[var(--text-primary)]">
              {t("messageModalTitle")} {pickLocale(artisan.name, locale)}
            </h3>
            {sent ? (
              <p className="mt-4 rounded-xl bg-[var(--emerald)]/15 p-4 text-sm font-semibold text-[var(--emerald)]">
                {t("messageSuccess")}
              </p>
            ) : (
              <form onSubmit={handleSend} className="mt-4 space-y-4">
                <textarea
                  rows={4}
                  required
                  value={messageText}
                  onChange={(e) => setMessageText(e.target.value)}
                  placeholder={t("messagePlaceholder")}
                  className="w-full rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-4 text-sm text-[var(--text-primary)] focus:border-[var(--majorelle)] focus:outline-none"
                />
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="rounded-full border border-[var(--border-subtle)] px-5 py-2 text-xs font-semibold text-[var(--text-secondary)]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="rounded-full bg-[var(--majorelle)] px-6 py-2 text-xs font-semibold text-white"
                  >
                    {t("messageSend")}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
