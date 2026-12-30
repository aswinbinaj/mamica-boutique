import { STORE_CONFIG, type DeliveryOption, type PromoCode } from "@/config/store";

export function formatPrice(amount: number): string {
  return new Intl.NumberFormat(STORE_CONFIG.locale, {
    style: "currency",
    currency: STORE_CONFIG.currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function getDiscountPercent(price: number, compareAtPrice?: number): number {
  if (!compareAtPrice || compareAtPrice <= price) return 0;
  return Math.round(((compareAtPrice - price) / compareAtPrice) * 100);
}

export function calculateDeliveryFee(
  option: DeliveryOption,
  subtotalAfterDiscount: number
): number {
  if (option.freeOver && subtotalAfterDiscount >= option.freeOver) {
    return 0;
  }
  return option.price;
}

export function calculatePromoDiscount(
  promo: PromoCode | null,
  subtotal: number
): number {
  if (!promo || subtotal < promo.minSubtotal) return 0;
  if (promo.type === "percentage") {
    return Number(((subtotal * promo.value) / 100).toFixed(2));
  }
  return Math.min(promo.value, subtotal);
}

export function findPromoCode(input: string): PromoCode | null {
  const normalized = input.trim().toUpperCase();
  if (!normalized) return null;
  return STORE_CONFIG.promoCodes.find((p) => p.code === normalized) ?? null;
}

export function cmToIn(cm: number): string {
  return (cm / 2.54).toFixed(1).replace(/\.0$/, "");
}

export function inToCm(inches: number): string {
  return Math.round(inches * 2.54).toString();
}
