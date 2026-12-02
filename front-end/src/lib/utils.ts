import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { Locale, LocalizedString } from "@/types/craft";

/** Merge Tailwind classes cleanly */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Pick localized text with graceful fallback */
export function pickLocale(value: LocalizedString, locale: Locale): string {
  return value[locale] ?? value.en ?? value.fr ?? value.ar;
}

/** Format MAD price cleanly across locales */
export function formatMad(amount: number, locale: Locale): string {
  if (locale === "ar") {
    return `${amount.toLocaleString("fr-MA")} د.م.`;
  }
  if (locale === "fr") {
    return `${amount.toLocaleString("fr-MA")} MAD`;
  }
  return `${amount.toLocaleString("en-US")} MAD`;
}
