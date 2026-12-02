"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { RotateCcw, Search, SlidersHorizontal, Sparkles } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { CRAFT_CATEGORIES } from "@/data/categories";
import { CRAFT_CITIES } from "@/data/cities";
import { ARTISANS } from "@/data/artisans";
import { craftService } from "@/services/craftService";
import { ProductCard } from "@/components/cards/ProductCard";
import { SectionTitle } from "@/components/ornaments/SectionTitle";
import { pickLocale } from "@/lib/utils";
import type { CategorySlug, CitySlug, Locale, Product } from "@/types/craft";

export function MarketplaceClient() {
  const locale = useLocale() as Locale;
  const t = useTranslations("marketplace");
  const searchParams = useSearchParams();

  const initialCity = (searchParams.get("city") as CitySlug | null) ?? "all";
  const initialCat = (searchParams.get("category") as CategorySlug | null) ?? "all";

  const [category, setCategory] = useState<CategorySlug | "all">(initialCity ? initialCat : "all");
  const [city, setCity] = useState<CitySlug | "all">(initialCity);
  const [artisanId, setArtisanId] = useState<number | "all">("all");
  const [materialQuery, setMaterialQuery] = useState("");
  const [maxPrice, setMaxPrice] = useState(7500);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState<"featured" | "price-asc" | "price-desc" | "rating">("featured");
  const [showSuggestions, setShowSuggestions] = useState(false);

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const timer = setTimeout(async () => {
      setLoading(true);
      const list = await craftService.getProducts(
        { category, city, artisanId, materialQuery, maxPrice, search, sort },
        locale
      );
      if (active) {
        setProducts(list);
        setLoading(false);
      }
    }, 180);

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [category, city, artisanId, materialQuery, maxPrice, search, sort, locale]);

  const [suggestions, setSuggestions] = useState<{
    products: Product[];
    artisans: typeof ARTISANS;
    cities: typeof CRAFT_CITIES;
  }>({ products: [], artisans: [], cities: [] });

  useEffect(() => {
    let active = true;
    craftService.getSearchSuggestions(search, locale).then((res) => {
      if (active) setSuggestions(res);
    });
    return () => {
      active = false;
    };
  }, [search, locale]);

  const hasSuggestions = useMemo(
    () =>
      search.trim().length > 0 &&
      (suggestions.products.length > 0 ||
        suggestions.artisans.length > 0 ||
        suggestions.cities.length > 0),
    [search, suggestions]
  );

  const resetAll = () => {
    setCategory("all");
    setCity("all");
    setArtisanId("all");
    setMaterialQuery("");
    setMaxPrice(7500);
    setSearch("");
    setSort("featured");
  };

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow={t("eyebrow")}
          arabicAccent="السوق"
          title={t("title")}
          subtitle={t("subtitle")}
        />

        {/* Instant Search & Filter Bar */}
        <div className="mt-10 rounded-3xl border border-[var(--border-ornate)] bg-[var(--bg-elevated)] p-5 shadow-sm sm:p-6">
          <div className="grid gap-4 lg:grid-cols-12">
            {/* Search Input with Instant Suggestions */}
            <div className="relative lg:col-span-5">
              <Search className="pointer-events-none absolute start-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
              <input
                type="search"
                value={search}
                onFocus={() => setShowSuggestions(true)}
                onBlur={() => setTimeout(() => setShowSuggestions(false), 180)}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setShowSuggestions(true);
                }}
                placeholder={t("searchPlaceholder")}
                className="w-full rounded-full border border-[var(--border-subtle)] bg-[var(--bg-primary)] py-3 pe-4 ps-11 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--majorelle)] focus:outline-none"
              />

              {showSuggestions && hasSuggestions && (
                <div className="absolute start-0 end-0 top-full z-30 mt-2 rounded-2xl border border-[var(--border-ornate)] bg-[var(--bg-elevated)] p-3 shadow-2xl">
                  {suggestions.products.map((p) => (
                    <Link
                      key={p.id}
                      href={`/products/${p.slug}`}
                      className="flex items-center justify-between rounded-xl px-3 py-2 text-xs hover:bg-[var(--bg-primary)]"
                    >
                      <span className="font-semibold text-[var(--text-primary)]">
                        {pickLocale(p.title, locale)}
                      </span>
                      <span className="text-[var(--majorelle)]">{p.priceMad} MAD</span>
                    </Link>
                  ))}
                  {suggestions.artisans.map((a) => (
                    <Link
                      key={a.id}
                      href={`/artisans/${a.slug}`}
                      className="flex items-center gap-2 rounded-xl px-3 py-2 text-xs text-[var(--terracotta)] hover:bg-[var(--bg-primary)]"
                    >
                      <Sparkles className="h-3.5 w-3.5" />
                      <span>{pickLocale(a.name, locale)}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Category */}
            <div className="lg:col-span-2">
              <select
                aria-label={t("allCategories")}
                value={category}
                onChange={(e) => setCategory(e.target.value as CategorySlug | "all")}
                className="w-full rounded-full border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-3 text-sm text-[var(--text-primary)] focus:border-[var(--majorelle)] focus:outline-none"
              >
                <option value="all">{t("allCategories")}</option>
                {CRAFT_CATEGORIES.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {pickLocale(c.name, locale)}
                  </option>
                ))}
              </select>
            </div>

            {/* City */}
            <div className="lg:col-span-2">
              <select
                aria-label={t("allCities")}
                value={city}
                onChange={(e) => setCity(e.target.value as CitySlug | "all")}
                className="w-full rounded-full border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-3 text-sm text-[var(--text-primary)] focus:border-[var(--majorelle)] focus:outline-none"
              >
                <option value="all">{t("allCities")}</option>
                {CRAFT_CITIES.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {pickLocale(c.name, locale)}
                  </option>
                ))}
              </select>
            </div>

            {/* Sort */}
            <div className="lg:col-span-3">
              <select
                aria-label={t("sortLabel")}
                value={sort}
                onChange={(e) =>
                  setSort(e.target.value as "featured" | "price-asc" | "price-desc" | "rating")
                }
                className="w-full rounded-full border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-3 text-sm text-[var(--text-primary)] focus:border-[var(--majorelle)] focus:outline-none"
              >
                <option value="featured">{t("sortFeatured")}</option>
                <option value="price-asc">{t("sortPriceAsc")}</option>
                <option value="price-desc">{t("sortPriceDesc")}</option>
                <option value="rating">{t("sortRating")}</option>
              </select>
            </div>
          </div>

          {/* Secondary Filter Row: Artisan, Material, Price Ceiling */}
          <div className="mt-4 grid items-center gap-4 border-t border-[var(--border-subtle)] pt-4 sm:grid-cols-2 lg:grid-cols-12">
            <div className="lg:col-span-3">
              <select
                aria-label={t("allArtisans")}
                value={artisanId}
                onChange={(e) =>
                  setArtisanId(e.target.value === "all" ? "all" : Number(e.target.value))
                }
                className="w-full rounded-full border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-2.5 text-xs text-[var(--text-primary)] focus:outline-none"
              >
                <option value="all">{t("allArtisans")}</option>
                {ARTISANS.map((a) => (
                  <option key={a.id} value={a.id}>
                    {pickLocale(a.name, locale)}
                  </option>
                ))}
              </select>
            </div>

            <div className="lg:col-span-3">
              <input
                type="text"
                value={materialQuery}
                onChange={(e) => setMaterialQuery(e.target.value)}
                placeholder={t("materialPlaceholder")}
                className="w-full rounded-full border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-2.5 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
              />
            </div>

            <div className="flex items-center gap-3 lg:col-span-4">
              <SlidersHorizontal className="h-4 w-4 shrink-0 text-[var(--terracotta)]" />
              <label htmlFor="price-range" className="shrink-0 text-xs font-medium text-[var(--text-secondary)]">
                {t("maxPrice")}: <strong className="text-[var(--text-primary)]">{maxPrice} MAD</strong>
              </label>
              <input
                id="price-range"
                type="range"
                min={400}
                max={7500}
                step={100}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-[var(--majorelle)]"
              />
            </div>

            <div className="flex items-center justify-between gap-2 lg:col-span-2 lg:justify-end">
              <button
                type="button"
                onClick={resetAll}
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-ornate)] px-3.5 py-2 text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--majorelle)]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>{t("resetFilters")}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Results Meta */}
        <div className="mt-6 flex items-center justify-between text-sm text-[var(--text-secondary)]">
          <span>
            <strong className="text-[var(--text-primary)]">{products.length}</strong> {t("resultsCount")}
          </span>
        </div>

        {/* Skeleton Loading or Product Grid */}
        {loading ? (
          <div className="mt-8 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {[...Array(6)].map((_, idx) => (
              <div
                key={idx}
                className="h-[440px] animate-pulse rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4"
              >
                <div className="h-64 w-full rounded-t-[48%] rounded-b-2xl bg-[var(--bg-sunken)]" />
                <div className="mt-5 h-5 w-3/4 rounded bg-[var(--bg-sunken)]" />
                <div className="mt-3 h-4 w-1/2 rounded bg-[var(--bg-sunken)]" />
              </div>
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="mt-12 rounded-3xl border border-[var(--border-ornate)] bg-[var(--bg-elevated)] p-12 text-center">
            <h3 className="font-display text-2xl font-semibold text-[var(--text-primary)]">
              {t("emptyTitle")}
            </h3>
            <p className="mt-2 text-sm text-[var(--text-secondary)]">{t("emptySubtitle")}</p>
            <button
              type="button"
              onClick={resetAll}
              className="mt-5 rounded-full bg-[var(--majorelle)] px-6 py-2.5 text-sm font-semibold text-white"
            >
              {t("resetFilters")}
            </button>
          </div>
        ) : (
          <div className="mt-8 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
