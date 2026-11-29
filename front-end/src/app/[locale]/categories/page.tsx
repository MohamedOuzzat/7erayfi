import React from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { CRAFT_CATEGORIES } from "@/data/categories";
import { SectionTitle } from "@/components/ornaments/SectionTitle";
import { ZelligePattern } from "@/components/ornaments/ZelligePattern";
import { ArchFrame } from "@/components/ornaments/ArchFrame";
import { pickLocale } from "@/lib/utils";
import type { Locale } from "@/types/craft";

export default async function CategoriesIndexPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const typedLocale = locale as Locale;
  const t = await getTranslations("categoriesPage");

  return (
    <div className="py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow={t("eyebrow")}
          arabicAccent="الصناعة التقليدية"
          title={t("title")}
          subtitle={t("subtitle")}
        />

        <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {CRAFT_CATEGORIES.map((cat) => (
            <Link
              key={cat.slug}
              href={`/categories/${cat.slug}`}
              className="group relative flex flex-col overflow-hidden rounded-3xl border border-[var(--border-ornate)] bg-[var(--bg-elevated)] p-5 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[var(--shadow-arch)]"
            >
              <ZelligePattern
                variant={cat.patternVariant}
                opacity={0.06}
                className="text-[var(--text-primary)]"
              />

              <div className="relative z-10">
                <ArchFrame accentColor={cat.accentColor} innerClassName="aspect-[16/11]">
                  <Image
                    src={cat.image}
                    alt={pickLocale(cat.name, typedLocale)}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </ArchFrame>

                <div className="mt-5 flex items-center justify-between gap-2">
                  <span
                    className="rounded-full px-3 py-1 text-[11px] font-semibold text-white"
                    style={{ backgroundColor: cat.accentColor }}
                  >
                    {cat.productCount} {t("piecesAvailable")}
                  </span>
                  <span className="font-arabic text-lg text-[var(--saffron)]">
                    {cat.arabicCalligraphy}
                  </span>
                </div>

                <h2 className="mt-3 font-display text-2xl font-semibold text-[var(--text-primary)] group-hover:text-[var(--majorelle)]">
                  {pickLocale(cat.name, typedLocale)}
                </h2>
                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {pickLocale(cat.tagline, typedLocale)}
                </p>

                <div className="mt-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--majorelle)]">
                  <span>{t("exploreDiscipline")}</span>
                  <ArrowRight className={`h-3.5 w-3.5 ${typedLocale === "ar" ? "rotate-180" : ""}`} />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
