import React, { Suspense } from "react";
import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { MarketplaceClient } from "@/components/marketplace/MarketplaceClient";

export const metadata: Metadata = {
  title: "Marketplace · The Living Moroccan Souk",
  description:
    "Browse handcrafted Moroccan zellige, Berber carpets, brass lanterns, leather babouches, and Safi ceramics directly from verified workshops.",
};

export default async function MarketplacePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <Suspense fallback={<div className="py-24 text-center text-sm">Loading the Souk...</div>}>
      <MarketplaceClient />
    </Suspense>
  );
}
