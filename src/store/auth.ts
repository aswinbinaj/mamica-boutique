"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface SavedAddress {
  id: string;
  label: string;
  fullName: string;
  line1: string;
  line2?: string;
  city: string;
  county?: string;
  postcode: string;
  country: string;
  isDefault?: boolean;
}

export interface OrderRecord {
  id: string;
  createdAt: string;
  status: "Pending Payment Setup" | "Processing" | "Dispatched" | "Delivered";
  customerName: string;
  customerEmail: string;
  shippingAddress: {
    line1: string;
    line2?: string;
    city: string;
    postcode: string;
    country: string;
  };
  deliveryMethodLabel: string;
  items: Array<{
    name: string;
    color: string;
    size: string;
    quantity: number;
    price: number;
    image: string;
    slug: string;
  }>;
  subtotal: number;
  discount: number;
  deliveryFee: number;
  total: number;
  promoCode?: string | null;
}

export interface CustomerProfile {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
}

interface AuthState {
  isAuthenticated: boolean;
  profile: CustomerProfile;
  addresses: SavedAddress[];
  orders: OrderRecord[];
  login: (email: string, name?: string) => void;
  register: (profile: CustomerProfile) => void;
  logout: () => void;
  updateProfile: (profile: Partial<CustomerProfile>) => void;
  addAddress: (address: Omit<SavedAddress, "id">) => void;
  removeAddress: (id: string) => void;
  setDefaultAddress: (id: string) => void;
  addOrder: (order: OrderRecord) => void;
}

const SAMPLE_ORDERS: OrderRecord[] = [
  {
    id: "MB-2026-1042",
    createdAt: "2026-12-12",
    status: "Delivered",
    customerName: "Ananya Sharma",
    customerEmail: "ananya.demo@example.co.uk",
    shippingAddress: {
      line1: "14 Example Street",
      city: "London",
      postcode: "SW1A 1AA",
      country: "United Kingdom",
    },
    deliveryMethodLabel: "UK Standard Delivery (Free over £50)",
    items: [
      {
        name: "Pastel Green Floral Embroidered Saree",
        color: "Pastel Green",
        size: "Free Size",
        quantity: 1,
        price: 54.0,
        image: "/images/products/saree-pastel-green-1.webp",
        slug: "pastel-green-floral-embroidered-saree",
      },
      {
        name: "Emerald Green Traditional Gold-Toned Necklace Set",
        color: "Emerald & Gold",
        size: "Adjustable",
        quantity: 1,
        price: 32.0,
        image: "/images/products/jewel-emerald-set.webp",
        slug: "emerald-green-traditional-gold-toned-necklace-set",
      },
    ],
    subtotal: 86.0,
    discount: 8.6,
    deliveryFee: 0,
    total: 77.4,
    promoCode: "MAMICA10",
  },
];

const SAMPLE_ADDRESSES: SavedAddress[] = [
  {
    id: "addr-1",
    label: "Home",
    fullName: "Ananya Sharma",
    line1: "14 Example Street",
    city: "London",
    county: "Greater London",
    postcode: "SW1A 1AA",
    country: "United Kingdom",
    isDefault: true,
  },
];

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      isAuthenticated: false,
      profile: {
        firstName: "Ananya",
        lastName: "Sharma",
        email: "ananya.demo@example.co.uk",
        phone: "",
      },
      addresses: SAMPLE_ADDRESSES,
      orders: SAMPLE_ORDERS,

      login: (email, name) =>
        set((state) => ({
          isAuthenticated: true,
          profile: {
            ...state.profile,
            email,
            firstName: name ? name.split(" ")[0] : state.profile.firstName,
            lastName: name ? name.split(" ").slice(1).join(" ") : state.profile.lastName,
          },
        })),

      register: (profile) =>
        set({
          isAuthenticated: true,
          profile,
        }),

      logout: () => set({ isAuthenticated: false }),

      updateProfile: (updates) =>
        set((state) => ({
          profile: { ...state.profile, ...updates },
        })),

      addAddress: (address) =>
        set((state) => ({
          addresses: [
            ...state.addresses,
            { ...address, id: `addr-${Date.now()}` },
          ],
        })),

      removeAddress: (id) =>
        set((state) => ({
          addresses: state.addresses.filter((a) => a.id !== id),
        })),

      setDefaultAddress: (id) =>
        set((state) => ({
          addresses: state.addresses.map((a) => ({
            ...a,
            isDefault: a.id === id,
          })),
        })),

      addOrder: (order) =>
        set((state) => ({
          orders: [order, ...state.orders],
        })),
    }),
    {
      name: "mamica-auth-v1",
    }
  )
);
