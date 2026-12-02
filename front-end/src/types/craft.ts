export type Locale = "en" | "fr" | "ar";

export interface LocalizedString {
  en: string;
  fr: string;
  ar: string;
}

export type CategorySlug =
  | "zellige-mosaic"
  | "berber-rugs"
  | "pottery-ceramics"
  | "leather-babouches"
  | "copper-lanterns"
  | "thuya-wood"
  | "argan-cosmetics"
  | "silver-jewelry"
  | "caftans-embroidery"
  | "basketry-rattan";

export type CitySlug =
  | "fes"
  | "marrakech"
  | "safi"
  | "essaouira"
  | "chefchaouen"
  | "tetouan"
  | "meknes"
  | "rabat";

export interface CraftCity {
  slug: CitySlug;
  name: LocalizedString;
  region: LocalizedString;
  tagline: LocalizedString;
  description: LocalizedString;
  famousFor: LocalizedString[];
  artisanCount: number;
  accentColor: string;
  /** SVG normalized coordinates on the stylized Morocco map (0..400 x 0..420) */
  mapPoint: { x: number; y: number };
}

export interface CraftCategory {
  slug: CategorySlug;
  name: LocalizedString;
  arabicCalligraphy: string;
  tagline: LocalizedString;
  description: LocalizedString;
  heritageOrigin: LocalizedString;
  accentColor: string;
  secondaryColor: string;
  patternVariant: "khatam" | "starburst" | "mosaic";
  productCount: number;
  image: string;
}

export interface Artisan {
  id: number;
  slug: string;
  name: LocalizedString;
  title: LocalizedString;
  citySlug: CitySlug;
  categorySlug: CategorySlug;
  yearsExperience: number;
  rating: number;
  reviewCount: number;
  verified: boolean;
  avatar: string;
  coverImage: string;
  workshopImages: string[];
  quote: LocalizedString;
  story: LocalizedString;
  specialties: LocalizedString[];
}

export interface MakingStep {
  step: number;
  title: LocalizedString;
  description: LocalizedString;
  duration: LocalizedString;
}

export interface ProductReview {
  id: string;
  author: string;
  city: string;
  rating: number;
  date: string;
  comment: LocalizedString;
}

export interface Product {
  id: number;
  slug: string;
  title: LocalizedString;
  subtitle: LocalizedString;
  categorySlug: CategorySlug;
  citySlug: CitySlug;
  artisanId: number;
  priceMad: number;
  compareAtMad?: number;
  material: LocalizedString;
  dimensions: string;
  weight: string;
  inStock: number;
  featured: boolean;
  rating: number;
  reviewCount: number;
  images: string[];
  story: LocalizedString;
  makingSteps: MakingStep[];
  reviews: ProductReview[];
  tags: string[];
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface OrderSummary {
  orderNumber: string;
  createdAt: string;
  customerName: string;
  city: string;
  address: string;
  paymentMethod: "card" | "cod";
  items: CartItem[];
  subtotalMad: number;
  shippingMad: number;
  totalMad: number;
}

export interface ArtisanDashboardOrder {
  id: string;
  customer: string;
  city: string;
  productTitle: LocalizedString;
  amountMad: number;
  status: "pending" | "crafting" | "shipped" | "delivered";
  date: string;
}

export interface UserProfile {
  id: number;
  name: string;
  email: string;
  role: "customer" | "artisan";
  city?: CitySlug;
  craft?: CategorySlug;
  bio?: string;
}
