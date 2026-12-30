"use client";

import { create } from "zustand";

export interface ToastMessage {
  id: string;
  message: string;
  tone?: "success" | "info" | "error";
}

interface UIState {
  isSearchOpen: boolean;
  toasts: ToastMessage[];
  openSearch: () => void;
  closeSearch: () => void;
  showToast: (message: string, tone?: ToastMessage["tone"]) => void;
  dismissToast: (id: string) => void;
}

export const useUIStore = create<UIState>((set, get) => ({
  isSearchOpen: false,
  toasts: [],
  openSearch: () => set({ isSearchOpen: true }),
  closeSearch: () => set({ isSearchOpen: false }),
  showToast: (message, tone = "success") => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    set((state) => ({
      toasts: [...state.toasts, { id, message, tone }],
    }));
    setTimeout(() => {
      get().dismissToast(id);
    }, 3200);
  },
  dismissToast: (id) =>
    set((state) => ({
      toasts: state.toasts.filter((t) => t.id !== id),
    })),
}));
