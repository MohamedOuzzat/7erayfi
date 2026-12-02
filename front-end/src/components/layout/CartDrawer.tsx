"use client";

import React from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { useCartFavorites } from "@/components/providers/CartFavoritesProvider";
import { formatMad, pickLocale } from "@/lib/utils";
import type { Locale } from "@/types/craft";

export function CartDrawer() {
  const locale = useLocale() as Locale;
  const t = useTranslations("cart");
  const {
    items,
    isCartOpen,
    setCartOpen,
    updateQuantity,
    removeFromCart,
    subtotalMad,
  } = useCartFavorites();

  const shippingMad = subtotalMad === 0 || subtotalMad >= 1500 ? 0 : 65;
  const totalMad = subtotalMad + shippingMad;

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCartOpen(false)}
            className="fixed inset-0 z-[80] bg-black/50 backdrop-blur-sm"
          />

          <motion.aside
            role="dialog"
            aria-label={t("title")}
            initial={{ x: locale === "ar" ? "-100%" : "100%" }}
            animate={{ x: 0 }}
            exit={{ x: locale === "ar" ? "-100%" : "100%" }}
            transition={{ type: "spring", stiffness: 280, damping: 30 }}
            className="fixed bottom-0 end-0 top-0 z-[85] flex w-full max-w-md flex-col border-s border-[var(--border-ornate)] bg-[var(--bg-primary)] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[var(--border-subtle)] px-6 py-5">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-5 w-5 text-[var(--majorelle)]" />
                <h2 className="font-display text-2xl font-semibold text-[var(--text-primary)]">
                  {t("title")}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                aria-label="Close basket"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[var(--terracotta-soft)] text-[var(--terracotta)]">
                    <ShoppingBag className="h-7 w-7" />
                  </div>
                  <p className="mt-4 text-sm text-[var(--text-secondary)]">{t("empty")}</p>
                  <Link
                    href="/marketplace"
                    onClick={() => setCartOpen(false)}
                    className="mt-5 rounded-full bg-[var(--majorelle)] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[var(--majorelle-hover)]"
                  >
                    {t("browseCta")}
                  </Link>
                </div>
              ) : (
                <ul className="space-y-4">
                  {items.map(({ product, quantity }) => (
                    <li
                      key={product.id}
                      className="flex gap-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3"
                    >
                      <div className="relative h-20 w-16 shrink-0 overflow-hidden rounded-t-full rounded-b-lg border border-[var(--border-ornate)]">
                        <Image
                          src={product.images[0]}
                          alt={pickLocale(product.title, locale)}
                          fill
                          sizes="80px"
                          className="object-cover"
                        />
                      </div>

                      <div className="flex flex-1 flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <Link
                            href={`/products/${product.slug}`}
                            onClick={() => setCartOpen(false)}
                            className="font-display text-base font-semibold leading-tight text-[var(--text-primary)] hover:text-[var(--majorelle)]"
                          >
                            {pickLocale(product.title, locale)}
                          </Link>
                          <button
                            type="button"
                            onClick={() => removeFromCart(product.id)}
                            aria-label={t("remove")}
                            className="text-[var(--text-muted)] hover:text-[var(--terracotta)]"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>

                        <div className="mt-2 flex items-center justify-between">
                          <div className="inline-flex items-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-1.5 py-0.5">
                            <button
                              type="button"
                              onClick={() => updateQuantity(product.id, quantity - 1)}
                              className="p-1 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                              aria-label="Decrease quantity"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="px-2.5 text-xs font-semibold">{quantity}</span>
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(
                                  product.id,
                                  Math.min(product.inStock, quantity + 1)
                                )
                              }
                              className="p-1 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                              aria-label="Increase quantity"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>

                          <span className="text-sm font-bold text-[var(--text-primary)]">
                            {formatMad(product.priceMad * quantity, locale)}
                          </span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-6 py-5">
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between text-[var(--text-secondary)]">
                    <span>{t("subtotal")}</span>
                    <span>{formatMad(subtotalMad, locale)}</span>
                  </div>
                  <div className="flex justify-between text-[var(--text-secondary)]">
                    <span>{t("shipping")}</span>
                    <span className="font-medium text-[var(--emerald)]">
                      {shippingMad === 0 ? t("freeShipping") : formatMad(shippingMad, locale)}
                    </span>
                  </div>
                  <div className="flex justify-between border-t border-[var(--border-subtle)] pt-2.5 text-base font-bold text-[var(--text-primary)]">
                    <span>{t("total")}</span>
                    <span>{formatMad(totalMad, locale)}</span>
                  </div>
                </div>

                <Link
                  href="/checkout"
                  onClick={() => setCartOpen(false)}
                  className="mt-4 flex w-full items-center justify-center rounded-full bg-[var(--majorelle)] px-6 py-3.5 text-sm font-semibold text-white shadow-lg transition-colors hover:bg-[var(--majorelle-hover)]"
                >
                  {t("checkoutCta")}
                </Link>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
