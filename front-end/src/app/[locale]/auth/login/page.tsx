"use client";

import React, { useState } from "react";
import { useTranslations } from "next-intl";
import { Link, useRouter } from "@/i18n/navigation";
import { ZelligePattern } from "@/components/ornaments/ZelligePattern";
import { ArabesqueCorners } from "@/components/ornaments/ArabesqueCorner";
import { useCartFavorites } from "@/components/providers/CartFavoritesProvider";
import { useAuth } from "@/components/providers/AuthProvider";
import { authService } from "@/services/authService";

export default function LoginPage() {
  const t = useTranslations("auth");
  const router = useRouter();
  const { notify } = useCartFavorites();
  const { signIn } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await authService.login({ email, password });
      signIn(res.user);
      notify(`Marhaban, ${res.user.name}! 🌟`);
      router.push(res.user.role === "artisan" ? "/dashboard" : "/marketplace");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Sign in failed. Please check your credentials.");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogle = async () => {
    const url = await authService.getGoogleRedirectUrl();
    if (url.startsWith("http")) {
      window.location.href = url;
    } else {
      notify("Google OAuth ready — connect Laravel backend for live OAuth.");
    }
  };

  return (
    <div className="relative flex min-h-[82vh] items-center justify-center px-4 py-14 sm:px-6">
      <ZelligePattern variant="khatam" opacity={0.055} className="text-[var(--majorelle)]" />

      <div className="relative z-10 w-full max-w-md overflow-hidden rounded-[2rem] border border-[var(--border-ornate)] bg-[var(--bg-elevated)] p-7 shadow-[var(--shadow-arch)] sm:p-9">
        <ArabesqueCorners />

        <div className="text-center">
          <div className="font-arabic text-3xl text-[var(--majorelle)]">حرفي</div>
          <h1 className="mt-1 font-display text-3xl font-semibold text-[var(--text-primary)]">
            {t("loginTitle")}
          </h1>
          <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
            {t("loginSubtitle")}
          </p>
        </div>

        {/* Demo hint */}
        <div className="mt-4 rounded-xl border border-[var(--saffron)] bg-[var(--saffron)]/10 px-4 py-2.5 text-xs text-[var(--text-secondary)]">
          💡 {t("demoHint")}
        </div>

        <button
          type="button"
          onClick={handleGoogle}
          className="mt-5 flex w-full items-center justify-center gap-3 rounded-full border border-[var(--border-ornate)] bg-[var(--bg-primary)] px-5 py-3 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--majorelle)]"
        >
          <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden>
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
          </svg>
          <span>{t("googleBtn")}</span>
        </button>

        <div className="my-5 flex items-center gap-3 text-xs text-[var(--text-muted)]">
          <span className="h-[1px] flex-1 bg-[var(--border-subtle)]" />
          <span>{t("orEmail")}</span>
          <span className="h-[1px] flex-1 bg-[var(--border-subtle)]" />
        </div>

        {error && (
          <div className="mb-4 rounded-xl border border-red-300 bg-red-50 px-4 py-2.5 text-xs text-red-700">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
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
              placeholder="maalem@7erayfi.ma"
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
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="mt-1.5 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-3 text-sm focus:border-[var(--majorelle)] focus:outline-none focus:ring-2 focus:ring-[var(--majorelle)]/20"
            />
          </div>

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
                Signing you in...
              </span>
            ) : (
              t("submitLogin")
            )}
          </button>
        </form>

        <div className="mt-5 text-center">
          <Link
            href="/auth/register"
            className="text-xs font-semibold text-[var(--majorelle)] hover:underline"
          >
            {t("switchToRegister")}
          </Link>
        </div>
      </div>
    </div>
  );
}
