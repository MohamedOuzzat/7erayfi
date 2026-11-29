/**
 * Lightweight HTTP client structured for the Laravel Sanctum REST API (`Back-end/routes/api.php`).
 * Falls back transparently to local typed mock data when `NEXT_PUBLIC_USE_MOCK` is enabled
 * or when the Laravel API server is offline during standalone frontend preview.
 */
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000/api";
const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK !== "false";

export interface ApiRequestOptions extends RequestInit {
  token?: string;
}

export function isMockMode(): boolean {
  return USE_MOCK;
}

export async function apiRequest<T>(
  endpoint: string,
  options: ApiRequestOptions = {}
): Promise<T | null> {
  if (USE_MOCK) {
    return null;
  }

  try {
    const headers = new Headers(options.headers);
    headers.set("Accept", "application/json");
    if (!(options.body instanceof FormData)) {
      headers.set("Content-Type", "application/json");
    }
    if (options.token) {
      headers.set("Authorization", `Bearer ${options.token}`);
    }

    const res = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers,
      credentials: "include",
    });

    if (!res.ok) {
      throw new Error(`Laravel API error ${res.status}: ${res.statusText}`);
    }

    return (await res.json()) as T;
  } catch {
    return null;
  }
}
