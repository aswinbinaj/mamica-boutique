export interface DeliveryOption {
  id: "uk-standard" | "uk-express" | "europe";
  label: string;
  description: string;
  estimate: string;
  price: number;
  freeOver?: number;
  region: "UK" | "EU";
}

export interface PromoCode {
  code: string;
  label: string;
  type: "percentage" | "fixed";
  value: number;
  minSubtotal: number;
}

export const STORE_CONFIG = {
  brandName: "Mamica Boutique",
  tagline: "Where Style Meets Your Story",
  description:
    "Thoughtfully chosen clothing that feels as good as it looks, from daily wear to festive favourites. Curated for UK customers.",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://mamicaboutique.co.uk",
  currency: "GBP",
  currencySymbol: "£",
  locale: "en-GB",
  contact: {
    email: "mamicaboutique@gmail.com",
    // Configure real WhatsApp number via environment variable before launch.
    whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "",
  },
  freeUkShippingThreshold: 50,
  dispatchEstimate: "2–4 working days",
  announcementItems: [
    "New styles for every occasion",
    "Free shipping above £50",
  ],
  deliveryOptions: [
    {
      id: "uk-standard",
      label: "UK Standard Delivery",
      description: "Tracked mainland UK delivery. Free on orders over £50.",
      estimate: "2–4 working days",
      price: 3.29,
      freeOver: 50,
      region: "UK",
    },
    {
      id: "uk-express",
      label: "UK Express Delivery",
      description: "Priority tracked dispatch across the UK.",
      estimate: "1–2 working days",
      price: 4.12,
      region: "UK",
    },
    {
      id: "europe",
      label: "European Delivery",
      description: "Tracked international delivery to Europe.",
      estimate: "5–10 working days",
      price: 14.99,
      region: "EU",
    },
  ] as DeliveryOption[],
  // Sample promo codes for interactive cart/checkout demo
  promoCodes: [
    {
      code: "MAMICA10",
      label: "10% off your order",
      type: "percentage",
      value: 10,
      minSubtotal: 30,
    },
    {
      code: "WELCOME5",
      label: "£5 off orders over £40",
      type: "fixed",
      value: 5,
      minSubtotal: 40,
    },
  ] as PromoCode[],
} as const;

export function getWhatsAppUrl(message: string): string {
  const digits = STORE_CONFIG.contact.whatsappNumber.replace(/[^\d]/g, "");
  const encoded = encodeURIComponent(message);
  if (digits) {
    return `https://wa.me/${digits}?text=${encoded}`;
  }
  // Safe fallback link so WhatsApp contact stays functional until NEXT_PUBLIC_WHATSAPP_NUMBER is set
  return `https://api.whatsapp.com/send?text=${encoded}`;
}
