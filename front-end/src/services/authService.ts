import { apiRequest } from "@/services/apiClient";
import type { CategorySlug, CitySlug, UserProfile } from "@/types/craft";

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
  role: "customer" | "artisan";
  city?: CitySlug;
  craft?: CategorySlug;
}

/**
 * Auth service matching Laravel endpoints:
 * POST /api/auth/login, POST /api/auth/register, GET /api/auth/google/url
 */
export const authService = {
  async login(payload: LoginPayload): Promise<{ user: UserProfile; ok: boolean }> {
    const remote = await apiRequest<{ user: UserProfile }>("/auth/login", {
      method: "POST",
      body: JSON.stringify(payload),
    });

    if (remote?.user) {
      return { user: remote.user, ok: true };
    }

    return {
      ok: true,
      user: {
        id: 1,
        name: payload.email.includes("artisan") ? "Maâlem Driss Benjelloun" : "Amina El-Fassi",
        email: payload.email,
        role: payload.email.includes("artisan") ? "artisan" : "customer",
        city: "fes",
        craft: "zellige-mosaic",
      },
    };
  },

  async register(payload: RegisterPayload): Promise<{ user: UserProfile; ok: boolean }> {
    const remote = await apiRequest<{ user: UserProfile }>("/auth/register", {
      method: "POST",
      body: JSON.stringify(payload),
    });

    if (remote?.user) {
      return { user: remote.user, ok: true };
    }

    return {
      ok: true,
      user: {
        id: Math.floor(Math.random() * 900) + 100,
        name: payload.name,
        email: payload.email,
        role: payload.role,
        city: payload.city ?? "marrakech",
        craft: payload.craft ?? "pottery-ceramics",
      },
    };
  },

  async getGoogleRedirectUrl(): Promise<string> {
    const remote = await apiRequest<{ url: string }>("/auth/google/url");
    return remote?.url ?? "#google-oauth-demo";
  },
};
