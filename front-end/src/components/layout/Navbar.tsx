"use client";

import React, { useState } from "react";
import { Menu, LogOut, Moon, ShoppingBag, Sun, User, X } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname, useRouter } from "@/i18n/navigation";
import { useTheme } from "@/components/providers/ThemeProvider";
import { useAuth } from "@/components/providers/AuthProvider";
import { useCartFavorites } from "@/components/providers/CartFavoritesProvider";
import { AmbientAudioToggle } from "@/components/layout/AmbientAudioToggle";
import type { Locale } from "@/types/craft";

const LOCALES: { code: Locale; label: string }[] = [
  { code: "en", label: "EN" },
  { code: "fr", label: "FR" },
  { code: "ar", label: "عربي" },
];

export function Navbar() {
  const locale = useLocale() as Locale;
  const t = useTranslations("nav");
  const brand = useTranslations("brand");
  const pathname = usePathname();
  const router = useRouter();
  const { theme, toggleTheme } = useTheme();
  const { isAuthenticated, user, signOut } = useAuth();
  const { totalItems, setCartOpen, notify } = useCartFavorites();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { href: "/", label: t("home") },
    { href: "/marketplace", label: t("marketplace") },
    { href: "/categories", label: t("categories") },
    { href: "/posts", label: "Journal" },
    { href: "/courses", label: "Workshops" },
    { href: "/about", label: t("about") },
  ];

  const switchLocale = (nextLocale: Locale) => {
    router.replace(pathname, { locale: nextLocale });
  };

  const handleLogout = () => {
    signOut();
    setMobileOpen(false);
    notify("You have been signed out. Bslama! 👋");
    router.push("/");
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border-ornate)] bg-[var(--bg-primary)]/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Bilingual Brand Logo */}
        <Link href="/" className="group flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--gold)]/60 bg-[#0A1026] shadow-sm transition-transform duration-300 group-hover:rotate-45">
            <svg width="22" height="22" viewBox="0 0 32 32" fill="none" aria-hidden="true">
              <rect x="8" y="8" width="16" height="16" stroke="#1F3FBF" strokeWidth="2.2" />
              <rect
                x="8"
                y="8"
                width="16"
                height="16"
                transform="rotate(45 16 16)"
                stroke="#E7B94B"
                strokeWidth="2.2"
              />
              <circle cx="16" cy="16" r="3" fill="#C45A3B" />
            </svg>
          </span>
          <div className="flex items-baseline gap-2">
            <span className="font-arabic text-2xl font-bold leading-none text-[var(--majorelle)]">
              {brand("arabic")}
            </span>
            <span className="font-display text-2xl font-semibold tracking-tight text-[var(--text-primary)]">
              {brand("name")}
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Main navigation" className="hidden items-center gap-7 lg:flex">
          {navItems.map((item) => {
            const active =
              item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative text-sm font-medium transition-colors ${
                  active
                    ? "text-[var(--majorelle)]"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                {item.label}
                {active && (
                  <span className="absolute -bottom-1.5 start-0 end-0 h-[2px] rounded-full bg-gradient-to-r from-[var(--majorelle)] to-[var(--gold)]" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          {/* Locale Switcher */}
          <div
            role="group"
            aria-label="Language switcher"
            className="hidden items-center rounded-full border border-[var(--border-ornate)] bg-[var(--bg-elevated)] p-0.5 sm:flex"
          >
            {LOCALES.map((loc) => (
              <button
                key={loc.code}
                type="button"
                onClick={() => switchLocale(loc.code)}
                className={`rounded-full px-2.5 py-1 text-xs font-semibold transition-all ${
                  locale === loc.code
                    ? "bg-[var(--majorelle)] text-white shadow-sm"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                {loc.label}
              </button>
            ))}
          </div>

          <AmbientAudioToggle />

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "light" ? t("themeDark") : t("themeLight")}
            title={theme === "light" ? t("themeDark") : t("themeLight")}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-ornate)] bg-[var(--bg-elevated)] text-[var(--text-primary)] transition-colors hover:border-[var(--saffron)]"
          >
            {theme === "light" ? (
              <Moon className="h-4 w-4 text-[var(--majorelle)]" />
            ) : (
              <Sun className="h-4 w-4 text-[var(--gold)]" />
            )}
          </button>

          {/* Auth Link */}
          {isAuthenticated ? (
            <button
              type="button"
              onClick={handleLogout}
              aria-label={t("logout")}
              title={user ? `${t("logout")} · ${user.name}` : t("logout")}
              className="hidden h-9 items-center gap-1.5 rounded-full border border-[var(--border-ornate)] bg-[var(--bg-elevated)] px-3.5 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--terracotta)] sm:inline-flex"
            >
              <LogOut className="h-3.5 w-3.5 text-[var(--terracotta)]" />
              <span>{t("logout")}</span>
            </button>
          ) : (
            <Link
              href="/auth/login"
              aria-label={t("login")}
              className="hidden h-9 items-center gap-1.5 rounded-full border border-[var(--border-ornate)] bg-[var(--bg-elevated)] px-3.5 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--majorelle)] sm:inline-flex"
            >
              <User className="h-3.5 w-3.5 text-[var(--terracotta)]" />
              <span>{t("login")}</span>
            </Link>
          )}

          {/* Cart Button */}
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            aria-label={t("cart")}
            className="relative inline-flex h-9 items-center gap-1.5 rounded-full bg-[var(--majorelle)] px-3.5 text-xs font-semibold text-white transition-colors hover:bg-[var(--majorelle-hover)]"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">{t("cart")}</span>
            {totalItems > 0 && (
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[var(--gold)] px-1 text-[11px] font-bold text-[#221810]">
                {totalItems}
              </span>
            )}
          </button>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-ornate)] bg-[var(--bg-elevated)] lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-3">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2 text-sm font-medium text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3 py-2 text-sm font-medium text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]"
            >
              {t("contact")}
            </Link>
            {isAuthenticated ? (
              <button
                type="button"
                onClick={handleLogout}
                className="flex items-center gap-2 rounded-xl px-3 py-2 text-start text-sm font-semibold text-[var(--terracotta)]"
              >
                <LogOut className="h-4 w-4" />
                {t("logout")}
              </button>
            ) : (
              <Link
                href="/auth/login"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2 text-sm font-semibold text-[var(--majorelle)]"
              >
                {t("login")}
              </Link>
            )}
            <div className="mt-2 flex items-center gap-2 pt-2 border-t border-[var(--border-subtle)]">
              {LOCALES.map((loc) => (
                <button
                  key={loc.code}
                  type="button"
                  onClick={() => {
                    switchLocale(loc.code);
                    setMobileOpen(false);
                  }}
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    locale === loc.code
                      ? "bg-[var(--majorelle)] text-white"
                      : "border border-[var(--border-subtle)] text-[var(--text-secondary)]"
                  }`}
                >
                  {loc.label}
                </button>
              ))}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
