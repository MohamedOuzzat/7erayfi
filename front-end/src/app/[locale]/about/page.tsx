import React from "react";
import type { Metadata } from "next";
import { Compass, HandHeart, Leaf } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { SectionTitle } from "@/components/ornaments/SectionTitle";
import { ZelligePattern, ZelligeDivider } from "@/components/ornaments/ZelligePattern";
import { ArabesqueCorners } from "@/components/ornaments/ArabesqueCorner";

export const metadata: Metadata = {
  title: "Our Story & Mission",
  description:
    "How 7erayfi preserves traditional Moroccan craftsmanship and connects master maâlems directly with collectors.",
};

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("about");

  const pillars = [
    { icon: HandHeart, title: t("pillar1Title"), body: t("pillar1Body"), color: "#1F3FBF" },
    { icon: Compass, title: t("pillar2Title"), body: t("pillar2Body"), color: "#C45A3B" },
    { icon: Leaf, title: t("pillar3Title"), body: t("pillar3Body"), color: "#1A6B52" },
  ];

  return (
    <div className="relative overflow-hidden py-14 sm:py-20">
      <ZelligePattern variant="khatam" opacity={0.05} className="text-[var(--majorelle)]" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow={t("eyebrow")}
          arabicAccent="رسالتنا"
          title={t("title")}
          subtitle={t("subtitle")}
        />

        <ZelligeDivider className="my-12" />

        <div className="grid gap-7 md:grid-cols-3">
          {pillars.map((p, idx) => {
            const Icon = p.icon;
            return (
              <div
                key={idx}
                className="relative overflow-hidden rounded-3xl border border-[var(--border-ornate)] bg-[var(--bg-elevated)] p-7 shadow-sm"
              >
                <ArabesqueCorners />
                <div
                  className="flex h-12 w-12 items-center justify-center rounded-2xl text-white"
                  style={{ backgroundColor: p.color }}
                >
                  <Icon className="h-6 w-6" />
                </div>
                <h2 className="mt-5 font-display text-2xl font-semibold text-[var(--text-primary)]">
                  {p.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {p.body}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-14 text-center">
          <Link
            href="/marketplace"
            className="inline-flex rounded-full bg-[var(--majorelle)] px-8 py-4 text-sm font-semibold text-white shadow-lg hover:bg-[var(--majorelle-hover)]"
          >
            Explore Verified Craftsmanship
          </Link>
        </div>
      </div>
    </div>
  );
}
