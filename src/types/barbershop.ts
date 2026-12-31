export type ServiceCategory = "haircuts" | "beard" | "extras" | "camouflage";

export interface ServiceItem {
  id: string;
  title: string;
  category: ServiceCategory;
  duration: string;
  description?: string;
  featured?: boolean;
}

export interface BarberItem {
  id: string;
  name: string;
  role: string;
  rating: number;
  reviewsCount: number;
  photo: string;
  bookingUrl: string;
  isPreferred?: boolean;
  isUnavailable?: boolean;
  unavailableNote?: string;
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  tag: "Зал" | "Стрижки" | "Детали";
  span?: "featured" | "tall" | "wide";
}

export interface BarbershopInfo {
  brandName: string;
  subLabel: string;
  city: string;
  address: string;
  bookingUrl: string;
  logoUrl?: string;
  currency: string;
}
