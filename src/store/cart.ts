"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { DeliveryOption } from "@/config/store";
import { STORE_CONFIG } from "@/config/store";
import { calculateDeliveryFee, calculatePromoDiscount, findPromoCode } from "@/lib/format";

export interface CartItem {
  productId: string;
  slug: string;
  name: string;
  image: string;
  variantSku: string;
  color: string;
  size: string;
  price: number;
  compareAtPrice?: number;
  quantity: number;
  maxStock: number;
}

interface CartState {
  items: CartItem[];
  promoCode: string | null;
  deliveryMethodId: DeliveryOption["id"];
  isDrawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  addItem: (item: CartItem) => void;
  removeItem: (variantSku: string) => void;
  updateQuantity: (variantSku: string, quantity: number) => void;
  applyPromo: (code: string) => { ok: boolean; message: string };
  clearPromo: () => void;
  setDeliveryMethod: (id: DeliveryOption["id"]) => void;
  clearCart: () => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      promoCode: null,
      deliveryMethodId: "uk-standard",
      isDrawerOpen: false,

      openDrawer: () => set({ isDrawerOpen: true }),
      closeDrawer: () => set({ isDrawerOpen: false }),

      addItem: (newItem) => {
        set((state) => {
          const idx = state.items.findIndex(
            (item) => item.variantSku === newItem.variantSku
          );
          if (idx > -1) {
            const updated = [...state.items];
            const current = updated[idx];
            updated[idx] = {
              ...current,
              quantity: Math.min(current.maxStock, current.quantity + newItem.quantity),
            };
            return { items: updated };
          }
          return {
            items: [
              ...state.items,
              {
                ...newItem,
                quantity: Math.min(newItem.maxStock, Math.max(1, newItem.quantity)),
              },
            ],
          };
        });
      },

      removeItem: (variantSku) => {
        set((state) => ({
          items: state.items.filter((item) => item.variantSku !== variantSku),
        }));
      },

      updateQuantity: (variantSku, quantity) => {
        if (quantity <= 0) {
          get().removeItem(variantSku);
          return;
        }
        set((state) => ({
          items: state.items.map((item) =>
            item.variantSku === variantSku
              ? { ...item, quantity: Math.min(item.maxStock, Math.max(1, quantity)) }
              : item
          ),
        }));
      },

      applyPromo: (input) => {
        const promo = findPromoCode(input);
        if (!promo) {
          return { ok: false, message: "This discount code is not valid or has expired." };
        }
        const subtotal = get().items.reduce((sum, i) => sum + i.price * i.quantity, 0);
        if (subtotal < promo.minSubtotal) {
          return {
            ok: false,
            message: `Minimum order of £${promo.minSubtotal.toFixed(2)} required for ${promo.code}.`,
          };
        }
        set({ promoCode: promo.code });
        return { ok: true, message: `${promo.code} applied — ${promo.label}` };
      },

      clearPromo: () => set({ promoCode: null }),
      setDeliveryMethod: (deliveryMethodId) => set({ deliveryMethodId }),
      clearCart: () => set({ items: [], promoCode: null }),
    }),
    {
      name: "mamica-cart-v1",
      partialize: (state) => ({
        items: state.items,
        promoCode: state.promoCode,
        deliveryMethodId: state.deliveryMethodId,
      }),
    }
  )
);

export function getCartTotals(
  items: CartItem[],
  promoCode: string | null,
  deliveryMethodId: DeliveryOption["id"]
) {
  const itemCount = items.reduce((sum, i) => sum + i.quantity, 0);
  const subtotal = Number(
    items.reduce((sum, i) => sum + i.price * i.quantity, 0).toFixed(2)
  );
  const promo = promoCode ? findPromoCode(promoCode) : null;
  const discount = calculatePromoDiscount(promo, subtotal);
  const afterDiscount = Math.max(0, subtotal - discount);
  const deliveryOption =
    STORE_CONFIG.deliveryOptions.find((o) => o.id === deliveryMethodId) ??
    STORE_CONFIG.deliveryOptions[0];
  const deliveryFee =
    items.length === 0 ? 0 : calculateDeliveryFee(deliveryOption, afterDiscount);
  const total = Number((afterDiscount + deliveryFee).toFixed(2));
  const freeShippingRemaining = Math.max(
    0,
    STORE_CONFIG.freeUkShippingThreshold - afterDiscount
  );
  const freeShippingProgress = Math.min(
    100,
    Math.round((afterDiscount / STORE_CONFIG.freeUkShippingThreshold) * 100)
  );

  return {
    itemCount,
    subtotal,
    discount,
    afterDiscount,
    deliveryOption,
    deliveryFee,
    total,
    freeShippingRemaining,
    freeShippingProgress,
    promo,
  };
}
