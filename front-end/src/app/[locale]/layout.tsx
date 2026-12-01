import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import {
  Amiri,
  Cormorant_Garamond,
  Plus_Jakarta_Sans,
  Reem_Kufi,
} from "next/font/google";
import { routing } from "@/i18n/routing";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { AuthProvider } from "@/components/providers/AuthProvider";
import { CartFavoritesProvider } from "@/components/providers/CartFavoritesProvider";
import { LenisProvider } from "@/components/providers/LenisProvider";
import {
  CustomCursor,
  Preloader,
  ScrollProgressBorder,
} from "@/components/motion/WowPrimitives";
import { ArchPageTransition } from "@/components/motion/ArchPageTransition";
import { Navbar } from "@/components/layout/Navbar";
import { CartDrawer } from "@/components/layout/CartDrawer";
import { Footer } from "@/components/layout/Footer";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
  preload: false,
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
  preload: false,
});

const amiri = Amiri({
  subsets: ["arabic", "latin"],
  weight: ["400", "700"],
  variable: "--font-amiri",
  display: "swap",
  preload: false,
});

const kufi = Reem_Kufi({
  subsets: ["arabic", "latin"],
  weight: ["500", "600", "700"],
  variable: "--font-kufi",
  display: "swap",
  preload: false,
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: {
    default: "7erayfi (حرفي) · Authentic Moroccan Craftsmanship Marketplace",
    template: "%s · 7erayfi (حرفي)",
  },
  description:
    "Discover hand-chiseled Fes zellige, High Atlas Berber rugs, Marrakech brass lanterns, and Safi ceramics directly from verified Moroccan master artisans.",
  openGraph: {
    title: "7erayfi (حرفي) · Living Moroccan Craftsmanship",
    description:
      "Connect directly with master Moroccan artisans from Fes, Marrakech, Safi, Essaouira, Chefchaouen, and Tetouan.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "7erayfi (حرفي) · Living Moroccan Craftsmanship",
    description:
      "Museum-grade Moroccan artisanal pieces directly from the workshop.",
  },
};

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();
  const dir = locale === "ar" ? "rtl" : "ltr";

  return (
    <html
      lang={locale}
      dir={dir}
      suppressHydrationWarning
      className={`${cormorant.variable} ${jakarta.variable} ${amiri.variable} ${kufi.variable} h-full antialiased`}
    >
      <body className="tadelakt-texture min-h-full flex flex-col">
        <NextIntlClientProvider messages={messages}>
          <ThemeProvider>
            <AuthProvider>
              <CartFavoritesProvider>
                <LenisProvider>
                  <Preloader />
                  <ScrollProgressBorder />
                  <CustomCursor />
                  <Navbar />
                  <CartDrawer />
                  <main className="flex-1 flex flex-col">
                    <ArchPageTransition>{children}</ArchPageTransition>
                  </main>
                  <Footer />
                </LenisProvider>
              </CartFavoritesProvider>
            </AuthProvider>
          </ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
