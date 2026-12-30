"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, ShoppingBag, Tag, Trash2, Truck, X } from "lucide-react";
import { getCartTotals, useCartStore } from "@/store/cart";
import { STORE_CONFIG } from "@/config/store";
import { formatPrice } from "@/lib/format";
import { useUIStore } from "@/store/ui";

export function CartDrawer() {
  const [mounted, setMounted] = useState(false);
  const [promoInput, setPromoInput] = useState("");
  const [promoFeedback, setPromoFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  const isOpen = useCartStore((s) => s.isDrawerOpen);
  const closeDrawer = useCartStore((s) => s.closeDrawer);
  const items = useCartStore((s) => s.items);
  const promoCode = useCartStore((s) => s.promoCode);
  const deliveryMethodId = useCartStore((s) => s.deliveryMethodId);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeItem = useCartStore((s) => s.removeItem);
  const applyPromo = useCartStore((s) => s.applyPromo);
  const clearPromo = useCartStore((s) => s.clearPromo);
  const showToast = useUIStore((s) => s.showToast);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeDrawer();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, closeDrawer]);

  const totals = getCartTotals(items, promoCode, deliveryMethodId);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const res = applyPromo(promoInput);
    setPromoFeedback({ ok: res.ok, text: res.message });
    if (res.ok) {
      setPromoInput("");
      showToast(res.message, "success");
    }
  };

  if (!mounted) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[90] bg-[#041808]/45 backdrop-blur-[2px]"
            onClick={closeDrawer}
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.26, ease: "easeOut" }}
            className="fixed top-0 right-0 bottom-0 z-[100] w-[min(430px,94vw)] bg-[#fbf9f4] flex flex-col shadow-[var(--shadow-soft)]"
            role="dialog"
            aria-modal="true"
            aria-label="Shopping bag"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#e5ded0] bg-white">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-4 h-4 text-[#0b4c25]" />
                <h2 className="font-display text-2xl text-[#0b4c25]">
                  Your Bag <span className="text-base font-sans text-[#66695f]">({totals.itemCount})</span>
                </h2>
              </div>
              <button
                type="button"
                onClick={closeDrawer}
                className="p-1.5 text-[#16201a] hover:text-[#0b4c25] cursor-pointer"
                aria-label="Close bag"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Free Delivery Progress */}
            {items.length > 0 && (
              <div className="px-6 py-3.5 bg-[#f4f0e8] border-b border-[#e5ded0]">
                <div className="flex items-center gap-2 text-xs text-[#16201a]">
                  <Truck className="w-4 h-4 text-[#806230] shrink-0" />
                  {totals.freeShippingRemaining > 0 ? (
                    <span>
                      Add{" "}
                      <strong className="text-[#0b4c25]">
                        {formatPrice(totals.freeShippingRemaining)}
                      </strong>{" "}
                      more for free UK mainland delivery
                    </span>
                  ) : (
                    <span className="text-[#0b4c25] font-medium">
                      You&rsquo;ve unlocked free UK Standard Delivery!
                    </span>
                  )}
                </div>
                <div className="mt-2 h-1.5 w-full bg-[#e5ded0] overflow-hidden">
                  <div
                    className="h-full bg-[#0b4c25] transition-all duration-300"
                    style={{ width: `${totals.freeShippingProgress}%` }}
                  />
                </div>
              </div>
            )}

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-4">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="w-16 h-16 rounded-full bg-[#efebe2] flex items-center justify-center mb-4">
                    <ShoppingBag className="w-7 h-7 text-[#806230] stroke-[1.5]" />
                  </div>
                  <p className="font-display text-2xl text-[#16201a]">Your bag is empty</p>
                  <p className="mt-2 text-sm text-[#66695f] max-w-xs">
                    Explore our curated sarees, heritage jewellery, maternity wear, and silk blouses.
                  </p>
                  <Link
                    href="/shop"
                    onClick={closeDrawer}
                    className="mt-6 px-7 py-3 bg-[#0b4c25] text-white text-xs uppercase tracking-[0.2em] hover:bg-[#176538] transition-colors"
                  >
                    Continue Shopping
                  </Link>
                </div>
              ) : (
                <ul className="divide-y divide-[#e5ded0]">
                  {items.map((item) => (
                    <li key={item.variantSku} className="py-4 flex gap-4">
                      <Link
                        href={`/products/${item.slug}`}
                        onClick={closeDrawer}
                        className="relative w-20 h-24 bg-[#efebe2] shrink-0 overflow-hidden"
                      >
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          sizes="80px"
                          className="object-cover object-top"
                        />
                      </Link>
                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div>
                          <Link
                            href={`/products/${item.slug}`}
                            onClick={closeDrawer}
                            className="font-display text-lg leading-snug text-[#16201a] hover:text-[#0b4c25] line-clamp-2"
                          >
                            {item.name}
                          </Link>
                          <p className="mt-1 text-xs text-[#66695f]">
                            {item.color} · {item.size}
                          </p>
                        </div>

                        <div className="mt-3 flex items-center justify-between gap-2">
                          <div className="inline-flex items-center border border-[#d9d2c3] bg-white">
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.variantSku, item.quantity - 1)}
                              className="w-7 h-7 flex items-center justify-center text-[#16201a] hover:bg-[#fbf9f4] cursor-pointer"
                              aria-label="Decrease quantity"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="w-7 text-center text-xs font-medium">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.variantSku, item.quantity + 1)}
                              disabled={item.quantity >= item.maxStock}
                              className="w-7 h-7 flex items-center justify-center text-[#16201a] hover:bg-[#fbf9f4] disabled:opacity-40 cursor-pointer"
                              aria-label="Increase quantity"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          <div className="flex items-center gap-3">
                            <span className="text-sm font-medium text-[#0b4c25]">
                              {formatPrice(item.price * item.quantity)}
                            </span>
                            <button
                              type="button"
                              onClick={() => removeItem(item.variantSku)}
                              className="text-[#66695f] hover:text-red-700 cursor-pointer"
                              aria-label={`Remove ${item.name}`}
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Footer Summary */}
            {items.length > 0 && (
              <div className="px-6 py-5 bg-white border-t border-[#e5ded0] space-y-4">
                {/* Discount Code */}
                {promoCode ? (
                  <div className="flex items-center justify-between px-3 py-2 bg-[#f4f0e8] border border-[#b79456]/40 text-xs">
                    <span className="inline-flex items-center gap-1.5 text-[#0b4c25] font-medium">
                      <Tag className="w-3.5 h-3.5 text-[#806230]" />
                      {promoCode} applied (−{formatPrice(totals.discount)})
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        clearPromo();
                        setPromoFeedback(null);
                      }}
                      className="text-[#66695f] hover:text-[#0b4c25] underline cursor-pointer"
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleApplyPromo} className="space-y-1.5">
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={promoInput}
                        onChange={(e) => setPromoInput(e.target.value)}
                        placeholder="Enter discount code"
                        className="flex-1 px-3 py-2 text-xs border border-[#d9d2c3] bg-[#fbf9f4] text-[#16201a] focus:outline-none focus:border-[#0b4c25]"
                      />
                      <button
                        type="submit"
                        className="px-4 py-2 border border-[#0b4c25] text-[#0b4c25] text-[11px] uppercase tracking-[0.16em] hover:bg-[#0b4c25] hover:text-white transition-colors cursor-pointer"
                      >
                        Apply
                      </button>
                    </div>
                    {promoFeedback && (
                      <p
                        className={`text-[11px] ${
                          promoFeedback.ok ? "text-[#0b4c25]" : "text-red-700"
                        }`}
                      >
                        {promoFeedback.text}
                      </p>
                    )}
                  </form>
                )}

                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between text-[#474b43]">
                    <span>Subtotal</span>
                    <span>{formatPrice(totals.subtotal)}</span>
                  </div>
                  {totals.discount > 0 && (
                    <div className="flex justify-between text-[#0b4c25]">
                      <span>Discount</span>
                      <span>−{formatPrice(totals.discount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-[#474b43]">
                    <span>{totals.deliveryOption.label}</span>
                    <span>
                      {totals.deliveryFee === 0 ? (
                        <strong className="text-[#0b4c25]">Free</strong>
                      ) : (
                        formatPrice(totals.deliveryFee)
                      )}
                    </span>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-[#ece7db] text-base font-medium text-[#16201a]">
                    <span>Estimated Total</span>
                    <span className="text-[#0b4c25]">{formatPrice(totals.total)}</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-2">
                  <Link
                    href="/checkout"
                    onClick={closeDrawer}
                    className="block w-full text-center py-3.5 bg-[#0b4c25] text-white text-xs uppercase tracking-[0.22em] font-medium hover:bg-[#176538] transition-colors"
                  >
                    Proceed to Checkout
                  </Link>
                  <div className="grid grid-cols-2 gap-2">
                    <Link
                      href="/cart"
                      onClick={closeDrawer}
                      className="block text-center py-2.5 border border-[#e5ded0] text-[11px] uppercase tracking-[0.16em] text-[#16201a] hover:border-[#b79456]"
                    >
                      View Bag
                    </Link>
                    <button
                      type="button"
                      onClick={closeDrawer}
                      className="block text-center py-2.5 border border-[#e5ded0] text-[11px] uppercase tracking-[0.16em] text-[#16201a] hover:border-[#b79456] cursor-pointer"
                    >
                      Keep Shopping
                    </button>
                  </div>
                </div>
                <p className="text-[11px] text-center text-[#66695f]">
                  Prices in {STORE_CONFIG.currency} ({STORE_CONFIG.currencySymbol}) · UK & European delivery available
                </p>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
