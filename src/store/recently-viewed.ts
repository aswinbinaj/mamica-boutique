"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

interface RecentlyViewedState {
  productIds: string[];
  record: (productId: string) => void;
}

export const useRecentlyViewedStore = create<RecentlyViewedState>()(
  persist(
    (set) => ({
      productIds: [],
      record: (productId) =>
        set((state) => {
          const next = [
            productId,
            ...state.productIds.filter((id) => id !== productId),
          ].slice(0, 8);
          return { productIds: next };
        }),
    }),
    {
      name: "mamica-recently-viewed-v1",
    }
  )
);
