"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Minus, Plus, ShoppingBag, Tag, Trash2, Truck } from "lucide-react";
import { getCartTotals, useCartStore } from "@/store/cart";
import { STORE_CONFIG } from "@/config/store";
import { formatPrice } from "@/lib/format";
import { useUIStore } from "@/store/ui";
import { Breadcrumbs } from "@/components/shop/Breadcrumbs";

export default function CartPage() {
  const [mounted, setMounted] = useState(false);
  const [promoInput, setPromoInput] = useState("");
  const [promoFeedback, setPromoFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  const items = useCartStore((s) => s.items);
  const promoCode = useCartStore((s) => s.promoCode);
  const deliveryMethodId = useCartStore((s) => s.deliveryMethodId);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeItem = useCartStore((s) => s.removeItem);
  const applyPromo = useCartStore((s) => s.applyPromo);
  const clearPromo = useCartStore((s) => s.clearPromo);
  const setDeliveryMethod = useCartStore((s) => s.setDeliveryMethod);
  const showToast = useUIStore((s) => s.showToast);

  useEffect(() => {
    setMounted(true);
  }, []);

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

  return (
    <div className="bg-white min-h-[70vh] pb-20">
      <div className="bg-[#fbf9f4] border-b border-[#ece7db] py-10 md:py-12">
        <div className="max-w-[1320px] mx-auto px-5 md:px-10">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Shopping Bag", href: "/cart" },
            ]}
          />
          <h1 className="mt-4 font-display text-4xl md:text-5xl text-[#16201a]">
            Shopping Bag
          </h1>
        </div>
      </div>

      <div className="max-w-[1320px] mx-auto px-5 md:px-10 pt-10">
        {!mounted ? (
          <div className="h-48" />
        ) : items.length === 0 ? (
          <div className="py-20 text-center bg-[#fbf9f4] border border-[#ece7db] px-6">
            <div className="w-16 h-16 rounded-full bg-[#efebe2] mx-auto flex items-center justify-center mb-4">
              <ShoppingBag className="w-7 h-7 text-[#806230] stroke-[1.5]" />
            </div>
            <h2 className="font-display text-3xl text-[#16201a]">
              Your shopping bag is empty
            </h2>
            <p className="mt-2 text-sm text-[#66695f] max-w-md mx-auto">
              Discover our latest sarees, heritage jewellery sets, maternity dresses, and embroidered blouses.
            </p>
            <Link
              href="/shop"
              className="mt-7 inline-block px-8 py-3.5 bg-[#0b4c25] text-white text-xs uppercase tracking-[0.22em] hover:bg-[#176538]"
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_0.9fr] gap-10 lg:gap-14">
            {/* Cart Items Column */}
            <div>
              {/* Free Delivery Progress Bar */}
              <div className="p-4 bg-[#f4f0e8] border border-[#e5ded0] mb-6">
                <div className="flex items-center gap-2 text-sm text-[#16201a]">
                  <Truck className="w-4 h-4 text-[#806230] shrink-0" />
                  {totals.freeShippingRemaining > 0 ? (
                    <span>
                      Add{" "}
                      <strong className="text-[#0b4c25]">
                        {formatPrice(totals.freeShippingRemaining)}
                      </strong>{" "}
                      more to qualify for <strong>Free UK Standard Delivery</strong>
                    </span>
                  ) : (
                    <span className="text-[#0b4c25] font-medium">
                      Your order qualifies for Free UK Standard Delivery!
                    </span>
                  )}
                </div>
                <div className="mt-2.5 h-2 w-full bg-[#e5ded0] overflow-hidden">
                  <div
                    className="h-full bg-[#0b4c25] transition-all duration-300"
                    style={{ width: `${totals.freeShippingProgress}%` }}
                  />
                </div>
              </div>

              <div className="divide-y divide-[#e5ded0] border-y border-[#e5ded0]">
                {items.map((item) => (
                  <div key={item.variantSku} className="py-6 flex gap-4 sm:gap-6">
                    <Link
                      href={`/products/${item.slug}`}
                      className="relative w-24 h-32 sm:w-28 sm:h-36 bg-[#efebe2] shrink-0 overflow-hidden"
                    >
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes="112px"
                        className="object-cover object-top"
                      />
                    </Link>

                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                        <div>
                          <Link
                            href={`/products/${item.slug}`}
                            className="font-display text-2xl leading-snug text-[#16201a] hover:text-[#0b4c25]"
                          >
                            {item.name}
                          </Link>
                          <p className="mt-1 text-xs text-[#66695f]">
                            Colour: {item.color} · Size: {item.size}
                          </p>
                          <p className="mt-0.5 text-[11px] text-[#66695f]">
                            Unit Price: {formatPrice(item.price)}
                          </p>
                        </div>
                        <p className="text-base font-medium text-[#0b4c25] shrink-0">
                          {formatPrice(item.price * item.quantity)}
                        </p>
                      </div>

                      <div className="mt-4 flex items-center justify-between">
                        <div className="inline-flex items-center border border-[#d9d2c3] bg-white">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.variantSku, item.quantity - 1)}
                            className="w-8 h-8 flex items-center justify-center hover:bg-[#fbf9f4] cursor-pointer"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-9 text-center text-sm font-medium">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.variantSku, item.quantity + 1)}
                            disabled={item.quantity >= item.maxStock}
                            className="w-8 h-8 flex items-center justify-center hover:bg-[#fbf9f4] disabled:opacity-40 cursor-pointer"
                            aria-label="Increase quantity"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeItem(item.variantSku)}
                          className="inline-flex items-center gap-1.5 text-xs text-[#66695f] hover:text-red-700 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6">
                <Link href="/shop" className="gold-link">
                  Continue Shopping
                </Link>
              </div>
            </div>

            {/* Order Summary Column */}
            <aside className="bg-[#fbf9f4] border border-[#e5ded0] p-6 sm:p-8 h-fit lg:sticky lg:top-24 space-y-6">
              <h2 className="font-display text-3xl text-[#0b4c25]">Order Summary</h2>

              {/* Delivery Estimator */}
              <div>
                <p className="text-xs uppercase tracking-[0.16em] text-[#806230] mb-2.5">
                  Delivery Method
                </p>
                <div className="space-y-2">
                  {STORE_CONFIG.deliveryOptions.map((option) => {
                    const isFree =
                      option.freeOver && totals.afterDiscount >= option.freeOver;
                    return (
                      <label
                        key={option.id}
                        className={`flex items-start justify-between gap-3 p-3 border cursor-pointer bg-white transition-colors ${
                          deliveryMethodId === option.id
                            ? "border-[#0b4c25]"
                            : "border-[#e5ded0] hover:border-[#b79456]"
                        }`}
                      >
                        <div className="flex items-start gap-2.5">
                          <input
                            type="radio"
                            name="cart-delivery"
                            checked={deliveryMethodId === option.id}
                            onChange={() => setDeliveryMethod(option.id)}
                            className="mt-0.5 accent-[#0b4c25]"
                          />
                          <div>
                            <p className="text-xs font-medium text-[#16201a]">
                              {option.label}
                            </p>
                            <p className="text-[11px] text-[#66695f]">{option.estimate}</p>
                          </div>
                        </div>
                        <span className="text-xs font-medium text-[#0b4c25] shrink-0">
                          {isFree ? "Free" : formatPrice(option.price)}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Discount Code */}
              <div>
                {promoCode ? (
                  <div className="flex items-center justify-between px-3 py-2.5 bg-white border border-[#b79456]/50 text-xs">
                    <span className="inline-flex items-center gap-1.5 text-[#0b4c25] font-medium">
                      <Tag className="w-3.5 h-3.5 text-[#806230]" />
                      {promoCode} (−{formatPrice(totals.discount)})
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
                    <label htmlFor="cart-promo" className="text-xs uppercase tracking-[0.16em] text-[#806230] block">
                      Discount Code
                    </label>
                    <div className="flex gap-2">
                      <input
                        id="cart-promo"
                        type="text"
                        value={promoInput}
                        onChange={(e) => setPromoInput(e.target.value)}
                        placeholder="Enter discount code"
                        className="flex-1 px-3 py-2.5 text-xs bg-white border border-[#d9d2c3] focus:outline-none focus:border-[#0b4c25]"
                      />
                      <button
                        type="submit"
                        className="px-4 py-2.5 border border-[#0b4c25] text-[#0b4c25] text-[11px] uppercase tracking-[0.16em] hover:bg-[#0b4c25] hover:text-white transition-colors cursor-pointer"
                      >
                        Apply
                      </button>
                    </div>
                    {promoFeedback && (
                      <p className={`text-[11px] ${promoFeedback.ok ? "text-[#0b4c25]" : "text-red-700"}`}>
                        {promoFeedback.text}
                      </p>
                    )}
                  </form>
                )}
              </div>

              {/* Totals */}
              <div className="space-y-2.5 pt-4 border-t border-[#e5ded0] text-sm">
                <div className="flex justify-between text-[#474b43]">
                  <span>Subtotal</span>
                  <span>{formatPrice(totals.subtotal)}</span>
                </div>
                {totals.discount > 0 && (
                  <div className="flex justify-between text-[#0b4c25]">
                    <span>Discount ({promoCode})</span>
                    <span>−{formatPrice(totals.discount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-[#474b43]">
                  <span>Delivery ({totals.deliveryOption.label})</span>
                  <span>
                    {totals.deliveryFee === 0 ? (
                      <strong className="text-[#0b4c25]">Free</strong>
                    ) : (
                      formatPrice(totals.deliveryFee)
                    )}
                  </span>
                </div>
                <div className="flex justify-between pt-3 border-t border-[#e5ded0] text-lg font-medium text-[#16201a]">
                  <span>Order Total</span>
                  <span className="text-[#0b4c25]">{formatPrice(totals.total)}</span>
                </div>
              </div>

              <Link
                href="/checkout"
                className="block w-full text-center py-4 bg-[#0b4c25] text-white text-xs uppercase tracking-[0.22em] font-medium hover:bg-[#176538] transition-colors"
              >
                Proceed to Checkout
              </Link>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
