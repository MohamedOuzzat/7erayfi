import React from "react";
import { setRequestLocale } from "next-intl/server";
import { HeroSection } from "@/components/home/HeroSection";
import { CategoryMarquee } from "@/components/home/CategoryMarquee";
import { ArtisanCarousel } from "@/components/home/ArtisanCarousel";
import { FeaturedProductsSection } from "@/components/home/FeaturedProductsSection";
import { MoroccoJourneyMap } from "@/components/home/MoroccoJourneyMap";
import { TestimonialsAndNewsletter } from "@/components/home/TestimonialsAndNewsletter";
import { ZelligeDivider } from "@/components/ornaments/ZelligePattern";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <div>
      <HeroSection />
      <CategoryMarquee />
      <ArtisanCarousel />
      <ZelligeDivider />
      <FeaturedProductsSection />
      <MoroccoJourneyMap />
      <ZelligeDivider />
      <TestimonialsAndNewsletter />
    </div>
  );
}
