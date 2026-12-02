"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  ArrowLeft,
  CheckCircle2,
  Heart,
  MapPin,
  MessageCircle,
  Package,
  Ruler,
  Scale,
  ShoppingBag,
  Star,
  ZoomIn,
} from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { useCartFavorites } from "@/components/providers/CartFavoritesProvider";
import { ArchFrame } from "@/components/ornaments/ArchFrame";
import { ZelligeDivider } from "@/components/ornaments/ZelligePattern";
import { ProductCard } from "@/components/cards/ProductCard";
import { orderService } from "@/services/orderService";
import { formatMad, pickLocale } from "@/lib/utils";
import type { Artisan, CraftCity, Locale, Product } from "@/types/craft";

interface Props {
  product: Product;
  artisan?: Artisan;
  city?: CraftCity;
  related: Product[];
}

export function ProductDetailClient({ product, artisan, city, related }: Props) {
  const locale = useLocale() as Locale;
  const t = useTranslations("product");
  const tm = useTranslations("marketplace");
  const ta = useTranslations("artisan");
  const { addToCart, toggleFavorite, isFavorite, notify } = useCartFavorites();

  const [activeImage, setActiveImage] = useState(0);
  const [zoomOrigin, setZoomOrigin] = useState<{ x: number; y: number } | null>(null);
  const [justAdded, setJustAdded] = useState(false);

  const [messageOpen, setMessageOpen] = useState(false);
  const [messageText, setMessageText] = useState("");
  const [messageSent, setMessageSent] = useState(false);

  const saved = isFavorite(product.id);

  const handleAcquire = () => {
    addToCart(product, 1, tm("addedToast"));
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1200);
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!artisan || !messageText.trim()) return;
    await orderService.sendMessageToArtisan(artisan.id, messageText);
    setMessageSent(true);
    setMessageText("");
    notify(ta("messageSuccess"));
    setTimeout(() => {
      setMessageOpen(false);
      setMessageSent(false);
    }, 1100);
  };

  return (
    <div className="py-10 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/marketplace"
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)] hover:text-[var(--majorelle)]"
        >
          <ArrowLeft className={`h-4 w-4 ${locale === "ar" ? "rotate-180" : ""}`} />
          <span>{t("backToMarket")}</span>
        </Link>

        {/* Main Gallery + Buy Box */}
        <div className="mt-8 grid gap-10 lg:grid-cols-12">
          {/* Gallery */}
          <div className="lg:col-span-6">
            <div
              onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                setZoomOrigin({
                  x: ((e.clientX - rect.left) / rect.width) * 100,
                  y: ((e.clientY - rect.top) / rect.height) * 100,
                });
              }}
              onMouseLeave={() => setZoomOrigin(null)}
              className="relative cursor-zoom-in"
            >
              <ArchFrame innerClassName="aspect-[4/4.6]">
                <Image
                  src={product.images[activeImage]}
                  alt={pickLocale(product.title, locale)}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-300"
                  style={
                    zoomOrigin
                      ? {
                          transform: "scale(1.65)",
                          transformOrigin: `${zoomOrigin.x}% ${zoomOrigin.y}%`,
                        }
                      : undefined
                  }
                />
              </ArchFrame>
              <span className="pointer-events-none absolute bottom-5 end-5 z-20 inline-flex items-center gap-1.5 rounded-full bg-black/60 px-3 py-1 text-[11px] text-white backdrop-blur-sm">
                <ZoomIn className="h-3.5 w-3.5 text-[var(--gold)]" />
                Zoom
              </span>
            </div>

            {product.images.length > 1 && (
              <div className="mt-4 flex gap-3">
                {product.images.map((src, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveImage(idx)}
                    className={`relative h-20 w-16 overflow-hidden rounded-t-full rounded-b-lg border-2 transition-all ${
                      activeImage === idx
                        ? "border-[var(--majorelle)] scale-105"
                        : "border-[var(--border-subtle)] opacity-70 hover:opacity-100"
                    }`}
                  >
                    <Image src={src} alt="" fill sizes="80px" className="object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Details */}
          <div className="lg:col-span-6">
            <div className="flex flex-wrap items-center gap-3">
              {city && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--terracotta-soft)] px-3.5 py-1 text-xs font-semibold text-[var(--terracotta)]">
                  <MapPin className="h-3.5 w-3.5" />
                  {tm("handmadeIn")} {pickLocale(city.name, locale)}
                </span>
              )}
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--saffron)]">
                <Star className="h-4 w-4 fill-current" />
                {product.rating.toFixed(2)} ({product.reviewCount})
              </span>
            </div>

            <h1 className="mt-4 font-display text-4xl font-semibold leading-tight text-[var(--text-primary)] sm:text-5xl">
              {pickLocale(product.title, locale)}
            </h1>
            <p className="mt-2 text-base text-[var(--text-secondary)]">
              {pickLocale(product.subtitle, locale)}
            </p>

            <div className="mt-6 flex items-baseline gap-3">
              <span className="font-display text-4xl font-bold text-[var(--majorelle)]">
                {formatMad(product.priceMad, locale)}
              </span>
              {product.compareAtMad && (
                <span className="text-lg line-through text-[var(--text-muted)]">
                  {formatMad(product.compareAtMad, locale)}
                </span>
              )}
              <span className="ms-auto rounded-full bg-[var(--emerald)]/12 px-3 py-1 text-xs font-semibold text-[var(--emerald)]">
                {product.inStock} {t("inStock")}
              </span>
            </div>

            {/* Specs Grid */}
            <div className="mt-7 grid gap-3 rounded-2xl border border-[var(--border-ornate)] bg-[var(--bg-elevated)] p-5 sm:grid-cols-2">
              <div className="flex items-start gap-3">
                <Package className="mt-0.5 h-4 w-4 shrink-0 text-[var(--terracotta)]" />
                <div>
                  <div className="text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                    {t("material")}
                  </div>
                  <div className="text-sm font-medium text-[var(--text-primary)]">
                    {pickLocale(product.material, locale)}
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Ruler className="mt-0.5 h-4 w-4 shrink-0 text-[var(--majorelle)]" />
                <div>
                  <div className="text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                    {t("dimensions")}
                  </div>
                  <div className="text-sm font-medium text-[var(--text-primary)]">
                    {product.dimensions}
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Scale className="mt-0.5 h-4 w-4 shrink-0 text-[var(--saffron)]" />
                <div>
                  <div className="text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                    {t("weight")}
                  </div>
                  <div className="text-sm font-medium text-[var(--text-primary)]">
                    {product.weight}
                  </div>
                </div>
              </div>
              {city && (
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--emerald)]" />
                  <div>
                    <div className="text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                      {t("origin")}
                    </div>
                    <div className="text-sm font-medium text-[var(--text-primary)]">
                      {pickLocale(city.name, locale)}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Actions */}
            <div className="mt-7 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handleAcquire}
                className="flex flex-1 items-center justify-center gap-2.5 rounded-full bg-[var(--majorelle)] px-7 py-4 text-sm font-semibold text-white shadow-lg transition-all hover:bg-[var(--majorelle-hover)] active:scale-95"
              >
                {justAdded ? (
                  <CheckCircle2 className="h-4 w-4 text-[var(--gold)]" />
                ) : (
                  <ShoppingBag className="h-4 w-4" />
                )}
                <span>{t("addToCart")}</span>
              </button>

              <button
                type="button"
                onClick={() => toggleFavorite(product.id)}
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-ornate)] bg-[var(--bg-elevated)] px-5 py-4 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--terracotta)]"
              >
                <Heart
                  className={`h-4 w-4 ${
                    saved ? "fill-[var(--terracotta)] text-[var(--terracotta)]" : ""
                  }`}
                />
                <span>{saved ? t("savedFavorite") : t("saveFavorite")}</span>
              </button>
            </div>

            {/* Artisan Card */}
            {artisan && (
              <div className="mt-8 rounded-3xl border border-[var(--border-ornate)] bg-[var(--bg-elevated)] p-5">
                <div className="text-[11px] font-semibold uppercase tracking-widest text-[var(--terracotta)]">
                  {t("artisanTitle")}
                </div>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <div className="relative h-14 w-12 overflow-hidden rounded-t-full rounded-b-lg border border-[var(--gold)]">
                      <Image
                        src={artisan.avatar}
                        alt={pickLocale(artisan.name, locale)}
                        fill
                        sizes="60px"
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <div className="font-display text-xl font-semibold text-[var(--text-primary)]">
                        {pickLocale(artisan.name, locale)}
                      </div>
                      <div className="text-xs text-[var(--text-secondary)]">
                        {pickLocale(artisan.title, locale)} · {artisan.yearsExperience} {t("yearsExp")}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <Link
                      href={`/artisans/${artisan.slug}`}
                      className="rounded-full border border-[var(--border-ornate)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--majorelle)]"
                    >
                      {t("viewProfile")}
                    </Link>
                    <button
                      type="button"
                      onClick={() => setMessageOpen(true)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[var(--terracotta-soft)] px-4 py-2 text-xs font-semibold text-[var(--terracotta)] hover:bg-[var(--terracotta)] hover:text-white"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      <span>{t("messageArtisan")}</span>
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        <ZelligeDivider className="my-14" />

        {/* Story & How It Is Made Timeline */}
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="rounded-3xl border border-[var(--border-ornate)] bg-[var(--bg-elevated)] p-7 lg:col-span-5">
            <h2 className="font-display text-3xl font-semibold text-[var(--text-primary)]">
              {t("storyTitle")}
            </h2>
            <p className="mt-4 leading-relaxed text-[var(--text-secondary)]">
              {pickLocale(product.story, locale)}
            </p>
          </div>

          <div className="rounded-3xl border border-[var(--border-ornate)] bg-[var(--bg-elevated)] p-7 lg:col-span-7">
            <h2 className="font-display text-3xl font-semibold text-[var(--text-primary)]">
              {t("makingTitle")}
            </h2>
            <ol className="mt-6 space-y-5">
              {product.makingSteps.map((step) => (
                <li
                  key={step.step}
                  className="relative flex gap-4 border-s-2 border-[var(--gold)]/60 ps-5"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--majorelle)] text-xs font-bold text-white">
                    {step.step}
                  </span>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-display text-xl font-semibold text-[var(--text-primary)]">
                        {pickLocale(step.title, locale)}
                      </h3>
                      <span className="rounded-full bg-[var(--bg-primary)] px-3 py-0.5 text-xs font-semibold text-[var(--terracotta)]">
                        {pickLocale(step.duration, locale)}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-[var(--text-secondary)]">
                      {pickLocale(step.description, locale)}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Reviews */}
        <div className="mt-14">
          <h2 className="font-display text-3xl font-semibold text-[var(--text-primary)]">
            {t("reviewsTitle")}
          </h2>
          {product.reviews.length === 0 ? (
            <p className="mt-3 text-sm text-[var(--text-muted)]">{t("noReviews")}</p>
          ) : (
            <div className="mt-6 grid gap-5 md:grid-cols-2">
              {product.reviews.map((rev) => (
                <div
                  key={rev.id}
                  className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-5"
                >
                  <div className="flex items-center justify-between">
                    <strong className="font-display text-lg text-[var(--text-primary)]">
                      {rev.author} · {rev.city}
                    </strong>
                    <span className="text-xs text-[var(--saffron)]">★★★★★</span>
                  </div>
                  <p className="mt-2 text-sm text-[var(--text-secondary)]">
                    {pickLocale(rev.comment, locale)}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <div className="mt-16">
            <h2 className="font-display text-3xl font-semibold text-[var(--text-primary)]">
              {t("relatedTitle")}
            </h2>
            <div className="mt-8 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Message Artisan Modal */}
      {messageOpen && artisan && (
        <div className="fixed inset-0 z-[90] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-3xl border border-[var(--border-ornate)] bg-[var(--bg-elevated)] p-6 shadow-2xl">
            <h3 className="font-display text-2xl font-semibold text-[var(--text-primary)]">
              {ta("messageModalTitle")} {pickLocale(artisan.name, locale)}
            </h3>
            {messageSent ? (
              <p className="mt-4 rounded-xl bg-[var(--emerald)]/15 p-4 text-sm font-semibold text-[var(--emerald)]">
                {ta("messageSuccess")}
              </p>
            ) : (
              <form onSubmit={handleSendMessage} className="mt-4 space-y-4">
                <textarea
                  rows={4}
                  required
                  value={messageText}
                  onChange={(e) => setMessageText(e.target.value)}
                  placeholder={ta("messagePlaceholder")}
                  className="w-full rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-4 text-sm text-[var(--text-primary)] focus:border-[var(--majorelle)] focus:outline-none"
                />
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setMessageOpen(false)}
                    className="rounded-full border border-[var(--border-subtle)] px-5 py-2 text-xs font-semibold text-[var(--text-secondary)]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="rounded-full bg-[var(--majorelle)] px-6 py-2 text-xs font-semibold text-white"
                  >
                    {ta("messageSend")}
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
