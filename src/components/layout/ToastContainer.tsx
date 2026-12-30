"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, Info, AlertCircle, X } from "lucide-react";
import { useUIStore } from "@/store/ui";

export function ToastContainer() {
  const toasts = useUIStore((s) => s.toasts);
  const dismissToast = useUIStore((s) => s.dismissToast);

  return (
    <div
      className="fixed bottom-20 left-1/2 -translate-x-1/2 z-[120] flex flex-col gap-2 items-center pointer-events-none w-full max-w-sm px-4"
      aria-live="polite"
    >
      <AnimatePresence>
        {toasts.map((toast) => {
          const Icon =
            toast.tone === "error"
              ? AlertCircle
              : toast.tone === "info"
              ? Info
              : Check;
          const border =
            toast.tone === "error"
              ? "border-red-700/40 bg-[#fffaf9] text-[#5e1f19]"
              : "border-[#b79456]/60 bg-[#053717] text-[#fbf9f4]";
          return (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.2 }}
              className={`pointer-events-auto flex items-center gap-3 px-4 py-3 border shadow-[var(--shadow-soft)] w-full ${border}`}
            >
              <Icon className="w-4 h-4 shrink-0 text-[#d7b578]" />
              <p className="text-xs tracking-wide flex-1">{toast.message}</p>
              <button
                onClick={() => dismissToast(toast.id)}
                className="opacity-70 hover:opacity-100 cursor-pointer"
                aria-label="Dismiss notification"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
