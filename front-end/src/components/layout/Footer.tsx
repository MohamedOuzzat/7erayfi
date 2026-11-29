import React from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { MoucharabiehLattice } from "@/components/ornaments/MoucharabiehLattice";

export function Footer() {
  const brand = useTranslations("brand");
  const nav = useTranslations("nav");

  return (
    <footer className="relative overflow-hidden border-t border-[var(--border-ornate)] bg-[#0A1026] text-[#F6EEDC]">
      <MoucharabiehLattice opacity={0.08} className="text-[#E7B94B]" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-baseline gap-3">
              <span className="font-arabic text-3xl font-bold text-[#E7B94B]">
                {brand("arabic")}
              </span>
              <span className="font-display text-3xl font-semibold tracking-tight">
                {brand("name")}
              </span>
            </div>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[#D8CCB8]">
              {brand("footerBlurb")}
            </p>
            <p className="mt-4 text-xs tracking-[0.2em] uppercase text-[#E7B94B]">
              Fes · Marrakech · Safi · Essaouira · Chefchaouen · Tetouan
            </p>
          </div>

          <div>
            <h3 className="font-display text-lg font-semibold text-[#E7B94B]">
              {nav("marketplace")}
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-[#D8CCB8]">
              <li>
                <Link href="/marketplace" className="hover:text-white">
                  {nav("marketplace")}
                </Link>
              </li>
              <li>
                <Link href="/categories" className="hover:text-white">
                  {nav("categories")}
                </Link>
              </li>
              <li>
                <Link href="/categories/zellige-mosaic" className="hover:text-white">
                  Zellige &amp; Mosaic
                </Link>
              </li>
              <li>
                <Link href="/categories/berber-rugs" className="hover:text-white">
                  Amazigh Rugs
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-lg font-semibold text-[#E7B94B]">
              {brand("name")}
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-[#D8CCB8]">
              <li>
                <Link href="/about" className="hover:text-white">
                  {nav("about")}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white">
                  {nav("contact")}
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="hover:text-white">
                  {nav("dashboard")}
                </Link>
              </li>
              <li>
                <Link href="/auth/register" className="hover:text-white">
                  {nav("register")}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#E7B94B]/20 pt-6 text-xs text-[#9C917E] sm:flex-row">
          <p>© {new Date().getFullYear()} 7erayfi (حرفي) · Crafted in Morocco with respect for every Maâlem.</p>
          <p className="font-arabic text-sm text-[#E7B94B]">صُنع بحب وإتقان في المغرب</p>
        </div>
      </div>
    </footer>
  );
}
