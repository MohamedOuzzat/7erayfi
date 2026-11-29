import React from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { ArchFrame } from "@/components/ornaments/ArchFrame";
import { LanternMotif } from "@/components/ornaments/LanternMotif";
import { ZelligePattern } from "@/components/ornaments/ZelligePattern";

export default function LocaleNotFoundPage() {
  const t = useTranslations("notFound");

  return (
    <div className="relative flex flex-1 items-center justify-center overflow-hidden px-4 py-16">
      <ZelligePattern variant="starburst" opacity={0.07} className="text-[var(--majorelle)]" />

      <div className="relative z-10 mx-auto max-w-md text-center">
        <ArchFrame className="mx-auto w-72" innerClassName="aspect-[4/4.8] bg-[#0A1026]">
          <div className="flex h-full flex-col items-center justify-center p-6 text-[#F6EEDC]">
            <LanternMotif lit size={105} />
            <div className="mt-4 font-display text-5xl font-bold text-[#E7B94B]">
              {t("code")}
            </div>
          </div>
        </ArchFrame>

        <h1 className="mt-8 font-display text-3xl font-semibold text-[var(--text-primary)] sm:text-4xl">
          {t("title")}
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
          {t("subtitle")}
        </p>

        <Link
          href="/"
          className="mt-7 inline-flex rounded-full bg-[var(--majorelle)] px-7 py-3.5 text-sm font-semibold text-white shadow-lg hover:bg-[var(--majorelle-hover)]"
        >
          {t("cta")}
        </Link>
      </div>
    </div>
  );
}
