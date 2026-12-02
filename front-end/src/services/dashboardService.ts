import { PRODUCTS } from "@/data/products";
import { apiRequest } from "@/services/apiClient";
import type { ArtisanDashboardOrder, Product } from "@/types/craft";

export const MOCK_ARTISAN_ORDERS: ArtisanDashboardOrder[] = [
  {
    id: "7RF-482910",
    customer: "Nadia El-Khoury",
    city: "Casablanca",
    productTitle: PRODUCTS[0].title,
    amountMad: 4850,
    status: "crafting",
    date: "2026-11-26",
  },
  {
    id: "7RF-482884",
    customer: "Marc Delacroix",
    city: "Lyon",
    productTitle: PRODUCTS[3].title,
    amountMad: 1890,
    status: "shipped",
    date: "2026-11-23",
  },
  {
    id: "7RF-482801",
    customer: "Kenza Berrada",
    city: "Rabat",
    productTitle: PRODUCTS[4].title,
    amountMad: 880,
    status: "delivered",
    date: "2026-11-18",
  },
  {
    id: "7RF-482760",
    customer: "Omar Chraibi",
    city: "Tanger",
    productTitle: PRODUCTS[5].title,
    amountMad: 980,
    status: "pending",
    date: "2026-11-28",
  },
];

export const dashboardService = {
  async getArtisanProducts(): Promise<Product[]> {
    const remote = await apiRequest<Product[]>("/dashboard/summary");
    return remote ?? PRODUCTS.slice(0, 6);
  },

  async getArtisanOrders(): Promise<ArtisanDashboardOrder[]> {
    return MOCK_ARTISAN_ORDERS;
  },

  async getMonthlyRevenueSeries(): Promise<{ month: string; revenue: number }[]> {
    return [
      { month: "Jun", revenue: 12400 },
      { month: "Jul", revenue: 16800 },
      { month: "Aug", revenue: 15200 },
      { month: "Sep", revenue: 21400 },
      { month: "Oct", revenue: 24900 },
      { month: "Nov", revenue: 29600 },
    ];
  },
};
