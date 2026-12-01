"use client";

import React, { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link, useRouter } from "@/i18n/navigation";
import { CRAFT_CITIES } from "@/data/cities";
import { CRAFT_CATEGORIES } from "@/data/categories";
import { ZelligePattern } from "@/components/ornaments/ZelligePattern";
import { ArabesqueCorners } from "@/components/ornaments/ArabesqueCorner";
import { useCartFavorites } from "@/components/providers/CartFavoritesProvider";
import { useAuth } from "@/components/providers/AuthProvider";
import { authService } from "@/services/authService";
import { pickLocale } from "@/lib/utils";
import type { CategorySlug, CitySlug, Locale } from "@/types/craft";

export default function RegisterPage() {
  const locale = useLocale() as Locale;
  const t = useTranslations("auth");
  const router = useRouter();
  const { notify } = useCartFavorites();
  const { signIn } = useAuth();

  const [role, setRole] = useState<"customer" | "artisan">("customer");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [city, setCity] = useState<CitySlug>("fes");
  const [craft, setCraft] = useState<CategorySlug>("zellige-mosaic");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await authService.register({ name, email, password, role, city, craft });
      signIn(res.user);
      notify(`Marhaban, ${res.user.name}! 🎉`);
      router.push(role === "artisan" ? "/dashboard" : "/marketplace");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative flex min-h-[85vh] items-center justify-center px-4 py-14 sm:px-6">
      <ZelligePattern variant="starburst" opacity={0.055} className="text-[var(--terracotta)]" />

      <div className="relative z-10 w-full max-w-lg overflow-hidden rounded-[2rem] border border-[var(--border-ornate)] bg-[var(--bg-elevated)] p-7 shadow-[var(--shadow-arch)] sm:p-9">
        <ArabesqueCorners />

        <div className="text-center">
          <div className="font-arabic text-3xl text-[var(--majorelle)]">حرفي</div>
          <h1 className="mt-1 font-display text-3xl font-semibold text-[var(--text-primary)]">
            {t("registerTitle")}
          </h1>
          <p className="mt-2 text-xs text-[var(--text-secondary)]">{t("registerSubtitle")}</p>
        </div>

        {/* Demo hint */}
        <div className="mt-4 rounded-xl border border-[var(--saffron)] bg-[var(--saffron)]/10 px-4 py-2.5 text-xs text-[var(--text-secondary)]">
          💡 {t("demoHint")}
        </div>

        {/* Role Selector */}
        <div className="mt-5 grid grid-cols-2 gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-1">
          <button
            type="button"
            onClick={() => setRole("customer")}
            className={`rounded-full py-2 text-xs font-semibold transition-all ${
              role === "customer"
                ? "bg-[var(--majorelle)] text-white"
                : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            }`}
          >
            {t("roleCustomer")}
          </button>
          <button
            type="button"
            onClick={() => setRole("artisan")}
            className={`rounded-full py-2 text-xs font-semibold transition-all ${
              role === "artisan"
                ? "bg-[var(--terracotta)] text-white"
                : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            }`}
          >
            {t("roleArtisan")}
          </button>
        </div>

        {/* Google OAuth button */}
        <button
          type="button"
          onClick={() => notify("Google OAuth ready — connect Laravel API for live sign-in.")}
          className="mt-5 flex w-full items-center justify-center gap-3 rounded-full border border-[var(--border-ornate)] bg-[var(--bg-primary)] px-5 py-3 text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--majorelle)] transition-colors"
        >
          <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden>
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
          </svg>
          <span>{t("googleBtn")}</span>
        </button>

        <div className="my-4 flex items-center gap-3">
          <div className="h-px flex-1 bg-[var(--border-subtle)]" />
          <span className="text-xs text-[var(--text-muted)]">{t("orEmail")}</span>
          <div className="h-px flex-1 bg-[var(--border-subtle)]" />
        </div>

        {/* Error message */}
        {error && (
          <div className="mb-4 rounded-xl border border-red-300 bg-red-50 px-4 py-2.5 text-xs text-red-700">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[var(--text-secondary)]">
              {t("fullName")}
            </label>
            <input
              required
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Fatima El-Fassi"
              className="mt-1.5 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-3 text-sm placeholder:text-[var(--text-muted)] focus:border-[var(--majorelle)] focus:outline-none focus:ring-2 focus:ring-[var(--majorelle)]/20"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[var(--text-secondary)]">
              {t("email")}
            </label>
            <input
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@7erayfi.ma"
              className="mt-1.5 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-3 text-sm placeholder:text-[var(--text-muted)] focus:border-[var(--majorelle)] focus:outline-none focus:ring-2 focus:ring-[var(--majorelle)]/20"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[var(--text-secondary)]">
              {t("password")}
            </label>
            <input
              type="password"
              required
              autoComplete="new-password"
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Min. 6 characters"
              className="mt-1.5 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-3 text-sm placeholder:text-[var(--text-muted)] focus:border-[var(--majorelle)] focus:outline-none focus:ring-2 focus:ring-[var(--majorelle)]/20"
            />
          </div>

          {role === "artisan" && (
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-[var(--text-secondary)]">
                  {t("city")}
                </label>
                <select
                  value={city}
                  onChange={(e) => setCity(e.target.value as CitySlug)}
                  className="mt-1.5 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-3 text-sm focus:border-[var(--majorelle)] focus:outline-none"
                >
                  {CRAFT_CITIES.map((c) => (
                    <option key={c.slug} value={c.slug}>
                      {pickLocale(c.name, locale)}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[var(--text-secondary)]">
                  {t("craft")}
                </label>
                <select
                  value={craft}
                  onChange={(e) => setCraft(e.target.value as CategorySlug)}
                  className="mt-1.5 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-3 text-sm focus:border-[var(--majorelle)] focus:outline-none"
                >
                  {CRAFT_CATEGORIES.map((c) => (
                    <option key={c.slug} value={c.slug}>
                      {pickLocale(c.name, locale)}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-[var(--majorelle)] px-6 py-3.5 text-sm font-semibold text-white transition-all hover:bg-[var(--majorelle-hover)] disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                </svg>
                Creating your account...
              </span>
            ) : (
              t("submitRegister")
            )}
          </button>
        </form>

        <div className="mt-5 text-center">
          <Link
            href="/auth/login"
            className="text-xs font-semibold text-[var(--majorelle)] hover:underline"
          >
            {t("switchToLogin")}
          </Link>
        </div>
      </div>
    </div>
  );
}
