"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { BarChart3, Edit3, Eye, Package, Plus, ShoppingCart, Star, X } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { CRAFT_CATEGORIES } from "@/data/categories";
import { CRAFT_CITIES } from "@/data/cities";
import { dashboardService } from "@/services/dashboardService";
import { SectionTitle } from "@/components/ornaments/SectionTitle";
import { useCartFavorites } from "@/components/providers/CartFavoritesProvider";
import { formatMad, pickLocale } from "@/lib/utils";
import type {
  ArtisanDashboardOrder,
  CategorySlug,
  CitySlug,
  Locale,
  Product,
} from "@/types/craft";

export default function ArtisanDashboardPage() {
  const locale = useLocale() as Locale;
  const t = useTranslations("dashboard");
  const { notify } = useCartFavorites();

  const [tab, setTab] = useState<"products" | "orders" | "profile">("products");
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<ArtisanDashboardOrder[]>([]);
  const [series, setSeries] = useState<{ month: string; revenue: number }[]>([]);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [titleEn, setTitleEn] = useState("");
  const [priceMad, setPriceMad] = useState("1200");
  const [categorySlug, setCategorySlug] = useState<CategorySlug>("zellige-mosaic");
  const [citySlug, setCitySlug] = useState<CitySlug>("fes");

  const [workshopName, setWorkshopName] = useState("Atelier Benjelloun · Seffarine Quarter");
  const [workshopBio, setWorkshopBio] = useState(
    "Third-generation Fes zellige & cobalt ceramic workshop crafting bespoke architectural and home pieces."
  );

  useEffect(() => {
    dashboardService.getArtisanProducts().then(setProducts);
    dashboardService.getArtisanOrders().then(setOrders);
    dashboardService.getMonthlyRevenueSeries().then(setSeries);
  }, []);

  const openAdd = () => {
    setEditingId(null);
    setTitleEn("");
    setPriceMad("1200");
    setModalOpen(true);
  };

  const openEdit = (p: Product) => {
    setEditingId(p.id);
    setTitleEn(pickLocale(p.title, locale));
    setPriceMad(String(p.priceMad));
    setCategorySlug(p.categorySlug);
    setCitySlug(p.citySlug);
    setModalOpen(true);
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    const numericPrice = Math.max(50, Number(priceMad) || 500);
    const catObj = CRAFT_CATEGORIES.find((c) => c.slug === categorySlug);

    if (editingId) {
      setProducts((prev) =>
        prev.map((p) =>
          p.id === editingId
            ? {
                ...p,
                title: { ...p.title, [locale]: titleEn },
                priceMad: numericPrice,
                categorySlug,
                citySlug,
              }
            : p
        )
      );
    } else {
      const created: Product = {
        id: Date.now(),
        slug: `studio-${Date.now()}`,
        title: { en: titleEn, fr: titleEn, ar: titleEn },
        subtitle: {
          en: "Handcrafted in studio",
          fr: "Fait main en atelier",
          ar: "صنع يدوي في الورشة",
        },
        categorySlug,
        citySlug,
        artisanId: 1,
        priceMad: numericPrice,
        material: { en: "Natural Moroccan craft material", fr: "Matière artisanale", ar: "مادة تقليدية طبيعية" },
        dimensions: "40 × 40 cm",
        weight: "2.2 kg",
        inStock: 5,
        featured: false,
        rating: 5.0,
        reviewCount: 1,
        images: [catObj?.image ?? "/images/crafts/zellige.svg"],
        story: { en: "Freshly listed from studio.", fr: "Nouveauté d'atelier.", ar: "إصدار جديد من الورشة." },
        makingSteps: [],
        reviews: [],
        tags: [categorySlug, citySlug],
      };
      setProducts((prev) => [created, ...prev]);
    }

    setModalOpen(false);
    notify(t("savedToast"));
  };

  const maxRev = Math.max(...series.map((s) => s.revenue), 30000);

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionTitle
            align="start"
            eyebrow={t("eyebrow")}
            arabicAccent="مرسم المعلم"
            title={t("title")}
            subtitle={t("subtitle")}
          />

          <button
            type="button"
            onClick={openAdd}
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[var(--majorelle)] px-6 py-3.5 text-sm font-semibold text-white shadow-lg hover:bg-[var(--majorelle-hover)]"
          >
            <Plus className="h-4 w-4" />
            <span>{t("addProduct")}</span>
          </button>
        </div>

        {/* KPI Strip + Revenue Chart */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-3xl border border-[var(--border-ornate)] bg-[var(--bg-elevated)] p-5">
            <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
              <span>{t("kpiRevenue")}</span>
              <BarChart3 className="h-4 w-4 text-[var(--majorelle)]" />
            </div>
            <div className="mt-2 font-display text-3xl font-bold text-[var(--text-primary)]">
              29,600 MAD
            </div>
            <div className="mt-1 text-xs font-semibold text-[var(--emerald)]">+18.8% vs Oct</div>
          </div>

          <div className="rounded-3xl border border-[var(--border-ornate)] bg-[var(--bg-elevated)] p-5">
            <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
              <span>{t("kpiOrders")}</span>
              <ShoppingCart className="h-4 w-4 text-[var(--terracotta)]" />
            </div>
            <div className="mt-2 font-display text-3xl font-bold text-[var(--text-primary)]">
              {orders.length}
            </div>
            <div className="mt-1 text-xs text-[var(--text-secondary)]">Fes &amp; International</div>
          </div>

          <div className="rounded-3xl border border-[var(--border-ornate)] bg-[var(--bg-elevated)] p-5">
            <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
              <span>{t("kpiViews")}</span>
              <Eye className="h-4 w-4 text-[var(--saffron)]" />
            </div>
            <div className="mt-2 font-display text-3xl font-bold text-[var(--text-primary)]">
              1,842
            </div>
            <div className="mt-1 text-xs text-[var(--emerald)]">+24% this month</div>
          </div>

          <div className="rounded-3xl border border-[var(--border-ornate)] bg-[var(--bg-elevated)] p-5">
            <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
              <span>{t("kpiRating")}</span>
              <Star className="h-4 w-4 fill-[var(--saffron)] text-[var(--saffron)]" />
            </div>
            <div className="mt-2 font-display text-3xl font-bold text-[var(--text-primary)]">
              4.96
            </div>
            <div className="mt-1 text-xs text-[var(--text-secondary)]">128 verified reviews</div>
          </div>
        </div>

        {/* Custom Moroccan Revenue Chart */}
        <div className="mt-8 rounded-3xl border border-[var(--border-ornate)] bg-[var(--bg-elevated)] p-6">
          <h2 className="font-display text-2xl font-semibold text-[var(--text-primary)]">
            {t("chartTitle")}
          </h2>
          <div className="mt-6 grid h-48 grid-cols-6 items-end gap-3 sm:gap-6">
            {series.map((pt) => {
              const pct = Math.round((pt.revenue / maxRev) * 100);
              return (
                <div key={pt.month} className="flex h-full flex-col items-center justify-end gap-2">
                  <span className="text-[11px] font-semibold text-[var(--text-muted)]">
                    {(pt.revenue / 1000).toFixed(1)}k
                  </span>
                  <div
                    className="w-full max-w-[44px] rounded-t-full bg-gradient-to-t from-[var(--majorelle)] via-[var(--terracotta)] to-[var(--gold)] transition-all duration-500"
                    style={{ height: `${pct}%` }}
                  />
                  <span className="text-xs font-semibold text-[var(--text-secondary)]">
                    {pt.month}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Studio Tabs */}
        <div className="mt-10 flex flex-wrap gap-2 border-b border-[var(--border-subtle)] pb-4">
          {(["products", "orders", "profile"] as const).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setTab(key)}
              className={`rounded-full px-5 py-2.5 text-xs font-semibold transition-all ${
                tab === key
                  ? "bg-[var(--majorelle)] text-white"
                  : "border border-[var(--border-ornate)] bg-[var(--bg-elevated)] text-[var(--text-secondary)]"
              }`}
            >
              {t(`${key}Tab`)}
            </button>
          ))}
        </div>

        {tab === "products" && (
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((p) => (
              <div
                key={p.id}
                className="flex items-center gap-4 rounded-2xl border border-[var(--border-ornate)] bg-[var(--bg-elevated)] p-4"
              >
                <div className="relative h-20 w-16 shrink-0 overflow-hidden rounded-t-full rounded-b-lg border border-[var(--border-ornate)]">
                  <Image src={p.images[0]} alt="" fill sizes="80px" className="object-cover" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="truncate font-display text-lg font-semibold text-[var(--text-primary)]">
                    {pickLocale(p.title, locale)}
                  </div>
                  <div className="text-xs font-bold text-[var(--majorelle)]">
                    {formatMad(p.priceMad, locale)}
                  </div>
                  <div className="mt-1 flex items-center gap-1 text-[11px] text-[var(--text-muted)]">
                    <Package className="h-3 w-3" />
                    {p.inStock} in stock
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => openEdit(p)}
                  className="inline-flex items-center gap-1 rounded-full border border-[var(--border-ornate)] px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--majorelle)]"
                >
                  <Edit3 className="h-3.5 w-3.5" />
                  <span>{t("editProduct")}</span>
                </button>
              </div>
            ))}
          </div>
        )}

        {tab === "orders" && (
          <div className="mt-6 overflow-x-auto rounded-3xl border border-[var(--border-ornate)] bg-[var(--bg-elevated)]">
            <table className="w-full text-start text-sm">
              <thead className="border-b border-[var(--border-subtle)] text-xs uppercase text-[var(--text-muted)]">
                <tr>
                  <th className="px-5 py-4 text-start">Order</th>
                  <th className="px-5 py-4 text-start">Collector</th>
                  <th className="px-5 py-4 text-start">Creation</th>
                  <th className="px-5 py-4 text-start">Amount</th>
                  <th className="px-5 py-4 text-start">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-subtle)]">
                {orders.map((o) => (
                  <tr key={o.id}>
                    <td className="px-5 py-4 font-mono text-xs font-semibold text-[var(--majorelle)]">
                      {o.id}
                    </td>
                    <td className="px-5 py-4">
                      <div className="font-semibold text-[var(--text-primary)]">{o.customer}</div>
                      <div className="text-xs text-[var(--text-muted)]">{o.city}</div>
                    </td>
                    <td className="px-5 py-4 text-[var(--text-secondary)]">
                      {pickLocale(o.productTitle, locale)}
                    </td>
                    <td className="px-5 py-4 font-bold">{formatMad(o.amountMad, locale)}</td>
                    <td className="px-5 py-4">
                      <span className="rounded-full bg-[var(--terracotta-soft)] px-3 py-1 text-xs font-semibold capitalize text-[var(--terracotta)]">
                        {o.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {tab === "profile" && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              notify(t("savedToast"));
            }}
            className="mt-6 max-w-2xl space-y-4 rounded-3xl border border-[var(--border-ornate)] bg-[var(--bg-elevated)] p-6 sm:p-8"
          >
            <div>
              <label className="block text-xs font-semibold text-[var(--text-secondary)]">
                Workshop Title
              </label>
              <input
                value={workshopName}
                onChange={(e) => setWorkshopName(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-3 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[var(--text-secondary)]">
                Atelier Story
              </label>
              <textarea
                rows={4}
                value={workshopBio}
                onChange={(e) => setWorkshopBio(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-4 text-sm"
              />
            </div>
            <button
              type="submit"
              className="rounded-full bg-[var(--majorelle)] px-6 py-3 text-sm font-semibold text-white hover:bg-[var(--majorelle-hover)]"
            >
              {t("saveChanges")}
            </button>
          </form>
        )}
      </div>

      {/* Add / Edit Creation Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-[90] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-3xl border border-[var(--border-ornate)] bg-[var(--bg-elevated)] p-6 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-2xl font-semibold text-[var(--text-primary)]">
                {editingId ? t("editProduct") : t("addProduct")}
              </h3>
              <button type="button" onClick={() => setModalOpen(false)}>
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handleSaveProduct} className="mt-5 space-y-4">
              <input
                required
                value={titleEn}
                onChange={(e) => setTitleEn(e.target.value)}
                placeholder="Piece Title"
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-3 text-sm"
              />
              <input
                type="number"
                required
                value={priceMad}
                onChange={(e) => setPriceMad(e.target.value)}
                placeholder="Price (MAD)"
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-3 text-sm"
              />
              <div className="grid grid-cols-2 gap-3">
                <select
                  value={categorySlug}
                  onChange={(e) => setCategorySlug(e.target.value as CategorySlug)}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-3 text-xs"
                >
                  {CRAFT_CATEGORIES.map((c) => (
                    <option key={c.slug} value={c.slug}>
                      {pickLocale(c.name, locale)}
                    </option>
                  ))}
                </select>
                <select
                  value={citySlug}
                  onChange={(e) => setCitySlug(e.target.value as CitySlug)}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-3 text-xs"
                >
                  {CRAFT_CITIES.map((c) => (
                    <option key={c.slug} value={c.slug}>
                      {pickLocale(c.name, locale)}
                    </option>
                  ))}
                </select>
              </div>
              <button
                type="submit"
                className="w-full rounded-full bg-[var(--majorelle)] px-6 py-3 text-sm font-semibold text-white"
              >
                {t("saveChanges")}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
