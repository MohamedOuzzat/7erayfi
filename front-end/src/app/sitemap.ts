import type { MetadataRoute } from "next";
import { ARTISANS } from "@/data/artisans";
import { CRAFT_CATEGORIES } from "@/data/categories";
import { PRODUCTS } from "@/data/products";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const locales = ["en", "fr", "ar"];
  const staticPaths = ["", "/marketplace", "/categories", "/about", "/contact", "/auth/login", "/auth/register"];

  const entries: MetadataRoute.Sitemap = [];

  for (const locale of locales) {
    for (const path of staticPaths) {
      entries.push({ url: `${baseUrl}/${locale}${path}`, changeFrequency: "weekly", priority: 0.8 });
    }
    for (const cat of CRAFT_CATEGORIES) {
      entries.push({ url: `${baseUrl}/${locale}/categories/${cat.slug}`, changeFrequency: "weekly", priority: 0.7 });
    }
    for (const product of PRODUCTS) {
      entries.push({ url: `${baseUrl}/${locale}/products/${product.slug}`, changeFrequency: "weekly", priority: 0.9 });
    }
    for (const artisan of ARTISANS) {
      entries.push({ url: `${baseUrl}/${locale}/artisans/${artisan.slug}`, changeFrequency: "monthly", priority: 0.75 });
    }
  }

  return entries;
}
