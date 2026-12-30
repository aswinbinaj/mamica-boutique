"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useParams } from "next/navigation";
import { useAuthStore } from "@/store/auth";
import { formatPrice } from "@/lib/format";
import { Breadcrumbs } from "@/components/shop/Breadcrumbs";

export default function OrderDetailPage() {
  const params = useParams<{ id: string }>();
  const [mounted, setMounted] = useState(false);
  const orders = useAuthStore((s) => s.orders);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return <div className="min-h-[60vh]" />;
  const order = orders.find((o) => o.id === params.id);

  if (!order) {
    return (
      <div className="max-w-[700px] mx-auto px-5 py-20 text-center">
        <h1 className="font-display text-4xl text-[#16201a]">Order Not Found</h1>
        <Link href="/account" className="mt-6 inline-block gold-link">
          Back to Order History
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-white pb-20">
      <div className="bg-[#fbf9f4] border-b border-[#ece7db] py-10">
        <div className="max-w-[1000px] mx-auto px-5 md:px-10">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Account", href: "/account" },
              { name: order.id, href: `/account/orders/${order.id}` },
            ]}
          />
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <h1 className="font-display text-4xl text-[#16201a]">Order {order.id}</h1>
            <span className="px-3 py-1 bg-[#f4f0e8] border border-[#b79456]/50 text-xs text-[#0b4c25] font-medium">
              {order.status}
            </span>
          </div>
          <p className="mt-1 text-xs text-[#66695f]">Placed on {order.createdAt}</p>
        </div>
      </div>

      <div className="max-w-[1000px] mx-auto px-5 md:px-10 pt-10 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-[#fbf9f4] border border-[#e5ded0] p-6 text-sm text-[#474b43]">
          <div>
            <p className="text-xs uppercase tracking-[0.16em] text-[#806230] mb-1.5">
              Shipping Address
            </p>
            <p className="font-medium text-[#16201a]">{order.customerName}</p>
            <p>{order.shippingAddress.line1}</p>
            <p>
              {order.shippingAddress.city}, {order.shippingAddress.postcode}
            </p>
            <p>{order.shippingAddress.country}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.16em] text-[#806230] mb-1.5">
              Delivery & Contact
            </p>
            <p className="font-medium text-[#16201a]">{order.deliveryMethodLabel}</p>
            <p className="mt-1">{order.customerEmail}</p>
          </div>
        </div>

        <div className="border-y border-[#e5ded0] divide-y divide-[#e5ded0]">
          {order.items.map((item, idx) => (
            <div key={idx} className="py-5 flex items-center gap-4">
              <div className="relative w-16 h-20 bg-[#efebe2] shrink-0 overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="64px"
                  className="object-cover object-top"
                />
              </div>
              <div className="flex-1">
                <Link
                  href={`/products/${item.slug}`}
                  className="font-display text-xl text-[#16201a] hover:text-[#0b4c25]"
                >
                  {item.name}
                </Link>
                <p className="text-xs text-[#66695f]">
                  {item.color} · {item.size} · Qty {item.quantity}
                </p>
              </div>
              <span className="font-medium text-[#0b4c25]">
                {formatPrice(item.price * item.quantity)}
              </span>
            </div>
          ))}
        </div>

        <div className="max-w-xs ml-auto space-y-2 text-sm">
          <div className="flex justify-between text-[#474b43]">
            <span>Subtotal</span>
            <span>{formatPrice(order.subtotal)}</span>
          </div>
          {order.discount > 0 && (
            <div className="flex justify-between text-[#0b4c25]">
              <span>Discount</span>
              <span>−{formatPrice(order.discount)}</span>
            </div>
          )}
          <div className="flex justify-between text-[#474b43]">
            <span>Delivery</span>
            <span>{order.deliveryFee === 0 ? "Free" : formatPrice(order.deliveryFee)}</span>
          </div>
          <div className="flex justify-between pt-2 border-t border-[#e5ded0] font-medium text-base text-[#0b4c25]">
            <span>Total</span>
            <span>{formatPrice(order.total)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
