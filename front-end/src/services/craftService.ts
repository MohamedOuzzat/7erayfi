import { ARTISANS, getArtisanById, getArtisanBySlug } from "@/data/artisans";
import { CRAFT_CATEGORIES, getCategoryBySlug } from "@/data/categories";
import { CRAFT_CITIES, getCityBySlug } from "@/data/cities";
import { PRODUCTS, getProductBySlug } from "@/data/products";
import { apiRequest } from "@/services/apiClient";
import type {
  Artisan,
  CategorySlug,
  CitySlug,
  CraftCategory,
  CraftCity,
  Locale,
  Product,
} from "@/types/craft";

export interface ProductFilters {
  category?: CategorySlug | "all";
  city?: CitySlug | "all";
  artisanId?: number | "all";
  materialQuery?: string;
  maxPrice?: number;
  search?: string;
  sort?: "featured" | "price-asc" | "price-desc" | "rating";
}

export const craftService = {
  async getCategories(): Promise<CraftCategory[]> {
    const remote = await apiRequest<CraftCategory[]>("/categories");
    return remote ?? CRAFT_CATEGORIES;
  },

  async getCategory(slug: string): Promise<CraftCategory | undefined> {
    return getCategoryBySlug(slug);
  },

  async getCities(): Promise<CraftCity[]> {
    return CRAFT_CITIES;
  },

  async getCity(slug: string): Promise<CraftCity | undefined> {
    return getCityBySlug(slug);
  },

  async getArtisans(): Promise<Artisan[]> {
    return ARTISANS;
  },

  async getArtisanBySlug(slug: string): Promise<Artisan | undefined> {
    return getArtisanBySlug(slug);
  },

  async getArtisanById(id: number): Promise<Artisan | undefined> {
    return getArtisanById(id);
  },

  async getProducts(filters: ProductFilters = {}, locale: Locale = "en"): Promise<Product[]> {
    const remote = await apiRequest<Product[]>("/products");
    const source = remote ?? PRODUCTS;

    let result = source.filter((p) => {
      if (filters.category && filters.category !== "all" && p.categorySlug !== filters.category) {
        return false;
      }
      if (filters.city && filters.city !== "all" && p.citySlug !== filters.city) {
        return false;
      }
      if (filters.artisanId && filters.artisanId !== "all" && p.artisanId !== filters.artisanId) {
        return false;
      }
      if (filters.maxPrice && p.priceMad > filters.maxPrice) {
        return false;
      }
      if (filters.materialQuery && filters.materialQuery.trim() !== "") {
        const mq = filters.materialQuery.toLowerCase();
        const mat = `${p.material.en} ${p.material.fr} ${p.material.ar}`.toLowerCase();
        if (!mat.includes(mq)) return false;
      }
      if (filters.search && filters.search.trim() !== "") {
        const q = filters.search.toLowerCase();
        const haystack = [
          p.title[locale],
          p.title.en,
          p.title.fr,
          p.title.ar,
          p.subtitle[locale],
          p.citySlug,
          ...p.tags,
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    switch (filters.sort) {
      case "price-asc":
        result = [...result].sort((a, b) => a.priceMad - b.priceMad);
        break;
      case "price-desc":
        result = [...result].sort((a, b) => b.priceMad - a.priceMad);
        break;
      case "rating":
        result = [...result].sort((a, b) => b.rating - a.rating);
        break;
      default:
        result = [...result].sort((a, b) => Number(b.featured) - Number(a.featured));
    }

    return result;
  },

  async getProductBySlug(slug: string): Promise<Product | undefined> {
    return getProductBySlug(slug);
  },

  async getSearchSuggestions(query: string, locale: Locale): Promise<{
    products: Product[];
    artisans: Artisan[];
    cities: CraftCity[];
  }> {
    const q = query.trim().toLowerCase();
    if (!q) return { products: [], artisans: [], cities: [] };

    return {
      products: PRODUCTS.filter((p) =>
        `${p.title[locale]} ${p.title.en} ${p.tags.join(" ")}`.toLowerCase().includes(q)
      ).slice(0, 4),
      artisans: ARTISANS.filter((a) =>
        `${a.name[locale]} ${a.citySlug} ${a.title[locale]}`.toLowerCase().includes(q)
      ).slice(0, 3),
      cities: CRAFT_CITIES.filter((c) =>
        `${c.name[locale]} ${c.name.en} ${c.tagline[locale]}`.toLowerCase().includes(q)
      ).slice(0, 3),
    };
  },
};
