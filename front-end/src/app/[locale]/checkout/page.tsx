"use client";

import React, { useState } from "react";
import Image from "next/image";
import { CheckCircle2, CreditCard, ShieldCheck, Truck } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { useCartFavorites } from "@/components/providers/CartFavoritesProvider";
import { SectionTitle } from "@/components/ornaments/SectionTitle";
import { ArabesqueCorners } from "@/components/ornaments/ArabesqueCorner";
import { orderService } from "@/services/orderService";
import { formatMad, pickLocale } from "@/lib/utils";
import type { Locale, OrderSummary } from "@/types/craft";

export default function CheckoutPage() {
  const locale = useLocale() as Locale;
  const t = useTranslations("checkout");
  const tc = useTranslations("cart");
  const { items, subtotalMad, clearCart } = useCartFavorites();

  const [customerName, setCustomerName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("Marrakech");
  const [address, setAddress] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<"card" | "cod">("card");
  const [submitting, setSubmitting] = useState(false);
  const [confirmation, setConfirmation] = useState<OrderSummary | null>(null);

  const shippingMad = subtotalMad === 0 || subtotalMad >= 1500 ? 0 : 65;
  const totalMad = subtotalMad + shippingMad;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;
    setSubmitting(true);
    const summary = await orderService.placeOrder({
      customerName,
      email,
      phone,
      city,
      address,
      paymentMethod,
      items,
    });
    clearCart();
    setConfirmation(summary);
    setSubmitting(false);
  };

  if (confirmation) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl border border-[var(--gold)]/60 bg-[var(--bg-elevated)] p-8 text-center shadow-[var(--shadow-arch)] sm:p-12">
          <ArabesqueCorners />
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[var(--emerald)]/15 text-[var(--emerald)]">
            <CheckCircle2 className="h-9 w-9" />
          </div>
          <p className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--terracotta)]">
            {t("confirmedEyebrow")}
          </p>
          <h1 className="mt-2 font-display text-4xl font-semibold text-[var(--text-primary)]">
            {t("confirmedTitle")}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
            {t("confirmedSubtitle")}
          </p>

          <div className="mt-7 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-5 text-start text-sm">
            <div className="flex justify-between">
              <span className="text-[var(--text-muted)]">{t("orderNumber")}</span>
              <strong className="font-mono text-[var(--majorelle)]">
                {confirmation.orderNumber}
              </strong>
            </div>
            <div className="mt-2 flex justify-between">
              <span className="text-[var(--text-muted)]">{tc("total")}</span>
              <strong>{formatMad(confirmation.totalMad, locale)}</strong>
            </div>
          </div>

          <Link
            href="/marketplace"
            className="mt-8 inline-flex rounded-full bg-[var(--majorelle)] px-7 py-3.5 text-sm font-semibold text-white hover:bg-[var(--majorelle-hover)]"
          >
            {t("continueBrowsing")}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionTitle eyebrow={t("eyebrow")} arabicAccent="إتمام الطلب" title={t("title")} />

        {items.length === 0 ? (
          <div className="mt-12 rounded-3xl border border-[var(--border-ornate)] bg-[var(--bg-elevated)] p-12 text-center">
            <p className="text-sm text-[var(--text-secondary)]">{tc("empty")}</p>
            <Link
              href="/marketplace"
              className="mt-5 inline-flex rounded-full bg-[var(--majorelle)] px-6 py-3 text-sm font-semibold text-white"
            >
              {tc("browseCta")}
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-12 grid gap-8 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-7">
              <div className="rounded-3xl border border-[var(--border-ornate)] bg-[var(--bg-elevated)] p-6 sm:p-8">
                <h2 className="font-display text-2xl font-semibold text-[var(--text-primary)]">
                  {t("shippingTitle")}
                </h2>
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-[var(--text-secondary)]">
                      {t("fullName")}
                    </label>
                    <input
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-3 text-sm focus:border-[var(--majorelle)] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[var(--text-secondary)]">
                      {t("email")}
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-3 text-sm focus:border-[var(--majorelle)] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[var(--text-secondary)]">
                      {t("phone")}
                    </label>
                    <input
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-3 text-sm focus:border-[var(--majorelle)] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[var(--text-secondary)]">
                      {t("city")}
                    </label>
                    <input
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-3 text-sm focus:border-[var(--majorelle)] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[var(--text-secondary)]">
                      {t("address")}
                    </label>
                    <input
                      required
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-3 text-sm focus:border-[var(--majorelle)] focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Payment */}
              <div className="rounded-3xl border border-[var(--border-ornate)] bg-[var(--bg-elevated)] p-6 sm:p-8">
                <h2 className="font-display text-2xl font-semibold text-[var(--text-primary)]">
                  {t("paymentTitle")}
                </h2>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod("card")}
                    className={`flex items-center gap-3 rounded-2xl border p-4 text-start text-sm font-semibold transition-all ${
                      paymentMethod === "card"
                        ? "border-[var(--majorelle)] bg-[var(--majorelle)]/10 text-[var(--majorelle)]"
                        : "border-[var(--border-subtle)] text-[var(--text-secondary)]"
                    }`}
                  >
                    <CreditCard className="h-5 w-5 shrink-0" />
                    <span>{t("payCard")}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod("cod")}
                    className={`flex items-center gap-3 rounded-2xl border p-4 text-start text-sm font-semibold transition-all ${
                      paymentMethod === "cod"
                        ? "border-[var(--majorelle)] bg-[var(--majorelle)]/10 text-[var(--majorelle)]"
                        : "border-[var(--border-subtle)] text-[var(--text-secondary)]"
                    }`}
                  >
                    <Truck className="h-5 w-5 shrink-0" />
                    <span>{t("payCod")}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-5">
              <div className="sticky top-24 rounded-3xl border border-[var(--border-ornate)] bg-[var(--bg-elevated)] p-6 shadow-sm sm:p-7">
                <h2 className="font-display text-2xl font-semibold text-[var(--text-primary)]">
                  {tc("title")}
                </h2>
                <ul className="mt-5 space-y-3">
                  {items.map(({ product, quantity }) => (
                    <li key={product.id} className="flex items-center gap-3 text-sm">
                      <div className="relative h-14 w-12 shrink-0 overflow-hidden rounded-t-full rounded-b-md border border-[var(--border-ornate)]">
                        <Image
                          src={product.images[0]}
                          alt=""
                          fill
                          sizes="60px"
                          className="object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="truncate font-semibold text-[var(--text-primary)]">
                          {pickLocale(product.title, locale)}
                        </div>
                        <div className="text-xs text-[var(--text-muted)]">× {quantity}</div>
                      </div>
                      <span className="font-semibold text-[var(--text-primary)]">
                        {formatMad(product.priceMad * quantity, locale)}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 space-y-2 border-t border-[var(--border-subtle)] pt-4 text-sm">
                  <div className="flex justify-between text-[var(--text-secondary)]">
                    <span>{tc("subtotal")}</span>
                    <span>{formatMad(subtotalMad, locale)}</span>
                  </div>
                  <div className="flex justify-between text-[var(--text-secondary)]">
                    <span>{tc("shipping")}</span>
                    <span className="text-[var(--emerald)]">
                      {shippingMad === 0 ? tc("freeShipping") : formatMad(shippingMad, locale)}
                    </span>
                  </div>
                  <div className="flex justify-between border-t border-[var(--border-subtle)] pt-3 text-base font-bold text-[var(--text-primary)]">
                    <span>{tc("total")}</span>
                    <span>{formatMad(totalMad, locale)}</span>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[var(--majorelle)] px-6 py-4 text-sm font-semibold text-white shadow-lg transition-colors hover:bg-[var(--majorelle-hover)] disabled:opacity-60"
                >
                  <ShieldCheck className="h-4 w-4" />
                  <span>{submitting ? t("processing") : t("placeOrder")}</span>
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
