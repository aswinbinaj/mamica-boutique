"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, MessageCircle } from "lucide-react";
import { useAuthStore } from "@/store/auth";
import { formatPrice } from "@/lib/format";
import { getWhatsAppUrl } from "@/config/store";

function OrderConfirmationInner() {
  const params = useSearchParams();
  const orderId = params.get("order") || "";
  const [mounted, setMounted] = useState(false);
  const orders = useAuthStore((s) => s.orders);

  useEffect(() => {
    setMounted(true);
  }, []);

  const order = mounted ? orders.find((o) => o.id === orderId) ?? orders[0] : undefined;

  return (
    <div className="max-w-[760px] mx-auto px-5 py-16 md:py-24">
      <div className="bg-[#fbf9f4] border border-[#b79456]/50 p-8 md:p-12 text-center">
        <CheckCircle2 className="w-12 h-12 text-[#0b4c25] mx-auto stroke-[1.5]" />
        <p className="mt-4 text-xs uppercase tracking-[0.26em] text-[#806230]">
          Order Request Saved
        </p>
        <h1 className="mt-2 font-display text-4xl md:text-5xl text-[#16201a]">
          Thank You for Your Order
        </h1>
        <p className="mt-3 text-sm text-[#474b43] max-w-lg mx-auto leading-relaxed">
          Your order reference is{" "}
          <strong className="text-[#0b4c25]">{order?.id || orderId || "Pending"}</strong>.
          No online payment has been charged because live Stripe checkout is not yet
          connected.
        </p>

        {order && (
          <div className="mt-8 text-left bg-white border border-[#e5ded0] p-6 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-[#474b43] pb-4 border-b border-[#ece7db]">
              <div>
                <p className="uppercase tracking-[0.16em] text-[#806230] mb-1">
                  Delivering To
                </p>
                <p className="font-medium text-[#16201a]">{order.customerName}</p>
                <p>{order.shippingAddress.line1}</p>
                <p>
                  {order.shippingAddress.city}, {order.shippingAddress.postcode}
                </p>
                <p>{order.shippingAddress.country}</p>
              </div>
              <div>
                <p className="uppercase tracking-[0.16em] text-[#806230] mb-1">
                  Delivery Method & Status
                </p>
                <p className="text-[#16201a] font-medium">{order.deliveryMethodLabel}</p>
                <p className="mt-1 inline-block px-2.5 py-0.5 bg-[#f4f0e8] border border-[#b79456]/40 text-[#0b4c25] font-medium">
                  {order.status}
                </p>
              </div>
            </div>

            <div className="space-y-2 text-sm">
              {order.items.map((item, idx) => (
                <div key={idx} className="flex justify-between text-[#474b43]">
                  <span>
                    {item.name} ({item.color}, {item.size}) × {item.quantity}
                  </span>
                  <span>{formatPrice(item.price * item.quantity)}</span>
                </div>
              ))}
              <div className="flex justify-between pt-3 border-t border-[#ece7db] font-medium text-[#0b4c25] text-base">
                <span>Total</span>
                <span>{formatPrice(order.total)}</span>
              </div>
            </div>
          </div>
        )}

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
          <a
            href={getWhatsAppUrl(
              `Hello Mamica Boutique, I just submitted order request ${order?.id || orderId} and would like to confirm availability.`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#0b4c25] text-white text-xs uppercase tracking-[0.2em] hover:bg-[#176538]"
          >
            <MessageCircle className="w-4 h-4 text-[#25d366]" />
            Confirm on WhatsApp
          </a>
          <Link
            href="/shop"
            className="px-7 py-3.5 border border-[#b79456] text-[#0b4c25] text-xs uppercase tracking-[0.2em] hover:bg-[#0b4c25] hover:text-white transition-colors"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function OrderConfirmationPage() {
  return (
    <Suspense fallback={<div className="min-h-[60vh]" />}>
      <OrderConfirmationInner />
    </Suspense>
  );
}
